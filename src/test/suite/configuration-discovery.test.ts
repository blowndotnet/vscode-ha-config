import { strict as assert } from "node:assert";
import * as fs from "node:fs/promises";
import * as os from "node:os";
import * as path from "node:path";
import { pathToFileURL } from "node:url";
import { HomeAssistantConfiguration } from "../../language-service/src/haConfig/haConfig";
import { FolderScanOptions } from "../../language-service/src/fileAccessor";
import { SchemaServiceForIncludes } from "../../language-service/src/schemas/schemaService";
import { VsCodeFileAccessor } from "../../server/fileAccessor";

// The server's file accessor gives absolute paths. Discovery compared them with relative names, so
// it never found the configuration in the workspace folder and searched every folder instead, for
// minutes on a network drive.
suite("Discovery of the configuration", () => {
  let workspace: string;

  setup(async () => {
    workspace = await fs.realpath(await fs.mkdtemp(path.join(os.tmpdir(), "ha-discovery-")));
  });
  teardown(() => fs.rm(workspace, { recursive: true, force: true }));

  const write = async (files: Record<string, string>): Promise<void> => {
    for (const [name, text] of Object.entries(files)) {
      const file = path.join(workspace, name);
      await fs.mkdir(path.dirname(file), { recursive: true });
      await fs.writeFile(file, text);
    }
  };

  /** Discovers the files, and gives the path each has in the configuration and the scans made */
  const discover = async () => {
    const scans: { folder: string; options?: FolderScanOptions }[] = [];
    class RecordingFileAccessor extends VsCodeFileAccessor {
      public override getFilesInFolder(folder: string, options?: FolderScanOptions): Promise<string[]> {
        scans.push({ folder, options });
        return super.getFilesInFolder(folder, options);
      }
    }
    const documents = { get: (): undefined => undefined };
    const configuration = new HomeAssistantConfiguration(
      new RecordingFileAccessor(pathToFileURL(workspace).href, documents as any),
    );
    await configuration.discoverFiles();
    const files = configuration.getAllFiles();
    const paths = files.map((file) => file.path.replace(/\\/g, "/"));
    return { paths: [...new Set(paths)].sort(), scans, files, configuration };
  };

  test("reads only the workspace folder itself when the configuration is there", async () => {
    await write({
      "configuration.yaml": "sensor: !include sensors.yaml\n",
      "sensors.yaml": "[]\n",
      "custom_components/big/configuration.yaml": "a: 1\n",
    });
    const { paths, scans } = await discover();
    assert.deepEqual(paths, ["configuration.yaml", "configuration.yaml/sensor"]);
    const folders = scans.map(({ folder }) => path.relative(workspace, folder).replace(/\\/g, "/"));
    assert.deepEqual(scans[0], { folder: "", options: { topLevelOnly: true } });
    assert.deepEqual(folders.slice(1), [
      "blueprints/automation",
      "blueprints/script",
      "blueprints/template",
      "automations",
      "custom_sentences",
    ]);
  });

  test("finds blueprints, automations and custom sentences that nothing includes", async () => {
    await write({
      "config/configuration.yaml": "homeassistant:\n",
      "config/blueprints/automation/me/motion.yaml": "a: 1\n",
      "config/blueprints/script/confirm.yml": "a: 1\n",
      "config/blueprints/template/invert.yaml": "a: 1\n",
      "config/blueprints/automation/me/README.md": "Not YAML",
      "config/automations/lights.yaml": "[]\n",
      "config/custom_sentences/en/music.yaml": "language: en\n",
      // Not in the folder the configuration is in
      "automations/other.yaml": "[]\n",
    });
    assert.deepEqual((await discover()).paths, [
      "automations/lights.yaml",
      "blueprints/automation/me/motion.yaml",
      "blueprints/script/confirm.yml",
      "blueprints/template/invert.yaml",
      "configuration.yaml",
      "custom_sentences/en/music.yaml",
    ]);
  });

  test("a file that's included keeps the path of its include", async () => {
    await write({
      "configuration.yaml": "script: !include_dir_merge_named automations\n",
      "automations/a.yaml": "{}\n",
      "blueprints/script/b.yaml": "sequence: !include steps/c.yaml\n",
      "blueprints/script/steps/c.yaml": "[]\n",
    });
    const { paths, files } = await discover();
    assert.deepEqual(paths, [
      "blueprints/script/b.yaml",
      "blueprints/script/b.yaml/sequence",
      "configuration.yaml",
      "configuration.yaml/script",
    ]);
    // Spelled in two ways, a file would be in the list twice
    assert.equal(files.length, 4);
  });

  test("a file gets the path of its include when that's added later", async () => {
    await write({ "configuration.yaml": "homeassistant:\n", "automations/a.yaml": "{}\n" });
    const { configuration } = await discover();
    await write({ "configuration.yaml": "script: !include automations/a.yaml\n" });
    await configuration.discoverFiles();
    assert.deepEqual(
      configuration.getAllFiles().map((file) => file.path).sort(),
      ["configuration.yaml", "configuration.yaml/script"],
    );
  });

  test("so do the files that it includes", async () => {
    await write({
      "configuration.yaml": "homeassistant:\n",
      "automations/a.yaml": "!include ../scripts.yaml\n",
      "scripts.yaml": "{}\n",
    });
    const { configuration } = await discover();
    await write({ "configuration.yaml": "script: !include automations/a.yaml\n" });
    await configuration.discoverFiles();
    assert.deepEqual(
      configuration.getAllFiles().map((file) => file.path).sort(),
      ["configuration.yaml", "configuration.yaml/script", "configuration.yaml/script"],
    );
  });

  test("files of a folder that include each other are found", async () => {
    await write({
      "configuration.yaml": "homeassistant:\n",
      "automations/a.yaml": "x: !include b.yaml\n",
      "automations/b.yaml": "y: !include a.yaml\n",
    });
    assert.equal((await discover()).files.length, 3);
  });

  test("doesn't log anything about folders that aren't there", async () => {
    await write({ "configuration.yaml": "homeassistant:\n" });
    const logged: unknown[] = [];
    const original = { log: console.log, warn: console.warn, error: console.error };
    const record = (...args: unknown[]): void => void logged.push(args);
    Object.assign(console, { log: record, warn: record, error: record });
    try {
      await discover();
    } finally {
      Object.assign(console, original);
    }
    assert.deepEqual(logged, []);
  });

  test("gives each of these files its schema, but not the files they include", async () => {
    await write({
      "configuration.yaml": "homeassistant:\n",
      "automations/lights.yaml": "action: !include ../steps.yaml\n",
      "steps.yaml": "[]\n",
      "blueprints/automation/a.yaml": "a: 1\n",
      "blueprints/script/b.yaml": "a: 1\n",
      "blueprints/template/c.yml": "a: 1\n",
      "custom_sentences/en/d.yaml": "language: en\n",
    });
    const { files } = await discover();
    const schemas = await SchemaServiceForIncludes.create();
    const contributions: { uri: string; fileMatch: string[] }[] = await schemas.getSchemaContributions(files);
    const byFile = contributions.flatMap(({ uri, fileMatch }) =>
      // Each file is there twice, encoded and not
      fileMatch.filter((_, index) => index % 2 === 0).map((file) => [path.posix.basename(file), path.posix.basename(uri)]),
    );
    const schemaOf = Object.fromEntries(byFile);
    assert.deepEqual(schemaOf, {
      "configuration.yaml": "configuration",
      "lights.yaml": "integration-automation",
      "a.yaml": "blueprint-automation",
      "b.yaml": "blueprint-script",
      "c.yml": "blueprint-template",
      "d.yaml": "custom-sentences",
    });
  });

  test("a copy in a folder that sorts first doesn't replace the configuration", async () => {
    await write({
      "backup/configuration.yaml": "a: 1\n",
      "configuration.yaml": "homeassistant:\n",
    });
    assert.deepEqual((await discover()).paths, ["configuration.yaml"]);
  });

  test("still reads folders that the configuration includes, whatever their name", async () => {
    await write({
      "configuration.yaml": "homeassistant:\n  packages: !include_dir_named www\n",
      "www/deep/garage.yaml": "a: 1\n",
    });
    assert.deepEqual((await discover()).paths, [
      "configuration.yaml",
      "configuration.yaml/homeassistant/packages",
    ]);
  });

  test("finds a configuration in a subfolder, but not one of a custom component", async () => {
    await write({
      "config/configuration.yaml": "script: !include scripts.yaml\n",
      "config/scripts.yaml": "{}\n",
      "a/custom_components/x/configuration.yaml": "a: 1\n",
      "a/node_modules/x/automations.yaml": "[]\n",
    });
    assert.deepEqual((await discover()).paths, ["configuration.yaml", "configuration.yaml/script"]);
  });

  test("gives each of several configurations in subfolders its own paths", async () => {
    await write({
      "home/configuration.yaml": "script: !include scripts.yaml\n",
      "home/scripts.yaml": "{}\n",
      "holiday-house/configuration.yaml": "sensor: !include sensors.yaml\n",
      "holiday-house/sensors.yaml": "[]\n",
    });
    assert.deepEqual((await discover()).paths, [
      "configuration.yaml",
      "configuration.yaml/script",
      "configuration.yaml/sensor",
    ]);
  });

  test("a file that disappears during the listing doesn't hide the others", async () => {
    await write({ "configuration.yaml": "homeassistant:\n", "gone.yaml": "a: 1\n" });
    // As Node answers when the file system gives no types and an entry is gone when it asks
    const original = process.getBuiltinModule("fs/promises");
    const { readdir, lstat } = original;
    const missing = () => Object.assign(new Error("ENOENT"), { code: "ENOENT" });
    original.readdir = (async (folder: string, options?: unknown): Promise<unknown> => {
      if (options) {
        throw missing();
      }
      return readdir(folder);
    }) as any;
    original.lstat = (async (file: string): Promise<unknown> => {
      if (file.endsWith("gone.yaml")) {
        throw missing();
      }
      return lstat(file);
    }) as any;
    try {
      const accessor = new VsCodeFileAccessor(pathToFileURL(workspace).href, {} as any);
      const files = await accessor.getFilesInFolder("");
      assert.deepEqual(files.map((file) => path.basename(file)), ["configuration.yaml"]);
    } finally {
      Object.assign(original, { readdir, lstat });
    }
  });

  test("finds nothing in a workspace without a configuration", async () => {
    await write({ "notes/todo.yaml": "a: 1\n" });
    assert.deepEqual((await discover()).paths, []);
  });
});
