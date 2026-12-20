import { strict as assert } from "node:assert";
import { TextDocument } from "vscode-languageserver-textdocument";
import { getLanguageService } from "yaml-language-server/out/src/languageservice/yamlLanguageService";
import { HomeAssistantConfiguration } from "../../language-service/src/haConfig/haConfig";
import { HomeAssistantLanguageService } from "../../language-service/src/haLanguageService";
import { diagnosticText } from "./diagnosticHelpers";

// Files that are open when VS Code starts are checked before the configuration's files are
// discovered and the schemas applied
suite("Diagnostics before the schemas are applied", () => {
  const schema = { type: "object", properties: { port: { type: "number" } } };
  let service: HomeAssistantLanguageService;
  let version = 0;

  setup(() => {
    const none = async (): Promise<any[]> => [];
    const notConnected = async (): Promise<undefined> => undefined;
    service = new HomeAssistantLanguageService(
      getLanguageService({
        schemaRequestService: async () => "",
        workspaceContext: null,
        telemetry: undefined,
      }),
      new HomeAssistantConfiguration({ getFileContents: () => "" } as any),
      {
        getAreaCompletions: none,
        getDeviceCompletions: none,
        getFloorCompletions: none,
        getLabelCompletions: none,
        getHassEntities: notConnected,
        getHassEntityRegistry: none,
        getHassServices: notConnected,
      } as any,
      [],
      {
        getSchemaContributions: async () => [
          { uri: "http://test/startup.json", fileMatch: ["*.yaml"], schema },
        ],
      } as any,
      () => { /* not needed in this test */ },
      () => { /* not needed in this test */ },
      { isConfigured: true } as any,
    );
    service.applySettingsWithoutSchemas();
  });

  const documentOf = (text: string) =>
    TextDocument.create(`file:///startup-${++version}.yaml`, "yaml", 1, text);

  const diagnostics = async (document: TextDocument): Promise<string[]> =>
    (await service.getDiagnostics(document)).map(diagnosticText);

  for (const tagged of [
    "!input example",
    "!env_var TZ",
    "!include file.yaml",
    "!include_dir_list folder",
    "!include_dir_named folder",
    "!include_dir_merge_list folder",
    "!include_dir_merge_named folder",
  ]) {
    test(`accepts ${tagged}`, async () => {
      assert.deepEqual(await diagnostics(documentOf(`example: ${tagged}\n`)), []);
    });
  }

  test("accepts !secret", async () => {
    const found = await diagnostics(documentOf("example: !secret password\n"));
    assert.deepEqual(found.filter((message) => message.includes("Unresolved tag")), []);
  });

  test("still reports an unknown tag and invalid YAML", async () => {
    assert.match((await diagnostics(documentOf("example: !unknown value\n"))).join(), /Unresolved tag/);
    assert.notDeepEqual(await diagnostics(documentOf("example: [1, 2\n")), []);
  });

  test("checks the same document against its schema once that's applied", async () => {
    const document = documentOf("port: wrong\nhost: !input host\n");
    assert.deepEqual(await diagnostics(document), []);
    await service.findAndApplySchemas();
    const found = await diagnostics(document);
    assert.equal(found.length, 1);
    assert.match(found[0], /number/);
  });
});
