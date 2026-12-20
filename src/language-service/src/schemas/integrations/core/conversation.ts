/**
 * Conversation integration
 * Source: https://github.com/home-assistant/core/blob/dev/homeassistant/components/conversation/__init__.py
 */
export type Domain = "conversation";

export interface Schema {
  /**
   * Intents that the conversation integration should understand.
   * https://www.home-assistant.io/integrations/conversation#intents
   */
  intents?: { [key: string]: string | string[] };
}

type ListValue =
  | string
  | number
  | boolean
  | {
    /**
     * The text to match, which can be a sentence template.
     */
    in: string | number;

    /**
     * The value of the slot when the text matches.
     */
    out?: any;

    /**
     * Information added to the context when the text matches.
     */
    context?: { [key: string]: any };

    /**
     * Information added to the result when the text matches.
     */
    metadata?: { [key: string]: any };
  };

/**
 * Source: https://github.com/home-assistant/hassil/blob/main/hassil/intents.py
 */
type SentenceList =
  | {
    /**
     * The values to match.
     */
    values: ListValue[];
  }
  | {
    /**
     * A range of numbers to match.
     */
    range: {
      type?: "number" | "percentage" | "temperature";
      from: number;
      to: number;
      step?: number;
      multiplier?: number;
      /**
       * Match fractions of a number too.
       */
      fractions?: "halves" | "tenths";
      /**
       * Match numbers written with digits.
       */
      digits?: boolean;
      /**
       * Match numbers written as words.
       */
      words?: boolean;
      words_language?: string;
    };
  }
  | {
    /**
     * Match any text.
     */
    wildcard: boolean;
  };

/**
 * The value an item of the context must have, or a list of values of which it must have one
 */
type ContextValue =
  | string
  | number
  | boolean
  | null
  | (string | number | boolean)[]
  | {
    /**
     * The value or values to compare with. Without it, any value matches.
     */
    value?: string | number | boolean | (string | number | boolean)[];

    /**
     * Copies the value from the context to a slot: one with the same name, or with the given one.
     */
    slot?: boolean | string;
  };

interface SentenceSettings {
  ignore_whitespace?: boolean;
  filter_with_regex?: boolean;
}

export interface CustomSentence {
  /**
   * The language of this custom sentence file. Home Assistant takes it from the folder's name if it isn't given.
   * https://www.home-assistant.io/voice_control/custom_sentences_yaml/
   */
  language?: string;

  /**
   * Intents defined for this language.
   * https://www.home-assistant.io/voice_control/custom_sentences_yaml/
   */
  intents?: {
    [key: string]: {
      /**
       * List of sentences/slots/etc.
       */
      data: {
        /**
         * List of sentences for this intent.
         * Supports special syntax:
         * - Alternatives: (option1 | option2)
         * - Optional: [optional text]
         * - Slot values: {list_name} or {list_name:slot_name}
         * - Expansion rules: <rule_name>
         * - Permutations: (item1;item2)
         */
        sentences: string[];

        /**
         * Optional fixed slots for the recognized intent.
         */
        slots?: {
          [key: string]: any;
        };

        /**
         * Optional response key to use when this intent is matched.
         * If not provided, "default" is used.
         */
        response?: string;

        /**
         * Context requirements for the intent to match.
         * For example, to limit matching to entities with a specific domain.
         */
        requires_context?: {
          [key: string]: ContextValue;
        };

        /**
         * Context to exclude from matching.
         * For example, to avoid matching entities with a specific domain.
         */
        excludes_context?: {
          [key: string]: ContextValue;
        };

        /**
         * Local lists specific to this group of sentences.
         */
        lists?: {
          [key: string]: SentenceList;
        };

        /**
         * Local expansion rules specific to this group of sentences.
         */
        expansion_rules?: {
          [key: string]: string;
        };

        /**
         * Extra information about these sentences, returned when one matches.
         */
        metadata?: { [key: string]: any };

        /**
         * Words of which at least one must be in the text, to skip these sentences faster.
         */
        required_keywords?: string[];

        /**
         * The domain these sentences are about.
         */
        inferred_domain?: string;

        /**
         * The domains of the entities whose names match {name}.
         */
        name_domains?: string[];

        /**
         * Settings for these sentences.
         */
        settings?: SentenceSettings;
      }[];
    };
  };

  /**
   * Customized responses for intents.
   * https://www.home-assistant.io/voice_control/custom_sentences_yaml/#customizing-responses
   */
  responses?: {
    /**
     * Home Assistant ignores other keys here. Integrations with their own sentences use them for messages.
     */
    [key: string]: any;

    /**
     * Messages for when a sentence isn't understood or an action fails.
     */
    errors?: { [key: string]: string };

    /**
     * Intent responses to customize.
     */
    intents?: {
      [key: string]: {
        /**
         * Named responses for the intent.
         * Keys can be "default" or custom response names.
         */
        [key: string]: string;
      };
    };
  };

  /**
   * Optional lists of items that become alternatives in sentence templates.
   * Referenced as {list_name} or {list_name:slot_name}.
   * https://www.home-assistant.io/voice_control/custom_sentences_yaml/
   */
  lists?: {
    [key: string]: SentenceList;
  };

  /**
   * Optional rules that are expanded in sentence templates.
   * Referenced as <rule_name> in sentences.
   */
  expansion_rules?: {
    [key: string]: string;
  };

  /**
   * Optional words that the intent recognizer can skip during recognition.
   * These words won't affect intent matching.
   */
  skip_words?: string[];

  /**
   * Settings for matching sentences.
   */
  settings?: SentenceSettings;
}
