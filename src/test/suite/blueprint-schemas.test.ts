import { strict as assert } from "node:assert";
import { TextDocument } from "vscode-languageserver-textdocument";
import { getLanguageService } from "yaml-language-server/out/src/languageservice/yamlLanguageService";
import { HomeAssistantConfiguration } from "../../language-service/src/haConfig/haConfig";
import { HomeAssistantLanguageService } from "../../language-service/src/haLanguageService";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { diagnosticText } from "./diagnosticHelpers";

const schemaFolder = resolve(__dirname, "../../../src/language-service/src/schemas/json");

// Valid blueprints and sentences must not be reported: these are the things that were, in Home
// Assistant's own blueprints and in published ones
suite("Blueprint and custom sentence schemas", () => {
  let version = 0;

  const serviceFor = async (schemaName: string) => {
    const schema = JSON.parse(readFileSync(resolve(schemaFolder, `${schemaName}.json`), "utf8"));
    const none = async (): Promise<any[]> => [];
    const notConnected = async (): Promise<undefined> => undefined;
    const yamlLanguageService = getLanguageService({
      schemaRequestService: async () => "{}",
      workspaceContext: { resolveRelativePath: (relativePath: string) => relativePath } as any,
      telemetry: undefined,
    });
    const service = new HomeAssistantLanguageService(
      yamlLanguageService,
      new HomeAssistantConfiguration({ getFileContents: () => "" } as any),
      {
        getAreaCompletions: none,
        getDeviceCompletions: none,
        getFloorCompletions: none,
        getLabelCompletions: none,
        getHassEntities: notConnected,
        getHassServices: notConnected,
      } as any,
      [],
      {
        getSchemaContributions: async () => [
          { uri: `http://schemas.home-assistant.io/${schemaName}`, fileMatch: ["*.yaml"], schema },
        ],
      } as any,
      () => { /* not needed in this test */ },
      () => { /* not needed in this test */ },
      { isConfigured: true } as any,
    );
    await service.findAndApplySchemas();
    return { service, yamlLanguageService };
  };

  const documentOf = (text: string) =>
    TextDocument.create(`file:///blueprint-schemas-${++version}.yaml`, "yaml", 1, text);

  const diagnostics = async (schemaName: string, text: string): Promise<string[]> => {
    const { service } = await serviceFor(schemaName);
    return (await service.getDiagnostics(documentOf(text))).map(diagnosticText);
  };

  const blueprint = (domain: string, inputs: string[], rest: string): string =>
    [
      "blueprint:",
      "  name: Example",
      `  domain: ${domain}`,
      "  input:",
      ...inputs.map((line) => `    ${line}`),
      rest,
    ].join("\n");

  const automation = "triggers: []\nactions: []\n";
  const withSelector = (selector: string): string =>
    blueprint("automation", ["example:", "  selector:", `    ${selector}`], automation);

  const validSelectors = [
    "entity: { domain: sensor }",
    "entity: { domain: [sensor, binary_sensor], device_class: motion, integration: hue }",
    "entity: { device_class: an_integrations_own }",
    "entity: { filter: [{ domain: light, supported_features: [light.LightEntityFeature.EFFECT] }] }",
    "entity: { filter: { domain: media_player, supported_features: [[media_player.MediaPlayerEntityFeature.PLAY, media_player.MediaPlayerEntityFeature.PAUSE]] } }",
    "entity: { filter: { unit_of_measurement: W, device: { manufacturer: IKEA } }, multiple: true, reorder: true }",
    "device: { integration: zha, manufacturer: IKEA, model: Remote }",
    "object: { multiple: true, label_field: name, description_field: url, fields: { name: { required: true, selector: { text: } } } }",
    "duration: { enable_second: false }",
    "number:",
    "number: { min: 0, max: 10, step: any }",
    "number: { min: '0', max: '10.5', mode: slider }",
    "number: { mode: box, min: 0 }",
    "numeric_threshold: { mode: is, number: { mode: box } }",
    "state: { entity_id: sun.sun, hide_states: [unknown], multiple: true }",
    "media: { accept: [image/*], multiple: true }",
    "choose: { choices: { a: { selector: { number: { min: 1, max: 2 } } } } }",
    "app: { slug: core_ssh }",
    "statistic:",
    "text: { read_only: true }",
  ];
  for (const selector of validSelectors) {
    test(`accepts the selector ${selector}`, async () => {
      assert.deepEqual(await diagnostics("blueprint-automation", withSelector(selector)), []);
    });
  }

  const invalidSelectors = [
    "entty: { domain: sensor }",
    "entity: { domian: sensor }",
    "entity: { filter: [{ suported_features: [] }] }",
    "number: { mode: slidr }",
    "number: { mode: slider }",
    "number: { mode: slider, min: 0 }",
    "number: { min: invalid, max: 10 }",
    "numeric_threshold: { mode: is, number: { mode: slider } }",
    "object: { label: name }",
  ];
  for (const selector of invalidSelectors) {
    test(`reports the selector ${selector}`, async () => {
      assert.notDeepEqual(await diagnostics("blueprint-automation", withSelector(selector)), []);
    });
  }

  test("accepts Home Assistant's own inverted_binary_sensor blueprint", async () => {
    const text = blueprint(
      "template",
      ["reference_entity:", "  name: Binary sensor to invert", "  selector:", "    entity:", "      domain: binary_sensor"],
      [
        "variables:",
        "  reference_entity: !input reference_entity",
        "binary_sensor:",
        "  state: >",
        "    {% if states(reference_entity) == 'on' %}",
        "      off",
        "    {% endif %}",
        "  device_class: \"{{ state_attr(reference_entity, 'device_class') }}\"",
        "  availability: \"{{ states(reference_entity) not in ('unknown', 'unavailable') }}\"",
        "",
      ].join("\n").replace(/^ {2}device_class.*\n/m, ""),
    );
    assert.deepEqual(await diagnostics("blueprint-template", text), []);
  });

  for (const [name, rest] of [
    ["a light", "light:\n  turn_on: !input on\n  turn_off: !input off\n"],
    ["a weather entity", "weather:\n  condition: sunny\n  temperature: 20\n  humidity: 50\n"],
    ["a weather entity with the older names", "weather:\n  condition_template: sunny\n  temperature_template: 20\n  humidity_template: 50\n"],
    ["a list of sensors", "sensor:\n  - state: \"{{ now() }}\"\n"],
    ["triggers, conditions and actions", "triggers:\n  - trigger: state\n    entity_id: !input on\nconditions: !input off\nactions: !input off\nsensor:\n  state: a\n"],
    ["the older trigger key", "trigger:\n  platform: event\n  event_type: !input on\nsensor:\n  state: a\n"],
    ["a climate entity", "climate:\n  hvac_modes: \"{{ ['off', 'heat'] }}\"\n  set_hvac_mode: []\n"],
  ]) {
    test(`accepts a template blueprint with ${name}`, async () => {
      const text = blueprint("template", ["on:", "off:"], rest);
      assert.deepEqual(await diagnostics("blueprint-template", text), []);
    });
  }

  test("reports an option that template blueprints don't have", async () => {
    const text = blueprint("template", ["on:"], "template:\n  - sensor:\n      state: a\n");
    assert.deepEqual(await diagnostics("blueprint-template", text), ["Property template is not allowed."]);
  });

  test("accepts !input for any value, and older syntax", async () => {
    const text = blueprint(
      "automation",
      ["a_section:", "  name: Section", "  collapsed: true", "  input:", "    sensor:", "    steps:"],
      [
        "trigger:",
        "  - platform: numeric_state",
        "    entity_id: !input sensor",
        "    above: !input sensor",
        "    below: '20'",
        "    for: !input sensor",
        "  - platform: homeassistant",
        "    event: start",
        "  - platform: template",
        "    value_template: !input sensor",
        "  - trigger: zwave_js.value_updated",
        "    entity_id: !input sensor",
        "    command_class: 98",
        "  - triggers: !input sensor",
        "condition: !input sensor",
        "action:",
        "  - if: >",
        "      {% set on = true %}",
        "      {{ on }}",
        "    then: !input steps",
        "  - service: light.turn_on",
        "    enabled: 'yes'",
        "    data_template:",
        "      brightness: !input sensor",
        "    target:",
        "      entity_id:",
        "        - \"{{ light }}\"",
        "",
      ].join("\n"),
    );
    assert.deepEqual(await diagnostics("blueprint-automation", text), []);
  });

  test("reports a list of triggers inside another one's list", async () => {
    const list = (triggers: string): string => blueprint("automation", ["a:"], `triggers:\n  - triggers:\n${triggers}actions: []\n`);
    const trigger = "trigger: homeassistant\n";
    assert.deepEqual(await diagnostics("blueprint-automation", list(`      - ${trigger}        event: start\n`)), []);
    assert.notDeepEqual(
      await diagnostics("blueprint-automation", list(`      - triggers:\n          - ${trigger}            event: start\n`)),
      [],
    );
  });

  test("reports only the mistake next to an !input", async () => {
    const text = blueprint(
      "automation",
      ["sensor:"],
      "trigger:\n  - platform: state\n    entity_id: !input sensor\n    too: 'on'\naction: []\n",
    );
    assert.deepEqual(await diagnostics("blueprint-automation", text), ["Property too is not allowed."]);
  });

  test("completions offer the current syntax, and the known device classes", async () => {
    const { yamlLanguageService } = await serviceFor("blueprint-automation");
    const labels = async (text: string, newLine: string): Promise<string[]> => {
      const full = `${text}${newLine}`;
      const document = documentOf(full);
      const list = await yamlLanguageService.doComplete(document, document.positionAt(full.length), false);
      return list.items.map((item) => item.label);
    };
    const triggerKeys = await labels(blueprint("automation", ["a:"], "triggers:\n"), "  - ");
    assert.ok(triggerKeys.includes("trigger"));
    assert.ok(!triggerKeys.includes("platform"));

    const classes = await labels(
      ["blueprint:", "  name: a", "  domain: automation", "  input:", "    a:", "      selector:", "        entity:", "          filter:", ""].join("\n"),
      "            device_class: ",
    );
    assert.ok(classes.includes("motion"));
  });

  const sentences = (data: string): string =>
    `language: en\nintents:\n  PlayMusic:\n    data:\n      - sentences:\n          - "play {item}"\n${data}`;

  test("accepts custom sentences with slots, context and lists of any kind", async () => {
    const text = sentences([
      "        slots:",
      "          item:",
      "            type: text",
      "          loud: true",
      "        requires_context:",
      "          area:",
      "            slot: true",
      "          domain: [light, switch]",
      "        metadata:",
      "          a: 1",
      "lists:",
      "  item:",
      "    wildcard: true",
      "  level:",
      "    range: { from: 0, to: 100, step: 5, fractions: halves }",
      "  colour:",
      "    values:",
      "      - red",
      "      - in: (blue|navy)",
      "        out: { name: blue }",
      "",
    ].join("\n"));
    assert.deepEqual(await diagnostics("custom-sentences", text), []);
  });

  test("accepts custom sentences without a language: the folder gives it", async () => {
    assert.deepEqual(await diagnostics("custom-sentences", sentences("").replace("language: en\n", "")), []);
  });

  test("reports a mistake in custom sentences", async () => {
    assert.deepEqual(await diagnostics("custom-sentences", sentences("        slot: {}\n")), [
      "Property slot is not allowed.",
    ]);
  });
});
