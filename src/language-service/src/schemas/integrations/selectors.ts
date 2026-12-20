/**
 * Selectors
 * Source: https://github.com/home-assistant/core/blob/dev/homeassistant/helpers/selector.py
 */
import {
  Domain,
  DeviceClassFilter,
  Entity,
  PositiveInteger,
  SupportedFeature,
  NumericValue,
  BooleanValue,
  DeviceClassesSensor,
  StateClassesSensor,
} from "../types";

export type Selector =
  | ActionSelector
  | AddonSelector
  | AppSelector
  | AreaSelector
  | AssistPipelineSelector
  | AttributeSelector
  | AutomationBehaviorSelector
  | BackupLocationSelector
  | BooleanSelector
  | ChooseSelector
  | ColorRGBSelector
  | ColorTempSelector
  | ConditionSelector
  | ConfigEntrySelector
  | ConstantSelector
  | ConversationAgentSelector
  | CountrySelector
  | DateSelector
  | DateTimeSelector
  | DeviceClassSelector
  | DeviceSelector
  | DurationSelector
  | EntitySelector
  | FileSelector
  | FloorSelector
  | IconSelector
  | LabelSelector
  | LanguageSelector
  | LocationSelector
  | MediaSelector
  | NumberSelector
  | NumericThresholdSelector
  | ObjectSelector
  | QRCodeSelector
  | SelectSelector
  | SerialPortSelector
  | StateClassSelector
  | StateSelector
  | StatisticSelector
  | TargetSelector
  | TemplateSelector
  | TextSelector
  | ThemeSelector
  | TimeSelector
  | TriggerSelector
  | UnitOfMeasurementSelector;

/** The options of a selector that has none of its own */
interface SelectorOptions {
  /**
   * Shows the value, but doesn't allow changing it.
   */
  read_only?: BooleanValue;
}

export interface ActionSelector {
  /**
   * The action selector allows the user to input one or more sequences of actions.
   * https://www.home-assistant.io/docs/blueprint/selectors/#action-selector
   */
  action: SelectorOptions | null;
}

export interface AddonSelector {
  /**
   * The add-on selector allows the user to input an add-on slug. On the user interface, it will list all installed add-ons and use the slug of the selected add-on.
   * https://www.home-assistant.io/docs/blueprint/selectors/#add-on-selector
   */
  addon: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * Limits the list to apps with this name.
     * https://www.home-assistant.io/docs/blueprint/selectors/#app-selector
     */
    name?: string;

    /**
     * Limits the list to apps with this slug.
     * https://www.home-assistant.io/docs/blueprint/selectors/#app-selector
     */
    slug?: string;
  } | null;
}

export interface AreaSelector {
  /**
   * The area selector shows an area finder that can pick a single area. The value of the input will be the area ID of the user-selected area.
   * https://www.home-assistant.io/docs/blueprint/selectors/#area-selector
   */
  area: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * When device options are provided, the list of areas is filtered by areas that at least provide one device that matches the given conditions.
     * https://www.home-assistant.io/docs/blueprint/selectors/#area-selector
     */
    device?: DeviceSelectorFilter | DeviceSelectorFilter[];

    /**
     * When entity options are provided, the list of areas is filtered by areas that at least provide one entity that matches the given conditions.
     * https://www.home-assistant.io/docs/blueprint/selectors/#area-selector
     */
    entity?: EntitySelectorFilter | EntitySelectorFilter[];

    /**
     * Allows selecting multiple areas. If set to `true`, the resulting value of this selector will be a list instead of a single string value.
     * https://www.home-assistant.io/docs/blueprint/selectors/#area-selector
     */
    multiple?: BooleanValue;

    /**
     * Allows reordering of the selected items (only applies if `multiple` is set to `true`).
     * https://www.home-assistant.io/docs/blueprint/selectors/#area-selector
     */
    reorder?: BooleanValue;
  } | null;
}

export interface AssistPipelineSelector {
  /**
   * The assist pipeline selector shows all available assist pipelines (assistants) of which one can be selected.
   * https://www.home-assistant.io/docs/blueprint/selectors/#assist-pipeline-selector
   */
  assist_pipeline: SelectorOptions | null;
}

export interface AttributeSelector {
  /**
   * The attributes selector shows a list of state attributes from a provided entity of which one can be selected.
   * https://www.home-assistant.io/docs/blueprint/selectors/#attribute-selector
   */
  attribute: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * The entity ID of which an state attribute can be selected from.
     * https://www.home-assistant.io/docs/blueprint/selectors/#attribute-selector
     */
    entity_id: Entity;

    /**
     * List of attribute names to hide from the UI. Hidden attributes can still be provided manually.
     * https://www.home-assistant.io/docs/blueprint/selectors/#attribute-selector
     */
    hide_attributes?: string[];
  };
}

export interface BackupLocationSelector {
  /**
   * The backup location selector shows a list of places a backup could go, depending on what you have configured in storage.
   * https://www.home-assistant.io/docs/blueprint/selectors/#backup-location-selector
   */
  backup_location: SelectorOptions | null;
}

export interface BooleanSelector {
  /**
   * The boolean selector shows a toggle that allows the user to turn on or off the selected option.
   * https://www.home-assistant.io/docs/blueprint/selectors/#boolean-selector
   */
  boolean: SelectorOptions | null;
}

export interface ColorRGBSelector {
  /**
   * The RGB color selector allows the user to select a color from a color picker from the user interface, and returns the RGB color value.
   * https://www.home-assistant.io/docs/blueprint/selectors/#rgb-color-selector
   */
  color_rgb: SelectorOptions | null;
}

export interface ColorTempSelector {
  /**
   * The color temperature selector allows you to select a color temperature from a gradient using a slider.
   * https://www.home-assistant.io/docs/blueprint/selectors/#color-temperature-selector
   */
  color_temp: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * The chosen unit for the color temperature. This can be either `kelvin` or `mired`. `mired` is the default for historical reasons.
     * https://www.home-assistant.io/docs/blueprint/selectors/#color-temperature-selector
     */
    unit?: "kelvin" | "mired";

    /**
     * The minimum color temperature in the chosen unit.
     * https://www.home-assistant.io/docs/blueprint/selectors/#color-temperature-selector
     */
    min?: number;

    /**
     * The maximum color temperature in the chosen unit.
     * https://www.home-assistant.io/docs/blueprint/selectors/#color-temperature-selector
     */
    max?: number;

    /**
     * The minimum color temperature in mireds (legacy).
     * https://www.home-assistant.io/docs/blueprint/selectors/#color-temperature-selector
     */
    min_mireds?: PositiveInteger;

    /**
     * The maximum color temperature in mireds (legacy).
     * https://www.home-assistant.io/docs/blueprint/selectors/#color-temperature-selector
     */
    max_mireds?: PositiveInteger;
  } | null;
}

export interface ConditionSelector {
  /**
   * The condition selector allows the user to input one or more conditions..
   * https://www.home-assistant.io/docs/blueprint/selectors/#condition-selector
   */
  condition: SelectorOptions | null;
}

export interface ConfigEntrySelector {
  /**
   * The config entry selector allows the user to select an integration configuration entry. The selector returns the entry ID of the selected integration configuration entry.
   * https://www.home-assistant.io/docs/blueprint/selectors/#config-entry-selector
   */
  config_entry: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * Can be set to an integration domain. Limits the list of config entries provided by the set integration domain.
     * https://www.home-assistant.io/docs/blueprint/selectors/#config-entry-selector
     */
    integration?: Domain;
  } | null;
}

export interface ConstantSelector {
  /**
   * The constant selector shows a toggle that allows the user to enable the selected option. This is similar to the boolean selector, the difference is that the constant selector has no value when it's not enabled.
   * https://www.home-assistant.io/docs/blueprint/selectors/#constant-selector
   */
  constant: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * The label that is shown in the UI for this constant.
     * https://www.home-assistant.io/docs/blueprint/selectors/#constant-selector
     */
    label?: string;

    /**
     * Translation key for internationalization support.
     * https://www.home-assistant.io/docs/blueprint/selectors/#constant-selector
     */
    translation_key?: string;

    /**
     * Value that is returned when this constant is enabled by the user
     * https://www.home-assistant.io/docs/blueprint/selectors/#constant-selector
     */
    value: string | number | boolean;
  };
}

export interface ConversationAgentSelector {
  /**
   * The conversation agent selector allows picking a conversation agent.
   * https://www.home-assistant.io/docs/blueprint/selectors/#conversation-agent-selector
   */
  conversation_agent: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * Limits the list of conversation agents to those supporting the specified language.
     * https://www.home-assistant.io/docs/blueprint/selectors/#conversation-agent-selector
     */
    language?: string;
  } | null;
}

export interface CountrySelector {
  /**
   * The country selector allows a user to pick a country from a list of countries.
   * https://www.home-assistant.io/docs/blueprint/selectors/#country-selector
   */
  country: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * A list of countries to pick from, this should be ISO 3166 country codes.
     * https://www.home-assistant.io/docs/blueprint/selectors/#country-selector
     */
    countries?: string[];

    /**
     * Should the options be sorted by name, if set to true, the order of the provided countries is kept.
     * https://www.home-assistant.io/docs/blueprint/selectors/#country-selector
     */
    no_sort?: BooleanValue;
  } | null;
}

export interface DateSelector {
  /**
   * The date selector shows a date input that allows the user to specify a date.
   * https://www.home-assistant.io/docs/blueprint/selectors/#date-selector
   */
  date: SelectorOptions | null;
}

export interface DateTimeSelector {
  /**
   * The date selector shows a date and time input that allows the user to specify a date with a specific time.
   * https://www.home-assistant.io/docs/blueprint/selectors/#date--time-selector
   */
  datetime: SelectorOptions | null;
}

interface DeviceSelectorFilter {
  /**
   * Can be set to an integration domain. Limits the list of devices to devices provided by the set integration domain.
   * https://www.home-assistant.io/docs/blueprint/selectors/#device-selector
   */
  integration?: Domain;

  /**
   * When set, it limits the list of devices to devices provided by the set manufacturer name.
   * https://www.home-assistant.io/docs/blueprint/selectors/#device-selector
   */
  manufacturer?: string;

  /**
   * When set, it limits the list of devices to devices that have the set model.
   * https://www.home-assistant.io/docs/blueprint/selectors/#device-selector
   */
  model?: string;

  /**
   * When set, the list of devices is limited to devices that have the set model ID.
   * https://www.home-assistant.io/docs/blueprint/selectors/#device-selector
   */
  model_id?: string;
}

export interface DeviceSelector {
  /**
   * The device selector shows a device finder that can pick a single device.
   * https://www.home-assistant.io/docs/blueprint/selectors/#device-selector
   */
  device: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * When entity options are provided, the list of devices is filtered by devices that at least provide one entity that matches the given conditions.
     * https://www.home-assistant.io/docs/blueprint/selectors/#device-selector
     */
    entity?: EntitySelectorFilter | EntitySelectorFilter[];

    /**
     * When filter options are provided, the list of devices is filtered by devices that at least provide one entity that matches the given conditions.
     * https://www.home-assistant.io/docs/blueprint/selectors/#device-selector
     */
    filter?: DeviceSelectorFilter | DeviceSelectorFilter[];

    /**
     * Home Assistant still accepts this here, but `filter` is the place for it.
     * @doNotSuggest true
     */
    integration?: Domain;

    /**
     * Home Assistant still accepts this here, but `filter` is the place for it.
     * @doNotSuggest true
     */
    manufacturer?: string;

    /**
     * Home Assistant still accepts this here, but `filter` is the place for it.
     * @doNotSuggest true
     */
    model?: string;

    /**
     * Allows selecting multiple devices. If set to `true`, the resulting value of this selector will be a list instead of a single string value.
     * https://www.home-assistant.io/docs/blueprint/selectors/#device-selector
     */
    multiple?: BooleanValue;
  } | null;
}

export interface DurationSelector {
  /**
   * The duration select allow the user to select a time duration. This can be helpful for, e.g., delays or offsets.
   * https://www.home-assistant.io/docs/blueprint/selectors/#duration-selector
   */
  duration: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * When true, the duration selector will allow selecting days.
     * https://www.home-assistant.io/docs/blueprint/selectors/#duration-selector
     */
    enable_day?: BooleanValue;

    /**
     * When true, the duration selector will allow selecting milliseconds.
     * https://www.home-assistant.io/docs/blueprint/selectors/#duration-selector
     */
    enable_millisecond?: BooleanValue;

    /**
     * Allow negative durations. Will default to False in HA Core 2025.6.0.
     * https://www.home-assistant.io/docs/blueprint/selectors/#duration-selector
     */
    allow_negative?: BooleanValue;

    /**
     * When false, the duration selector won't allow selecting seconds.
     * https://www.home-assistant.io/docs/blueprint/selectors/#duration-selector
     */
    enable_second?: BooleanValue;

    /**
     * Which durations can be selected: only positive ones, also negative ones, or an offset before or after.
     * https://www.home-assistant.io/docs/blueprint/selectors/#duration-selector
     */
    mode?: "positive" | "signed" | "offset";
  } | null;
}

interface EntitySelectorFilter {
  /**
   * Can be set to an integration domain. Limits the list of devices that provide entities by the set integration domain.
   * https://www.home-assistant.io/docs/blueprint/selectors/#entity-selector
   */
  integration?: Domain;
  /**
   * Limits the list of devices that provide entities of a certain domain.
   * https://www.home-assistant.io/docs/blueprint/selectors/#entity-selector
   */
  domain?: Domain | Domain[];
  /**
   * Limits the list of entities to entities that have a certain device class.
   * https://www.home-assistant.io/docs/blueprint/selectors/#entity-selector
   */
  device_class?: DeviceClassFilter | DeviceClassFilter[];
  /**
   * Limits the list of entities to entities that have a certain supported feature.
   * https://www.home-assistant.io/docs/blueprint/selectors/#entity-selector
   */
  supported_features?: SupportedFeature | (SupportedFeature | SupportedFeature[])[];
  /**
   * Limits the list of entities to entities with these values of their capability attributes, for example `supported_color_modes`.
   * https://www.home-assistant.io/docs/blueprint/selectors/#entity-selector
   */
  capabilities?: { [key: string]: (string | string[])[] };
  /**
   * Limits the list of entities to entities that have a certain unit of measurement.
   * https://www.home-assistant.io/docs/blueprint/selectors/#entity-selector
   */
  unit_of_measurement?: string | string[];
}

interface EntityWithDeviceSelectorFilter extends EntitySelectorFilter {
  /**
   * Limits the list of entities to entities of devices that match these conditions.
   * https://www.home-assistant.io/docs/blueprint/selectors/#entity-selector
   */
  device?: DeviceSelectorFilter;
}

export interface EntitySelector {
  /**
   * The entity selector shows an entity finder that can pick a single entity.
   * https://www.home-assistant.io/docs/blueprint/selectors/#entity-selector
   */
  entity: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * List of entity IDs to exclude from the selectable list.
     * https://www.home-assistant.io/docs/blueprint/selectors/#entity-selector
     */
    exclude_entities?: Entity[];

    /**
     * List of entity IDs to limit the selectable list to.
     * https://www.home-assistant.io/docs/blueprint/selectors/#entity-selector
     */
    include_entities?: Entity[];

    /**
     * Home Assistant still accepts this here, but `filter` is the place for it.
     * @doNotSuggest true
     */
    integration?: Domain;

    /**
     * Home Assistant still accepts this here, but `filter` is the place for it.
     * @doNotSuggest true
     */
    domain?: Domain | Domain[];

    /**
     * Home Assistant still accepts this here, but `filter` is the place for it.
     * @doNotSuggest true
     */
    device_class?: DeviceClassFilter | DeviceClassFilter[];

    /**
     * When filter options are provided, the entities are limited by entities that at least match the given conditions.
     * https://www.home-assistant.io/docs/blueprint/selectors/#entity-selector
     */
    filter?: EntityWithDeviceSelectorFilter | EntityWithDeviceSelectorFilter[];
    /**
     * Allows selecting multiple devices. If set to `true`, the resulting value of this selector will be a list instead of a single string value.
     * https://www.home-assistant.io/docs/blueprint/selectors/#entity-selector
     */
    multiple?: BooleanValue;

    /**
     * Allows reordering of entities (only applies if `multiple` is set to `true`).
     * https://www.home-assistant.io/docs/blueprint/selectors/#entity-selector
     */
    reorder?: BooleanValue;
  } | null;
}

export interface FileSelector {
  /**
   * The file selector allows the user to select a file.
   * https://www.home-assistant.io/docs/blueprint/selectors/#file-selector
   */
  file: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * File type filter using HTML input accept attribute format.
     * https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/file#accept
     * https://www.home-assistant.io/docs/blueprint/selectors/#file-selector
     */
    accept: string;
  };
}

export interface FloorSelector {
  /**
   * The icon selector shows an icon picker that allows the user to select an icon.
   * https://www.home-assistant.io/docs/blueprint/selectors/#floor-selector
   */
  floor: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * When device options are provided, the list of floors is filtered by floors that have at least one device matching the given conditions.
     * https://www.home-assistant.io/docs/blueprint/selectors/#floor-selector
     */
    device?: DeviceSelectorFilter | DeviceSelectorFilter[];

    /**
     * When entity options are provided, the list only includes floors that at least have one entity that matches the given conditions.
     * https://www.home-assistant.io/docs/blueprint/selectors/#floor-selector
     */
    entity?: EntitySelectorFilter | EntitySelectorFilter[];

    /**
     * Allows selecting multiple floors. If set to true, the resulting value of this selector will be a list instead of a single string value.
     * https://www.home-assistant.io/docs/blueprint/selectors/#floor-selector
     */
    multiple?: BooleanValue;
  } | null;
}

export interface IconSelector {
  /**
   * The icon selector shows an icon picker that allows the user to select an icon.
   * https://www.home-assistant.io/docs/blueprint/selectors/#icon-selector
   */
  icon: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * Placeholder icon to show, when no icon is selected.
     * https://www.home-assistant.io/docs/blueprint/selectors/#icon-selector
     */
    placeholder?: string;
  } | null;
}

export interface LabelSelector {
  /**
   * The label selector shows a label finder that can pick labels.
   * https://www.home-assistant.io/docs/blueprint/selectors/#label-selector
   */
  label: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * Allows selecting multiple labels. If set to true, the resulting value of this selector will be a list instead of a single string value
     * https://www.home-assistant.io/docs/blueprint/selectors/#label-selector
     */
    multiple?: BooleanValue;
  } | null;
}

export interface LanguageSelector {
  /**
   * The language selector allows a user to pick a language from a list of languages.
   * https://www.home-assistant.io/docs/blueprint/selectors/#language-selector
   */
  language: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * A list of languages to pick from, this should be RFC 5646 languages codes.
     * https://www.home-assistant.io/docs/blueprint/selectors/#language-selector
     */
    languages?: string[];

    /**
     * Should the name of the languages be shown in the language of the user, or in the language itself.
     * https://www.home-assistant.io/docs/blueprint/selectors/#language-selector
     */
    native_name?: BooleanValue;

    /**
     * Should the options be sorted by name, if set to true, the order of the provided languages is kept.
     * https://www.home-assistant.io/docs/blueprint/selectors/#language-selector
     */
    no_sort?: BooleanValue;
  } | null;
}

export interface LocationSelector {
  /**
   * The icon selector shows an icon picker that allows the user to select an icon.
   * https://www.home-assistant.io/docs/blueprint/selectors/#location-selector
   */
  location: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * An optional icon to show on the map.
     * https://www.home-assistant.io/docs/blueprint/selectors/#location-selector
     */
    icon?: string;

    /**
     * Allow selecting the radius of the location. If enabled, the radius will be returned in meters.
     * https://www.home-assistant.io/docs/blueprint/selectors/#location-selector
     */
    radius?: BooleanValue;
  } | null;
}

export interface MediaSelector {
  /**
   * The media selector is a powerful selector that allows a user to easily select media to play on a media device.
   * https://www.home-assistant.io/docs/blueprint/selectors/#media-selector
   */
  media: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * List of media types that can be selected, such as `image/*`.
     * https://www.home-assistant.io/docs/blueprint/selectors/#media-selector
     */
    accept?: string[];

    /**
     * Allows selecting multiple media items.
     * https://www.home-assistant.io/docs/blueprint/selectors/#media-selector
     */
    multiple?: BooleanValue;

    /**
     * Allows uploading an image (only applies if `accept` is set).
     * https://www.home-assistant.io/docs/blueprint/selectors/#media-selector
     */
    image_upload?: BooleanValue;
  } | null;
}

interface NumberSelectorOptions {
  /**
   * Shows the value, but doesn't allow changing it.
   */
  read_only?: BooleanValue;

  /**
   * The step value of the number value.
   * https://www.home-assistant.io/docs/blueprint/selectors/#number-selector
   */
  step?: number | "any";

  /**
   * Unit of measurement in which the number value is expressed in.
   * https://www.home-assistant.io/docs/blueprint/selectors/#number-selector
   */
  unit_of_measurement?: string;

  /**
   * Translation key for internationalization support.
   * https://www.home-assistant.io/docs/blueprint/selectors/#number-selector
   */
  translation_key?: string;
}

/** A slider needs both ends */
interface NumberSliderOptions extends NumberSelectorOptions {
  /**
   * The maximum user-settable number value.
   * https://www.home-assistant.io/docs/blueprint/selectors/#number-selector
   */
  max: NumericValue;

  /**
   * The minimal user-settable number value.
   * https://www.home-assistant.io/docs/blueprint/selectors/#number-selector
   */
  min: NumericValue;

  /**
   * This can be either box or slider mode.
   * https://www.home-assistant.io/docs/blueprint/selectors/#number-selector
   */
  mode: "slider";
}

interface NumberBoxOptions extends NumberSelectorOptions {
  /**
   * The maximum user-settable number value.
   * https://www.home-assistant.io/docs/blueprint/selectors/#number-selector
   */
  max?: NumericValue;

  /**
   * The minimal user-settable number value.
   * https://www.home-assistant.io/docs/blueprint/selectors/#number-selector
   */
  min?: NumericValue;

  /**
   * This can be either box or slider mode.
   * https://www.home-assistant.io/docs/blueprint/selectors/#number-selector
   */
  mode?: "box";
}

/** Without a mode, it's a slider if it has both ends, and otherwise a box */
export interface NumberSelector {
  /**
   * The number selector shows either a number input or a slider input, that allows the user to specify a numeric value.
   * https://www.home-assistant.io/docs/blueprint/selectors/#number-selector
   */
  number: NumberSliderOptions | NumberBoxOptions | null;
}

export interface ObjectSelector {
  /**
   * The object selector can be used to input arbitrary data in YAML form. This is useful for e.g. lists and dictionaries like service data.
   * https://www.home-assistant.io/docs/blueprint/selectors/#object-selector
   */
  object: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * The fields of the object. Each is shown in the UI with its own selector.
     * https://www.home-assistant.io/docs/blueprint/selectors/#object-selector
     */
    fields?: {
      [key: string]: {
        /**
         * The selector to use for this field.
         */
        selector: Selector;

        /**
         * The default value of this field.
         */
        default?: any;

        /**
         * Marks if this field must be filled in.
         */
        required?: BooleanValue;

        /**
         * The label that is shown in the UI for this field.
         */
        label?: string;
      };
    };

    /**
     * Allows adding multiple objects. If set to `true`, the resulting value of this selector will be a list instead of a single object.
     * https://www.home-assistant.io/docs/blueprint/selectors/#object-selector
     */
    multiple?: BooleanValue;

    /**
     * The field to show as the label of an object in the list.
     * https://www.home-assistant.io/docs/blueprint/selectors/#object-selector
     */
    label_field?: string;

    /**
     * The field to show as the description of an object in the list.
     * https://www.home-assistant.io/docs/blueprint/selectors/#object-selector
     */
    description_field?: string;

    /**
     * Translation key for internationalization support.
     * https://www.home-assistant.io/docs/blueprint/selectors/#object-selector
     */
    translation_key?: string;
  } | null;
}

export interface QRCodeSelector {
  /**
   * The QR code selector shows a QR code.
   * https://www.home-assistant.io/docs/blueprint/selectors/#qr-code-selector
   */
  qr_code: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * The data that should be represented in the QR code.
     * https://www.home-assistant.io/docs/blueprint/selectors/#qr-code-selector
     */
    data: any;

    /**
     * The scale factor to use, this will make the QR code bigger or smaller.
     * https://www.home-assistant.io/docs/blueprint/selectors/#qr-code-selector
     */
    scale?: PositiveInteger;

    /**
     * The error correction level of the QR code, with a higher error correction level the QR code can be scanned even when some pieces are missing.
     * https://www.home-assistant.io/docs/blueprint/selectors/#qr-code-selector
     */
    error_correction_level?: "low" | "medium" | "quartile" | "high";
  };
}

export interface SelectSelector {
  /**
   * The select selector shows a list of available options from which the user can choose.
   * https://www.home-assistant.io/docs/blueprint/selectors/#select-selector
   */
  select: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * Allows the user to enter and select a custom value (or multiple custom values in addition to the listed options if `multiple` is set to true).
     * https://www.home-assistant.io/docs/blueprint/selectors/#select-selector
     */
    custom_value?: BooleanValue;

    /**
     * This can be either `list` or `dropdown` mode. when not specificied, small lists (5 items or less), are displayed as radio buttons. When more items are added, a dropdown list is used.
     * https://www.home-assistant.io/docs/blueprint/selectors/#select-selector
     */
    mode?: "list" | "dropdown";

    /**
     * Allows selecting multiple options. If set to `true`, the resulting value of this selector will be a list instead of a single string value.
     * https://www.home-assistant.io/docs/blueprint/selectors/#select-selector
     */
    multiple?: BooleanValue;

    /**
     * Display options in alphabetical order.
     * https://www.home-assistant.io/docs/blueprint/selectors/#select-selector
     */
    sort?: BooleanValue;

    /**
     * Translation key for internationalization support.
     * https://www.home-assistant.io/docs/blueprint/selectors/#select-selector
     */
    translation_key?: string;

    /**
     * List of options that the user can choose from.
     * https://www.home-assistant.io/docs/blueprint/selectors/#select-selector
     */
    options:
      | string[]
      | {
        /**
           * The description to show in the UI for this item.
           * https://www.home-assistant.io/docs/blueprint/selectors/#select-selector
           */
        label: string;

        /**
           * The value to return when this label is selected.
           * https://www.home-assistant.io/docs/blueprint/selectors/#select-selector
           */
        value: string;
      }[];
  };
}

export interface StateSelector {
  /**
   * The state selector shows a list of states for a provided entity of which one can be selected.
   * https://www.home-assistant.io/docs/blueprint/selectors/#state-selector
   */
  state: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * The entity ID of which a state can be selected from.
     * https://www.home-assistant.io/docs/blueprint/selectors/#state-selector
     */
    entity_id?: Entity;

    /**
     * List of states to hide from the list.
     * https://www.home-assistant.io/docs/blueprint/selectors/#state-selector
     */
    hide_states?: string[];

    /**
     * Select a value of this attribute instead of a state.
     * https://www.home-assistant.io/docs/blueprint/selectors/#state-selector
     */
    attribute?: string;

    /**
     * Allows selecting multiple states. If set to `true`, the resulting value of this selector will be a list instead of a single string value.
     * https://www.home-assistant.io/docs/blueprint/selectors/#state-selector
     */
    multiple?: BooleanValue;
  } | null;
}

export interface TargetSelector {
  /**
   * The target selector is a rather special selector, allowing the user to select targeted entities, devices or areas for service calls.
   * https://www.home-assistant.io/docs/blueprint/selectors/#target-selector
   */
  target: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * When device options are provided, the targets are limited by devices that at least match the given conditions.
     * https://www.home-assistant.io/docs/blueprint/selectors/#target-selector
     */
    device?: DeviceSelectorFilter | DeviceSelectorFilter[];

    /**
     * When entity options are provided, the targets are limited by entities that at least match the given conditions.
     * https://www.home-assistant.io/docs/blueprint/selectors/#target-selector
     */
    entity?: EntitySelectorFilter | EntitySelectorFilter[];

    /**
     * Only offer the main entities of a device, not its configuration and diagnostic ones.
     * https://www.home-assistant.io/docs/blueprint/selectors/#target-selector
     */
    primary_entities_only?: BooleanValue;
  } | null;
}

export interface TemplateSelector {
  /**
   * The template can be used for allowing the user to input a Jinja2 template.
   * https://www.home-assistant.io/docs/blueprint/selectors/#template-selector
   */
  template: SelectorOptions | null;
}

export interface TextSelector {
  /**
   * The text selector can be used to input a text string.
   * https://www.home-assistant.io/docs/blueprint/selectors/#text-selector
   */
  text: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * Set to true to display the input as a multi-line text box on the user interface.
     * https://www.home-assistant.io/docs/blueprint/selectors/#text-selector
     */
    multiline?: BooleanValue;

    /**
     * Allows adding list of text strings. If set to true, the resulting value of this selector will be a list instead of a single string value.
     * https://www.home-assistant.io/docs/blueprint/selectors/#text-selector
     */
    multiple?: BooleanValue;

    /**
     * Allows adding a prefix to the input field.
     * https://www.home-assistant.io/docs/blueprint/selectors/#text-selector
     */
    prefix?: string;

    /**
     * Allows adding a suffix to the input field.
     * https://www.home-assistant.io/docs/blueprint/selectors/#text-selector
     */
    suffix?: string;

    /**
     * The type of input. This is a browser hint, which can improve the client side validation of the input. The value isn't validated by the backend.
     * https://www.home-assistant.io/docs/blueprint/selectors/#text-selector
     */
    type?:
      | "color"
      | "date"
      | "datetime-local"
      | "email"
      | "month"
      | "number"
      | "password"
      | "search"
      | "tel"
      | "text"
      | "time"
      | "url"
      | "week";

    /**
     * Guides the browser on the type of information which should automatically fill the field. This supplies the HTML autocomplete attribute.
     * https://www.home-assistant.io/docs/blueprint/selectors/#text-selector
     */
    autocomplete?: string;
  } | null;
}

export interface ThemeSelector {
  /**
   * The theme selector allows for selecting a theme from the available themes installed in Home Assistant.
   * https://www.home-assistant.io/docs/blueprint/selectors/#theme-selector
   */
  theme: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * Includes Home Assistant default theme in the list.
     * https://www.home-assistant.io/docs/blueprint/selectors/#theme-selector
     */
    include_default?: BooleanValue;
  } | null;
}

export interface TimeSelector {
  /**
   * The time selector shows a time input that allows the user to specify a time of the day.
   * https://www.home-assistant.io/docs/blueprint/selectors/#time-selector
   */
  time: SelectorOptions | null;
}

export interface TriggerSelector {
  /**
   * The triggers selector allows the user to input one or more triggers. On the user interface, the trigger part of the automation editor is shown.
   * https://www.home-assistant.io/docs/blueprint/selectors/#trigger-selector
   */
  trigger: SelectorOptions | null;
}

export interface AppSelector {
  /**
   * The app selector allows the user to select one of the installed apps (formerly add-ons).
   * https://www.home-assistant.io/docs/blueprint/selectors/#app-selector
   */
  app: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * Limits the list to apps with this name.
     * https://www.home-assistant.io/docs/blueprint/selectors/#app-selector
     */
    name?: string;

    /**
     * Limits the list to apps with this slug.
     * https://www.home-assistant.io/docs/blueprint/selectors/#app-selector
     */
    slug?: string;
  } | null;
}

export interface AutomationBehaviorSelector {
  /**
   * The automation behavior selector allows the user to select when a trigger or condition with several targets applies.
   * https://www.home-assistant.io/docs/blueprint/selectors/#automation-behavior-selector
   */
  automation_behavior: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * Whether the value is for a trigger or a condition.
     * https://www.home-assistant.io/docs/blueprint/selectors/#automation-behavior-selector
     */
    mode: "trigger" | "condition";

    /**
     * Translation key for internationalization support.
     * https://www.home-assistant.io/docs/blueprint/selectors/#automation-behavior-selector
     */
    translation_key?: string;
  };
}

export interface ChooseSelector {
  /**
   * The choose selector allows the user to choose one of several selectors.
   * https://www.home-assistant.io/docs/blueprint/selectors/#choose-selector
   */
  choose: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * The selectors to choose from.
     * https://www.home-assistant.io/docs/blueprint/selectors/#choose-selector
     */
    choices: { [key: string]: { selector: Selector } };

    /**
     * Translation key for internationalization support.
     * https://www.home-assistant.io/docs/blueprint/selectors/#choose-selector
     */
    translation_key?: string;
  };
}

export interface DeviceClassSelector {
  /**
   * The device class selector shows a list of the device classes of a domain.
   * https://www.home-assistant.io/docs/blueprint/selectors/#device-class-selector
   */
  device_class: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * The domain to show the device classes of.
     * https://www.home-assistant.io/docs/blueprint/selectors/#device-class-selector
     */
    domain: Domain;

    /**
     * Allows selecting multiple values. If set to `true`, the resulting value of this selector will be a list.
     * https://www.home-assistant.io/docs/blueprint/selectors/#device-class-selector
     */
    multiple?: BooleanValue;

    /**
     * The other inputs that limit this list.
     * https://www.home-assistant.io/docs/blueprint/selectors/#device-class-selector
     */
    context?: { filter_unit_of_measurement?: string };
  };
}

export interface NumericThresholdSelector {
  /**
   * The numeric threshold selector allows the user to select a threshold: a number or an entity.
   * https://www.home-assistant.io/docs/blueprint/selectors/#numeric-threshold-selector
   */
  numeric_threshold: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * How the value is compared with the threshold.
     * https://www.home-assistant.io/docs/blueprint/selectors/#numeric-threshold-selector
     */
    mode: "crossed" | "changed" | "is";

    /**
     * The units the user can choose from.
     * https://www.home-assistant.io/docs/blueprint/selectors/#numeric-threshold-selector
     */
    unit_of_measurement?: (string | null)[];

    /**
     * Options of the number input.
     * https://www.home-assistant.io/docs/blueprint/selectors/#numeric-threshold-selector
     */
    number?: NumberSelector["number"];

    /**
     * Limits the entities that can be selected.
     * https://www.home-assistant.io/docs/blueprint/selectors/#numeric-threshold-selector
     */
    entity?: EntitySelectorFilter | EntitySelectorFilter[];
  };
}

export interface SerialPortSelector {
  /**
   * The serial port selector shows a list of serial ports.
   * https://www.home-assistant.io/docs/blueprint/selectors/#serial-port-selector
   */
  serial_port: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * Other integrations whose ports are recommended.
     * https://www.home-assistant.io/docs/blueprint/selectors/#serial-port-selector
     */
    extra_recommended_domains?: string[];
  } | null;
}

export interface StateClassSelector {
  /**
   * The state class selector shows a list of sensor state classes.
   * https://www.home-assistant.io/docs/blueprint/selectors/#state-class-selector
   */
  state_class: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * Allows selecting multiple values. If set to `true`, the resulting value of this selector will be a list.
     * https://www.home-assistant.io/docs/blueprint/selectors/#state-class-selector
     */
    multiple?: BooleanValue;

    /**
     * Limits the list to these state classes.
     * https://www.home-assistant.io/docs/blueprint/selectors/#state-class-selector
     */
    state_classes?: StateClassesSensor | StateClassesSensor[];
  } | null;
}

export interface StatisticSelector {
  /**
   * The statistic selector shows a list of the recorded statistics.
   * https://www.home-assistant.io/docs/blueprint/selectors/#statistic-selector
   */
  statistic: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * Allows selecting multiple values. If set to `true`, the resulting value of this selector will be a list.
     * https://www.home-assistant.io/docs/blueprint/selectors/#statistic-selector
     */
    multiple?: BooleanValue;
  } | null;
}

export interface UnitOfMeasurementSelector {
  /**
   * The unit of measurement selector shows a list of units.
   * https://www.home-assistant.io/docs/blueprint/selectors/#unit-of-measurement-selector
   */
  unit_of_measurement: {
    /**
     * Shows the value, but doesn't allow changing it.
     */
    read_only?: BooleanValue;

    /**
     * Limits the list to the units of these device classes.
     * https://www.home-assistant.io/docs/blueprint/selectors/#unit-of-measurement-selector
     */
    device_classes?: DeviceClassesSensor | DeviceClassesSensor[] | null;

    /**
     * Limits the list to the units of these state classes.
     * https://www.home-assistant.io/docs/blueprint/selectors/#unit-of-measurement-selector
     */
    state_classes?: StateClassesSensor | StateClassesSensor[] | null;

    /**
     * The other inputs that limit this list.
     * https://www.home-assistant.io/docs/blueprint/selectors/#unit-of-measurement-selector
     */
    context?: { filter_device_class?: string; filter_state_class?: string };
  } | null;
}
