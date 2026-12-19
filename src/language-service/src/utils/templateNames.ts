import { Document, isAlias, isMap, isScalar, isSeq, Node, parseAllDocuments, visit, YAMLMap } from "yaml";

// Names Home Assistant gives templates itself, depending on where the template is
const RUNTIME_NAMES = ["trigger", "this", "wait", "repeat", "value", "value_json"];
// Keys whose own keys are names that templates can use: variables, and a script's fields
const NAME_MAP_KEYS = new Set(["variables", "trigger_variables", "fields"]);
// Keys that show the whole file is one automation, script, blueprint or triggered template block
const SINGLE_BLOCK_KEYS = [
  ...NAME_MAP_KEYS, "blueprint", "use_blueprint", "sequence",
  "trigger", "triggers", "condition", "conditions", "action", "actions",
];
// The entities a block of the template integration can have
const TEMPLATE_ENTITY_KEYS = [
  "alarm_control_panel", "binary_sensor", "button", "cover", "device_tracker", "event", "fan", "image",
  "light", "lock", "number", "select", "sensor", "switch", "update", "vacuum", "weather",
];

/**
 * The names a template uses that only have a value while the automation or script runs: the
 * ones Home Assistant gives it (trigger, repeat ...), and the variables, script fields and
 * response variables its block defines. Rendered on its own, the template doesn't have them.
 * The block is the automation, script or template block at the offset. The names of the whole
 * document count if there's no offset, or no block is found there.
 */
export function runtimeNamesInTemplate(template: string, documentText: string, offset?: number): string[] {
  const used = namesInTemplate(template);
  const runtime = new Set([...RUNTIME_NAMES, ...definedNames(documentText, offset)]);
  return [...used].filter((name) => runtime.has(name));
}

// A template's comments, raw blocks, expressions (group 1) and tags (group 2). The delimiters in
// a string don't end an expression or a tag.
const CODE = /(?:\\.|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[^"'\\])*?/.source;
const TEMPLATE_PARTS = new RegExp(
  [
    /\{#.*?#\}/.source,
    /\{%[-+]?\s*raw\s*[-+]?%\}.*?\{%[-+]?\s*endraw\s*[-+]?%\}/.source,
    `\\{\\{(${CODE})\\}\\}`,
    `\\{%[-+]?(${CODE})[-+]?%\\}`,
  ].join("|"),
  "gs",
);

/**
 * The names a template reads from outside it. Goes through its tags in order, with the names
 * that set, for, macro, with and import define, so `{% set x = x.id %}` still reads the outer x.
 */
function namesInTemplate(template: string): Set<string> {
  const names = new Set<string>();
  // The template's own names: one set for each block they're limited to, innermost last
  const scopes: Set<string>[] = [new Set()];
  // The names of {% set name %}...{% endset %} blocks, defined once the block ends
  const openSets: string[][] = [];
  // The open blocks that have a scope, innermost last. An if has one scope for each branch, and
  // keeps those of the branches that ended.
  const blocks: { keyword: string; branches: Set<string>[]; hasElse: boolean }[] = [];

  const read = (code: string, own: readonly string[] = []) => {
    // Not after a dot (an attribute) or inside a word, not after | or is (a filter or a test),
    // and not before a single = (an argument)
    for (const [name] of code.matchAll(
      /(?<![\w.])(?<!\|\s*)(?<!\bis\s+(?:not\s+)?)[A-Za-z_]\w*(?!\w|\s*=(?!=))/g,
    )) {
      if (!own.includes(name) && !scopes.some((scope) => scope.has(name))) {
        names.add(name);
      }
    }
  };
  const define = (defined: readonly string[]) => defined.forEach((name) => scopes.at(-1)?.add(name));
  const open = (keyword: string, own: readonly string[] = []) => {
    blocks.push({ keyword, branches: [], hasElse: false });
    scopes.push(new Set(own));
  };
  const identifiers = (code: string): string[] => code.match(/[A-Za-z_]\w*/g) ?? [];

  for (const [, expression, tag] of template.matchAll(TEMPLATE_PARTS)) {
    if (expression === undefined && tag === undefined) {
      continue; // A comment or a raw block
    }
    const code = (expression ?? tag).replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/gs, "\"\"");
    const [, keyword = "", rest = ""] =
      tag === undefined ? [] : /^\s*([a-z]+)\b\s*(.*?)\s*$/s.exec(code) ?? [];

    if (keyword === "set") {
      const [, targets, value] = /^([^=]+?)\s*=(.*)$/s.exec(rest) ?? [];
      if (targets === undefined) {
        openSets.push(identifiers(rest).slice(0, 1));
      } else {
        read(value);
        if (targets.includes(".")) {
          read(targets); // An attribute of a namespace
        } else {
          define(identifiers(targets));
        }
      }
    } else if (keyword === "endset") {
      define(openSets.pop() ?? []);
    } else if (keyword === "for") {
      const [, targets = "", iterated = ""] = /^(.*?)\bin\b(.*)$/s.exec(rest) ?? [];
      const own = [...identifiers(targets), "loop"];
      // The loop's own filter (for x in y if x) can use its names, what it loops over can't
      const [, list, filter] = /^(.*?)\bif\b((?:(?!\belse\b).)*)$/s.exec(iterated) ?? [undefined, iterated, ""];
      read(list);
      read(filter, own);
      open("for", own);
    } else if (keyword === "macro") {
      const [, name = "", parameters = ""] = /^(\w+)\s*\((.*)\)$/s.exec(rest) ?? [];
      define([name]);
      const own = parameters.split(",").flatMap((parameter) => identifiers(parameter).slice(0, 1));
      read(parameters, own);
      open("macro", own);
    } else if (keyword === "with") {
      read(rest);
      open("with", [...rest.matchAll(/([A-Za-z_]\w*)\s*=(?!=)/g)].map(([, name]) => name));
    } else if (keyword === "if") {
      read(rest);
      open("if");
    } else if (keyword === "elif" || keyword === "else") {
      // Another branch, also of a for: it doesn't have the names of the one before
      const block = blocks.at(-1);
      const ended = block && scopes.pop();
      if (block && ended) {
        block.branches.push(ended);
        block.hasElse ||= keyword === "else";
      }
      read(rest);
      if (block) {
        scopes.push(new Set());
      }
    } else if (["endfor", "endmacro", "endwith", "endif"].includes(keyword)) {
      const block = blocks.at(-1);
      if (block && keyword === `end${block.keyword}`) {
        blocks.pop();
        const last = scopes.pop() ?? new Set<string>();
        // Only a name that every branch of an if defines surely has a value after it
        if (block.keyword === "if" && block.hasElse) {
          define([...last].filter((name) => block.branches.every((branch) => branch.has(name))));
        }
      }
    } else if (keyword === "import" || keyword === "from") {
      define(identifiers(rest.replace(/^.*?\b(?:import|as)\b/s, "")));
    } else {
      read(code);
    }
  }
  return names;
}

/** The names a YAML text defines for the template at an offset, or for all its templates */
function definedNames(text: string, offset?: number): Set<string> {
  const names = new Set<string>();
  const documents = parseAllDocuments(text, { uniqueKeys: false });
  if (!Array.isArray(documents)) {
    return names; // An empty text
  }
  if (offset !== undefined) {
    const document = documents.find(({ range }) => offset >= range[0] && offset <= range[2]);
    // With a syntax error, the blocks may not be what they look like
    const block = document?.errors.length === 0 ? findBlock(pathTo(document.contents, offset)) : undefined;
    if (document && block) {
      collectNames(block.node, document, names);
      if (block.scriptName !== undefined) {
        collectPassedNames(block.scriptName, document, names);
      }
      return names;
    }
  }
  for (const document of documents) {
    collectNames(document.contents, document, names);
  }
  return names;
}

/** A node on the way to an offset, with its key if it's in a map */
interface PathStep {
  key?: string;
  node: Node;
}

/** The nodes around an offset, outermost first */
function pathTo(root: Node | null, offset: number): PathStep[] {
  const path: PathStep[] = [];
  const isBefore = (node: unknown) => ((node as Node | null)?.range?.[0] ?? Infinity) <= offset;
  let step: PathStep | undefined = root ? { node: root } : undefined;
  while (step && isBefore(step.node) && offset <= (step.node.range?.[2] ?? -1)) {
    path.push(step);
    const node: Node = step.node;
    step = undefined;
    if (isMap(node)) {
      const pair = node.items.filter(({ key }) => isBefore(key)).at(-1);
      if (pair?.value) {
        step = { key: isScalar(pair.key) ? String(pair.key.value) : undefined, node: pair.value as Node };
      }
    } else if (isSeq(node)) {
      const item = node.items.filter(isBefore).at(-1);
      step = item ? { node: item as Node } : undefined;
    }
  }
  return path;
}

/**
 * The automation, script or template block a path goes through. Undefined if the file is a
 * single one, or if it's not sure where the block starts.
 */
function findBlock(path: PathStep[]): { node: Node; scriptName?: string } | undefined {
  // What has an anchor can also be used in other blocks, with their names
  if (path.length < 2 || path.some(({ node }) => "anchor" in node && node.anchor)) {
    return undefined;
  }
  const [{ node: root }, first] = path;
  if (isSeq(root)) {
    // automations.yaml or a list of template blocks, but not a list of actions: those share names
    return isAutomation(first.node) || isTemplateBlock(first.node) ? first : undefined;
  }
  if (!isMap(root) || SINGLE_BLOCK_KEYS.some((key) => root.has(key))) {
    return undefined;
  }
  if (isScript(first.node)) {
    return { node: first.node, scriptName: first.key }; // scripts.yaml
  }
  // The integration's key is at the top of configuration.yaml or a package, or in a named package
  const depth = first.key === "homeassistant" && path[2]?.key === "packages" ? 4 : 1;
  for (const index of depth === 4 ? [4] : [1, 2]) {
    // It can have a label: "automation kitchen"
    const integration = /^(automation|script|template)(?: .*)?$/.exec(path[index]?.key ?? "")?.[1];
    if (integration === undefined) {
      continue;
    }
    const { node } = path[index];
    const inner: PathStep | undefined = path[index + 1];
    if (integration === "script") {
      return isMap(node) && inner ? { node: inner.node, scriptName: inner.key } : undefined;
    }
    return isSeq(node) ? inner : { node };
  }
  return undefined;
}

function isScript(node: Node): boolean {
  return isMap(node) && (node.has("sequence") || node.has("use_blueprint"));
}

function isAutomation(node: Node): boolean {
  // Not a step of a list of actions, which has the name of its action: "action: light.turn_on"
  return isMap(node) && (node.has("actions") || node.has("use_blueprint") || hasContent(node, "action"));
}

function isTemplateBlock(node: Node): boolean {
  return isMap(node) && TEMPLATE_ENTITY_KEYS.some((key) => hasContent(node, key));
}

/** Whether a key has a map or a list, here or in an included file */
function hasContent(map: YAMLMap, key: string): boolean {
  const value = map.get(key, true) as Node | undefined;
  return isMap(value) || isSeq(value) || (isScalar(value) && !!value.tag?.startsWith("!include"));
}

/** Adds the names a node defines for its templates, also where it uses an anchor from elsewhere */
function collectNames(root: Node | null, document: Document, names: Set<string>, seen = new Set<Node>()): void {
  if (!root || seen.has(root)) {
    return;
  }
  seen.add(root);
  visit(root, {
    Alias(_, alias) {
      collectNames(alias.resolve(document) ?? null, document, names, seen);
    },
    Pair(_, pair) {
      if (!isScalar(pair.key) || typeof pair.key.value !== "string") {
        return;
      }
      if (NAME_MAP_KEYS.has(pair.key.value)) {
        collectKeys(pair.value, document, names);
      } else if (pair.key.value === "response_variable") {
        const value = isAlias(pair.value) ? pair.value.resolve(document) : pair.value;
        if (isScalar(value) && typeof value.value === "string") {
          names.add(value.value);
        }
      }
    },
  });
}

/** Adds the keys of a map, with those it merges from others (<<: *anchor) */
function collectKeys(value: unknown, document: Document, names: Set<string>, seen = new Set<Node>()): void {
  const map = isAlias(value) ? value.resolve(document) : value;
  if (!isMap(map) || seen.has(map)) {
    return;
  }
  seen.add(map);
  for (const { key, value: item } of map.items) {
    if (isScalar(key) && key.value === "<<") {
      for (const merged of isSeq(item) ? item.items : [item]) {
        collectKeys(merged, document, names, seen);
      }
    } else if (isScalar(key) && typeof key.value === "string") {
      names.add(key.value);
    }
  }
}

/** Adds the variables that script.turn_on and script.toggle anywhere in the document give a script */
function collectPassedNames(scriptName: string, document: Document, names: Set<string>): void {
  visit(document, {
    Map(_, map) {
      if (!/^script\.(?:turn_on|toggle)$/.test(String(map.get("action") ?? map.get("service")))) {
        return;
      }
      let isCalled = false;
      visit(map, {
        Scalar(_key, { value }) {
          isCalled ||= String(value).split(/\s*,\s*/).includes(`script.${scriptName}`);
        },
      });
      if (isCalled) {
        collectNames(map, document, names);
      }
    },
  });
}
