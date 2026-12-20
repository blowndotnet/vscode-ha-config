import * as path from "path";
import * as fs from "fs/promises";
import * as vscodeUri from "vscode-uri";
import { JSONSchema } from "yaml-language-server/out/src/languageservice/jsonSchema";
import { HaFileInfo } from "../haConfig/dto";

export class SchemaServiceForIncludes {
  private mappings: (PathToSchemaMapping & { schema: JSONSchema })[];

  private constructor() {
    this.mappings = [];
  }

  public static async create(): Promise<SchemaServiceForIncludes> {
    const instance = new SchemaServiceForIncludes();
    await instance.initialize();
    return instance;
  }

  private async initialize(): Promise<void> {
    const jsonPathMappings = path.join(__dirname, "mappings.json");
    const mappingFileContents = await fs.readFile(jsonPathMappings, "utf-8");
    this.mappings = JSON.parse(mappingFileContents);
    for (const mapping of this.mappings) {
      const jsonPath = path.join(__dirname, "json", mapping.file);
      const filecontents = await fs.readFile(jsonPath, "utf-8");
      const schema = JSON.parse(filecontents) as JSONSchema;
      mapping.schema = schema;
    };
  }

  public async getSchemaContributions(haFiles: HaFileInfo[]): Promise<any> {
    const results: {
      uri: string;
      fileMatch?: string[];
      schema?: JSONSchema;
    }[] = [];

    for (const [sourceFile, sourceFileMapping] of haFiles.entries()) {
      let sourceFileMappingPath = sourceFileMapping.path;

      // Package files (dir or named includes) use the configuration-root packages schema
      if (
        /(^|\/)homeassistant\/packages(\/|$)/.test(
          sourceFileMappingPath.replace(/\\/g, "/"),
        )
      ) {
        sourceFileMappingPath = "configuration.yaml/homeassistant/packages";
      }

      sourceFileMappingPath = sourceFileMappingPath.replace(
        /cards(\/|\\)cards/g,
        "cards",
      );

      // Files in these folders, but not what such a file includes: that has the key of the
      // include after the file's name, such as automations/lights.yaml/action
      const knownFolder = /^(blueprints\/(?:automation|script|template)|automations|custom_sentences)\/.+\.ya?ml$/
        .exec(sourceFileMappingPath.replace(/\\/g, "/"))?.[1];
      if (knownFolder === "automations" || sourceFileMappingPath === "automations.yaml") {
        sourceFileMappingPath = "configuration.yaml/automation";
      } else if (knownFolder === "custom_sentences") {
        sourceFileMappingPath = "custom_sentences.yaml";
      } else if (knownFolder) {
        sourceFileMappingPath = knownFolder;
      }

      // Labeled includes: `automation ui: !include ...`
      if (/^configuration\.yaml\/automation(\s+.+)?$/.test(sourceFileMappingPath)) {
        sourceFileMappingPath = "configuration.yaml/automation";
      }

      if (
        sourceFileMappingPath.startsWith("groups" + path.sep) ||
        sourceFileMappingPath.startsWith("groups/") ||
        sourceFileMappingPath === "groups.yaml"
      ) {
        sourceFileMappingPath = "configuration.yaml/group";
      }

      const relatedPathToSchemaMapping = this.mappings.find(
        (x) => x.path === sourceFileMappingPath,
      );
      if (relatedPathToSchemaMapping) {
        const id = `http://schemas.home-assistant.io/${relatedPathToSchemaMapping.key}`;
        // yaml-language-server's getSchemaCandidatesForResource matches the raw
        // document URI (VS Code uses encoded Windows drive letters like c%3A) and
        // does not normalize before picomatch. Use URI.toString() (encoded).
        let absolutePath: string;
        try {
          absolutePath = await fs.realpath(haFiles[sourceFile].filename);
        } catch (error) {
          // An include that points at a missing file (for example in an old backup folder)
          // must not stop the schemas being applied to every other file
          console.log(
            `Skipping schema for ${haFiles[sourceFile].filename}: ${error}`,
          );
          continue;
        }
        const fileUri = vscodeUri.URI.file(absolutePath);
        const fileass = fileUri.toString(); // encoded: file:///c%3A/...
        const fileassUnencoded = fileUri.toString(true); // file:///c:/...
        let resultEntry = results.find((x) => x.uri === id);

        console.log(
          `Assigning ${fileass} the ${relatedPathToSchemaMapping.path} schema`,
        );

        if (!resultEntry) {
          resultEntry = {
            uri: id,
            // Include both forms for clients that normalize URIs differently.
            fileMatch: [fileass, fileassUnencoded],
            schema: relatedPathToSchemaMapping.schema,
          };
          results.push(resultEntry);
        } else if (resultEntry.fileMatch !== undefined) {
          resultEntry.fileMatch.push(fileass, fileassUnencoded);
        }
      }
    }
    return results;
  }
}

export interface PathToSchemaMapping {
  key: string;
  path: string;
  file: string;
  tsFile: string;
  fromType: string;
}
