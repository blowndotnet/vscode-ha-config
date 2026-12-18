import { strict as assert } from "node:assert";
import * as fs from "node:fs";
import * as path from "node:path";
import * as vscode from "vscode";
import { ConfigurationService } from "../../language-service/src/configuration";

// The language server's settings keep their values when an update leaves them out: the auth
// middleware sends only the credentials, which mustn't turn a setting back on

suite("Configuration settings", () => {
  const update = (service: ConfigurationService, settings: Record<string, unknown>): void =>
    service.updateConfiguration({ settings: { "vscode-ha-config": settings } });

  test("are on until a setting turns them off", () => {
    const service = new ConfigurationService();
    assert.equal(service.validateWithHomeAssistant, true);
    assert.equal(service.useSystemCertificates, true);
    assert.equal(service.autoRenderTemplates, true);
  });

  test("keep a value an update leaves out", () => {
    const service = new ConfigurationService();
    update(service, {
      validateWithHomeAssistant: false,
      useSystemCertificates: false,
      autoRenderTemplates: false,
    });
    // As the auth middleware sends: the credentials and nothing else
    update(service, { longLivedAccessToken: "token", hostUrl: "https://ha.local:8123" });
    assert.equal(service.validateWithHomeAssistant, false);
    assert.equal(service.useSystemCertificates, false);
    assert.equal(service.autoRenderTemplates, false);

    update(service, { validateWithHomeAssistant: true });
    assert.equal(service.validateWithHomeAssistant, true);
  });

  suite("mock connection", () => {
    const original = process.env.HASS_DEV_MOCK;
    teardown(() => {
      if (original === undefined) {
        delete process.env.HASS_DEV_MOCK;
      } else {
        process.env.HASS_DEV_MOCK = original;
      }
    });

    test("isn't turned on by a setting", () => {
      delete process.env.HASS_DEV_MOCK;
      const service = new ConfigurationService();
      update(service, { devMockConnection: true });
      assert.equal(service.devMockConnection, false);
    });

    test("is turned on by HASS_DEV_MOCK, and stays on after an update", () => {
      process.env.HASS_DEV_MOCK = "1";
      const service = new ConfigurationService();
      assert.equal(service.devMockConnection, true);
      update(service, { devMockConnection: false });
      assert.equal(service.devMockConnection, true);
      assert.equal(service.isConfigured, true);
    });
  });

  // .vscode-test.js sets HASS_DEV_MOCK for VS Code, which has to pass it on to the server
  test("the language server gets HASS_DEV_MOCK", async () => {
    const document = await vscode.workspace.openTextDocument({
      language: "home-assistant",
      content: "automation:\n  - triggers:\n      - trigger: state\n        entity_id: \n",
    });
    const deadline = Date.now() + 15000;
    let labels: string[] = [];
    while (!labels.includes("light.kitchen") && Date.now() < deadline) {
      const completions = await vscode.commands.executeCommand<vscode.CompletionList>(
        "vscode.executeCompletionItemProvider",
        document.uri,
        new vscode.Position(3, 19),
      );
      labels = completions.items.map(({ label }) => (typeof label === "string" ? label : label.label));
      if (!labels.includes("light.kitchen")) {
        await new Promise((resolve) => setTimeout(resolve, 250));
      }
    }
    assert.ok(labels.includes("light.kitchen"), `Got: ${labels.slice(0, 20).join(", ")}`);
  });

  test("don't include the mock connection", () => {
    const { contributes } = JSON.parse(
      fs.readFileSync(path.resolve(__dirname, "../../../package.json"), "utf8"),
    );
    const names = contributes.configuration.flatMap(
      (section: { properties: Record<string, unknown> }) => Object.keys(section.properties),
    );
    assert.ok(names.includes("vscode-ha-config.validateWithHomeAssistant"));
    assert.ok(!names.includes("vscode-ha-config.devMockConnection"));
  });
});
