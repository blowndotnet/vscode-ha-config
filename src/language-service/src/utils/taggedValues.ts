import { BaseValidator } from "yaml-language-server/out/src/languageservice/parser/schemaValidation/baseValidator";
import { Includetype } from "../haConfig/dto";

/**
 * Tags whose value yaml-language-server validates without the tag (it strips custom tags),
 * so a schema error on that value is meaningless: `packages: !include_dir_named packages`
 * is checked as the string `packages`. Includes and !secret point at other files, !env_var
 * is only known at runtime and !input is up to the blueprint user.
 */
export const unvalidatedValueTags: ReadonlySet<string> = new Set([
  ...Object.keys(Includetype)
    .filter((item) => Number.isNaN(Number(item)))
    .map((item) => `!${item}`),
  "!env_var",
  "!input",
  "!secret",
]);

let installed = false;

/**
 * Makes yaml-language-server accept any value behind one of these tags.
 *
 * Leaving out the errors on the value itself isn't enough. Where a schema has alternatives, such as
 * the kinds of trigger, `entity_id: !input sensor` made the right one fail, and the error could be
 * that of another alternative, on another line. There is no setting for this, so it's added to the
 * validator, which all schema versions share.
 */
export function acceptTaggedValues(): void {
  if (installed) {
    return;
  }
  installed = true;

  const prototype = BaseValidator.prototype as any;
  const validateNode = prototype.validateNode;
  prototype.validateNode = function (
    node: any,
    schema: any,
    originalSchema: any,
    validationResult: any,
    matchingSchemas: any,
    options: any,
  ): void {
    // Completions and hovers still need the schemas of the value
    if (
      unvalidatedValueTags.has(node?.internalNode?.tag) &&
      !options.callFromAutoComplete
    ) {
      matchingSchemas.add({ node, schema });
      return;
    }
    validateNode.call(this, node, schema, originalSchema, validationResult, matchingSchemas, options);
  };
}
