import { TextDocuments } from "vscode-languageserver";
import { TextDocument } from "vscode-languageserver-textdocument";
import { Dirent } from "fs";
import * as fs from "fs/promises";
import * as path from "path";
import * as vscodeUri from "vscode-uri";
import { FileAccessor, FolderScanOptions } from "../language-service/src/fileAccessor";

type FolderEntry = Pick<Dirent, "name" | "isDirectory" | "isFile" | "isSymbolicLink">;

export class VsCodeFileAccessor implements FileAccessor {
  private ourRoot: string;
  private workspacePath: string;

  constructor(
    private workspaceFolder: string,
    private documents: TextDocuments<TextDocument>,
  ) {
    this.ourRoot = path.resolve();
    // Convert workspace URI to file system path
    this.workspacePath = vscodeUri.URI.parse(workspaceFolder).fsPath;
  }

  public async getFileContents(uri: string): Promise<string> {
    const fullUri = vscodeUri.URI.file(path.resolve(uri));
    const textDocument = this.documents.get(fullUri.toString());
    if (textDocument) {
      // open file in editor, might not be saved yet
      return textDocument.getText();
    }
    try {
      const result = await fs.readFile(uri, "utf-8");
      return result;
    } catch (err: any) {
      if (err.code === "ENOENT") {
        return null;
      } else {
        throw err;
      }
    }
  }

  public async getFilesInFolder(
    subFolder: string,
    options: FolderScanOptions = {},
  ): Promise<string[]> {
    const files: string[] = [];
    await this.collectFiles(subFolder, options, files, new Set<string>());
    return files;
  }

  private async collectFiles(
    subFolder: string,
    options: FolderScanOptions,
    files: string[],
    visitedDirs: Set<string>,
  ): Promise<void> {
    // Resolve subfolder relative to workspace path
    const resolvedSubFolder = path.isAbsolute(subFolder)
      ? subFolder
      : path.join(this.workspacePath, subFolder);
    const normalizedSubFolder = path.normalize(resolvedSubFolder);

    // Get the real path to detect symlink loops
    let realPath: string;
    try {
      realPath = await fs.realpath(normalizedSubFolder);
    } catch {
      // If we can't resolve the real path, skip this directory
      if (!options.optional) {
        console.log(`Cannot resolve real path for ${normalizedSubFolder}`);
      }
      return;
    }

    // Check if we've already visited this directory (prevents infinite loops)
    if (visitedDirs.has(realPath)) {
      console.log(`Skipping already visited directory: ${normalizedSubFolder} (real path: ${realPath})`);
      return;
    }

    // Mark this directory as visited
    visitedDirs.add(realPath);

    try {
      for (const entry of await this.listFolder(normalizedSubFolder)) {
        // ignore dot files
        if (entry.name.startsWith(".")) {
          continue;
        }
        const filePath = path.join(normalizedSubFolder, entry.name);

        let isDirectory = entry.isDirectory();
        let isFile = entry.isFile();
        if (entry.isSymbolicLink()) {
          try {
            const target = await fs.stat(filePath);
            isDirectory = target.isDirectory();
            isFile = !isDirectory;
          } catch {
            // Broken symlink or permission issue, skip it
            console.log(`Skipping broken or inaccessible symlink: ${filePath}`);
            continue;
          }
        }

        if (isFile) {
          files.push(filePath);
        } else if (isDirectory && !options.topLevelOnly && !options.skipFolders?.has(entry.name)) {
          await this.collectFiles(filePath, options, files, visitedDirs);
        }
      }
    } catch {
      console.log(`Cannot find the files in folder ${normalizedSubFolder}`);
    }
  }

  private async listFolder(folder: string): Promise<FolderEntry[]> {
    try {
      // The listing gives each entry's type, so there is no request for every file. On a
      // network drive each request takes a round trip.
      return await fs.readdir(folder, { withFileTypes: true });
    } catch {
      // Some file systems don't give the types. Node then asks for each, and fails altogether
      // if an entry has gone by then: ask here instead, and leave out only that entry.
      const entries: FolderEntry[] = [];
      for (const name of await fs.readdir(folder)) {
        try {
          const stats = await fs.lstat(path.join(folder, name));
          entries.push({
            name,
            isDirectory: () => stats.isDirectory(),
            isFile: () => stats.isFile(),
            isSymbolicLink: () => stats.isSymbolicLink(),
          });
        } catch {
          // Skip files we can't stat
        }
      }
      return entries;
    }
  }

  private dealtWithRelativeFrom = (relativeFrom: string): string => {
    if (relativeFrom.startsWith("file://")) {
      relativeFrom = vscodeUri.URI.parse(relativeFrom).fsPath;
    } else {
      if (!relativeFrom.startsWith(this.ourRoot)) {
        relativeFrom = path.resolve(relativeFrom);
      }
      relativeFrom = vscodeUri.URI.file(relativeFrom).fsPath;
    }
    return relativeFrom;
  };

  public async getFilesInFolderRelativeFrom(
    subFolder: string,
    relativeFrom: string,
  ): Promise<string[]> {
    relativeFrom = this.dealtWithRelativeFrom(relativeFrom);

    const dirOfFile = path.dirname(relativeFrom);
    subFolder = path.join(dirOfFile, subFolder);
    return await this.getFilesInFolder(subFolder);
  }

  public async getFilesInFolderRelativeFromAsFileUri(
    subFolder: string,
    relativeFrom: string,
  ): Promise<string[]> {
    const files = await this.getFilesInFolderRelativeFrom(subFolder, relativeFrom);
    return files.map((f) => vscodeUri.URI.file(f).toString());
  }

  public getRelativePath = (relativeFrom: string, filename: string): string => {
    relativeFrom = this.dealtWithRelativeFrom(relativeFrom);

    const dirOfFile = path.dirname(relativeFrom);
    const joinedPath = path.join(dirOfFile, filename);

    return joinedPath;
  };

  public getRelativePathAsFileUri = (
    relativeFrom: string,
    filename: string,
  ): string =>
    vscodeUri.URI.file(this.getRelativePath(relativeFrom, filename)).toString();

  public fromUriToLocalPath = (uri: string): string => {
    const workspaceFolderUri = vscodeUri.URI.parse(this.workspaceFolder);
    const fileUri = vscodeUri.URI.parse(uri);
    let local = fileUri.fsPath.replace(workspaceFolderUri.fsPath, "");
    if (local[0] === "/" || local[0] === "\\") {
      local = local.substring(1);
    }
    // let joined = path.join(workspaceFolderUri.fsPath, uri);
    // let normalized = path.normalize(joined);
    return local;
  };
}
