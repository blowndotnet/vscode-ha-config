/**
 * Template integration
 * Source: https://github.com/home-assistant/core/blob/dev/homeassistant/components/template/
 */
import {
  BooleanValue,
  Data,
  DeviceClassesButton,
  DeviceClassesBinarySensor,
  DeviceClassesCover,
  DeviceClassesMediaPlayer,
  DeviceClassesSensor,
  DynamicTemplate,
  IncludeList,
  IncludeNamed,
  PositiveInteger,
  PressureUnit,
  StateClassesSensor,
  TemperatureUnit,
  Template,
  TemplateValue,
  TimePeriod,
  VisibilityUnit,
  WindSpeedUnit,
} from "../../types";
import { Action } from "../actions";
import { BlueprintUsage } from "./blueprint";
import { Condition } from "../conditions";
import { PlatformSchema } from "../platform";
import { Trigger } from "../triggers";

export type Domain = "template";
export type Schema = Item[] | IncludeList;

// TemplateFile instead of File to avoid JSON schema conflicts
export type TemplateFile = Item | Item[];

export interface Item {
  /**
   * List of alarm control panels
   * https://www.home-assistant.io/integrations/template#alarm-control-panel
   */
  alarm_control_panel?: AlarmControlPanelItem | AlarmControlPanelItem[] | IncludeList;

  /**
   * List of binary sensors
   * https://www.home-assistant.io/integrations/template#binary_sensor
   */
  binary_sensor?: BinarySensorItem | BinarySensorItem[] | IncludeList;

  /**
   * List of buttons
   * https://www.home-assistant.io/integrations/template#button
   */
  button?: ButtonItem | ButtonItem[] | IncludeList;

  /**
   * List of climate entities
   * https://www.home-assistant.io/integrations/template#climate
   */
  climate?: ClimateItem | ClimateItem[] | IncludeList;

  /**
   * List of covers
   * https://www.home-assistant.io/integrations/template#cover
   */
  cover?: CoverItem | CoverItem[] | IncludeList;

  /**
   * List of device trackers
   * https://www.home-assistant.io/integrations/template#device_tracker
   */
  device_tracker?: DeviceTrackerItem | DeviceTrackerItem[] | IncludeList;

  /**
   * List of events
   * https://www.home-assistant.io/integrations/template#event
   */
  event?: EventItem | EventItem[] | IncludeList;

  /**
   * List of fans
   * https://www.home-assistant.io/integrations/template#fan
   */
  fan?: FanItem | FanItem[] | IncludeList;

  /**
   * List of images
   * https://www.home-assistant.io/integrations/template/#image
   */
  image?: ImageItem | ImageItem[] | IncludeList;

  /**
   * List of lights
   * https://www.home-assistant.io/integrations/template#light
   */
  light?: LightItem | LightItem[] | IncludeList;

  /**
   * List of locks
   * https://www.home-assistant.io/integrations/template#lock
   */
  lock?: LockItem | LockItem[] | IncludeList;

  /**
   * List of media players
   * https://www.home-assistant.io/integrations/template#media_player
   */
  media_player?: MediaPlayerItem | MediaPlayerItem[] | IncludeList;

  /**
   * List of numbers
   * https://www.home-assistant.io/integrations/template#number
   */
  number?: NumberItem | NumberItem[] | IncludeList;

  /**
   * List of selects
   * https://www.home-assistant.io/integrations/template#select
   */
  select?: SelectItem | SelectItem[] | IncludeList;

  /**
   * List of sensors
   * https://www.home-assistant.io/integrations/template#sensor
   */
  sensor?: SensorItem | SensorItem[] | IncludeList;

  /**
   * List of switches
   * https://www.home-assistant.io/integrations/template/#switch
   */
  switch?: SwitchItem | SwitchItem[] | IncludeList;

  /**
   * List of updates
   * https://www.home-assistant.io/integrations/template#update
   */
  update?: UpdateItem | UpdateItem[] | IncludeList;

  /**
   * List of vacuums
   * https://www.home-assistant.io/integrations/template#vacuum
   */
  vacuum?: VacuumItem | VacuumItem[] | IncludeList;

  /**
   * List of water heaters
   * https://www.home-assistant.io/integrations/template#water_heater
   */
  water_heater?: WaterHeaterItem | WaterHeaterItem[] | IncludeList;

  /**
   * List of weather entities
   * https://www.home-assistant.io/integrations/template#weather
   */
  weather?: WeatherItem | LegacyWeatherItem | (WeatherItem | LegacyWeatherItem)[] | IncludeList;

  /**
   * Define actions to be executed when the trigger fires. Optional. Variables set by the action script are available when evaluating entity templates.
   * This can be used to interact with anything via services, in particular services with response data. See action documentation.
   * https://www.home-assistant.io/integrations/template/#action
   */
  action?: Action | Action[];

  /**
   * Define actions to be executed when the trigger fires. Optional. Variables set by the action script are available when evaluating entity templates.
   * This can be used to interact with anything via services, in particular services with response data. See action documentation.
   * https://www.home-assistant.io/integrations/template/#action
   */
  actions?: Action | Action[] | IncludeList;

  /**
   * Define conditions that have to be met after a trigger fires and before any actions are executed or sensor updates are performed (for trigger-based entities only). Optional. See condition documentation.
   * https://www.home-assistant.io/integrations/template/#condition
   */
  condition?: Condition | Condition[] | DynamicTemplate | IncludeList;

  /**
   * Define conditions that have to be met after a trigger fires and before any actions are executed or sensor updates are performed (for trigger-based entities only). Optional. See condition documentation.
   * https://www.home-assistant.io/integrations/template/#condition
   */
  conditions?: Condition | Condition[] | DynamicTemplate | IncludeList;

  /**
   * Define an automation trigger to update the entities. Optional. If omitted will update based on referenced entities. See trigger documentation.
   * https://www.home-assistant.io/integrations/template#trigger
   */
  trigger?: Trigger | Trigger[] | IncludeList;

  /**
   * Define an automation trigger to update the entities. Optional. If omitted will update based on referenced entities. See trigger documentation.
   * https://www.home-assistant.io/integrations/template#trigger
   */
  triggers?: Trigger | Trigger[] | IncludeList;

  /**
   * Variables available to the triggers (for trigger-based entities only). Requires triggers.
   * https://www.home-assistant.io/integrations/template/#trigger_variables
   */
  trigger_variables?: Data;

  /**
   * Variables that can be referenced in the templates of the entities in this block. Trigger-based entities resolve them after the triggers and actions; state-based entities resolve them when the configuration is loaded.
   * https://www.home-assistant.io/integrations/template/#variables
   */
  variables?: Data;

  /**
   * Define template sensors or binary sensors based on a blueprint. Optional. See template template documentation.
   * https://www.home-assistant.io/integrations/template/#using-blueprints
   */
  use_blueprint?: BlueprintUsage;

  /**
   * Name of the entity created from the blueprint (with use_blueprint only).
   * https://www.home-assistant.io/integrations/template/#using-blueprints
   */
  name?: Template;

  /**
   * The unique ID for this config block. This will be prefixed to all unique IDs of all entities in this block.
   * https://www.home-assistant.io/integrations/template#unique_id
   */
  unique_id?: string;
}

interface BaseItem {
  /**
   * Defines templates for attributes of the entity: a mapping of attribute names to templates, or one template that returns all the attributes as a mapping.
   * https://www.home-assistant.io/integrations/template#attributes
   */
  attributes?: { [key: string]: TemplateValue } | Template;

  /**
   * Defines a template to get the available state of the entity. If the template either fails to render or returns True, "1", "true", "yes", "on", "enable", or a non-zero number, the entity will be available.
   * https://www.home-assistant.io/integrations/template#availability
   */
  availability?: TemplateValue;

  /**
   * Use default_entity_id instead of name for automatic generation of the entity id. E.g. sensor.my_awesome_sensor. When used without a unique_id, the entity id will update during restart or reload if the entity id is available. If the entity id already exists, the entity id will be created with a number at the end. When used with a unique_id, the default_entity_id is only used when the entity is added for the first time. When set, this overrides a user-customized Entity ID in case the entity was deleted and added again.
   * https://www.home-assistant.io/integrations/template#default_entity_id
   */
  default_entity_id?: string

  /**
   * Defines a template for the icon of the entity.
   * https://www.home-assistant.io/integrations/template#icon
   */
  icon?: TemplateValue;

  /**
   * Defines a template for the entity picture of the sensor.
   * https://www.home-assistant.io/integrations/template#picture
   */
  picture?: TemplateValue;

  /**
   * Defines a template to get the name of the entity.
   * https://www.home-assistant.io/integrations/template#name
   */
  name?: TemplateValue;

  /**
   * An ID that uniquely identifies this entity. Will be combined with the unique ID of the configuration block if available. This allows changing the name, icon and entity_id from the web interface.
   * https://www.home-assistant.io/integrations/template#unique_id
   */
  unique_id?: string;

  /**
   * Variables that can be used in this entity's templates.
   * https://www.home-assistant.io/integrations/template#variables
   */
  variables?: Data;

  /**
   * **Requires a trigger**. Conditions that have to be met to update this entity.
   * https://www.home-assistant.io/integrations/template#conditions
   */
  conditions?: Condition | Condition[] | DynamicTemplate | IncludeList;
}

interface AlarmControlPanelItem extends BaseItem {
  /**
   * Defines actions to run when the alarm is armed to away mode.
   * https://www.home-assistant.io/integrations/template#arm_away
   */
  arm_away?: Action | Action[];

  /**
   * Defines actions to run when the alarm is armed to custom bypass mode.
   * https://www.home-assistant.io/integrations/template#arm_custom_bypass
   */
  arm_custom_bypass?: Action | Action[];

  /**
   * Defines actions to run when the alarm is armed to home mode.
   * https://www.home-assistant.io/integrations/template#arm_home
   */
  arm_home?: Action | Action[];

  /**
   * Defines actions to run when the alarm is armed to night mode.
   * https://www.home-assistant.io/integrations/template#arm_night
   */
  arm_night?: Action | Action[];

  /**
   * Defines actions to run when the alarm is armed to vacation mode.
   * https://www.home-assistant.io/integrations/template#arm_vacation
   */
  arm_vacation?: Action | Action[];

  /**
   * If true, the code is required to arm the alarm.
   * https://www.home-assistant.io/integrations/template#code_arm_required
   */
  code_arm_required?: BooleanValue;

  /**
   * Format for the code used to arm/disarm the alarm. Valid values are 'number', 'text', or 'no_code'.
   * https://www.home-assistant.io/integrations/template#code_format
   */
  code_format?: "number" | "text" | "no_code";

  /**
   * Defines actions to run when the alarm is disarmed.
   * https://www.home-assistant.io/integrations/template#disarm
   */
  disarm?: Action | Action[];

  /**
   * Defines a template to get the state of the alarm control panel. Valid values are armed_away, armed_home, armed_night, armed_vacation, arming, disarmed, pending, triggered, unavailable.
   * https://www.home-assistant.io/integrations/template#state
   */
  state?: TemplateValue;

  /**
   * Defines actions to run when the alarm is triggered.
   * https://www.home-assistant.io/integrations/template#trigger
   */
  trigger?: Action | Action[];

  /**
   * Defines if the entity works in optimistic mode: its state changes when a command is given, without waiting for the state template.
   * https://www.home-assistant.io/integrations/template#optimistic
   */
  optimistic?: BooleanValue;
}

export interface BinarySensorItem extends BaseItem {
  /**
   * **Requires a trigger**. After how much time the entity should turn off after it rendered ‘on’.
   * https://www.home-assistant.io/integrations/template#auto_off
   */
  auto_off?: TimePeriod | Template;

  /**
   * The amount of time (ie 0:00:05) the template state must be not met before this sensor will switch to on. This can also be a template.
   * https://www.home-assistant.io/integrations/template#delay_off
   */
  delay_off?: TimePeriod | Template;

  /**
   * The amount of time (ie 0:00:05) the template state must be met before this sensor will switch to on. This can also be a template.
   * https://www.home-assistant.io/integrations/template#delay_on
   */
  delay_on?: TimePeriod | Template;

  /**
   * Sets the class of the device, changing the device state and icon that is displayed on the UI (see below). It does not set the unit_of_measurement.
   * https://www.home-assistant.io/integrations/template#device_class
   */
  device_class?: DeviceClassesBinarySensor;

  /**
   * Defines a template for the entity picture of the sensor.
   * https://www.home-assistant.io/integrations/template#picture
   */
  picture?: TemplateValue;

  /**
   * The sensor is on if the template evaluates as True, yes, on, enable or a positive number. Any other value will render it as off. The actual appearance in the frontend (Open/Closed, Detected/Clear etc) depends on the sensor’s device_class value
   * https://www.home-assistant.io/integrations/template#state
   */
  state?: TemplateValue;

  /**
   * Defines the unit of measurement of the sensor, if any.
   * https://www.home-assistant.io/integrations/template#unit_of_measurement
   */
  unit_of_measurement?: string;
}

interface ButtonItem extends BaseItem {
  /**
   * Defines actions to run to press the button.
   * https://www.home-assistant.io/integrations/template#button
   */
  press?: Action | Action[];

  /**
   * Sets the class of the button, changing the icon that is displayed on the UI.
   * https://www.home-assistant.io/integrations/template#device_class
   */
  device_class?: DeviceClassesButton;
}

interface CoverItem extends BaseItem {
  /**
   * Defines actions to run when the cover is given a close command.
   * https://www.home-assistant.io/integrations/template#close_cover
   */
  close_cover?: Action | Action[];

  /**
   * Sets the class of the device, changing the device state and icon that is displayed on the UI.
   * https://www.home-assistant.io/integrations/template#device_class
   */
  device_class?: DeviceClassesCover;

  /**
   * Defines actions to run when the cover is given an open command.
   * https://www.home-assistant.io/integrations/template#open_cover
   */
  open_cover?: Action | Action[];

  /**
   * Defines if the cover works in optimistic mode.
   * https://www.home-assistant.io/integrations/template#optimistic
   */
  optimistic?: BooleanValue;

  /**
   * Defines a template to get the position of the cover. Legal values are numbers between 0 (closed) and 100 (open).
   * https://www.home-assistant.io/integrations/template#position
   */
  position?: TemplateValue;

  /**
   * Defines actions to run when the cover is given a set position command. The position is available as `position` variable.
   * https://www.home-assistant.io/integrations/template#set_cover_position
   */
  set_cover_position?: Action | Action[];

  /**
   * Defines actions to run when the cover is given a set tilt position command. The tilt position is available as `tilt` variable.
   * https://www.home-assistant.io/integrations/template#set_cover_tilt_position
   */
  set_cover_tilt_position?: Action | Action[];

  /**
   * Defines a template to get the state of the cover. Valid values are open, opening, closed, closing.
   * https://www.home-assistant.io/integrations/template#state
   */
  state?: TemplateValue;

  /**
   * Defines actions to run when the cover is given a stop command.
   * https://www.home-assistant.io/integrations/template#stop_cover
   */
  stop_cover?: Action | Action[];

  /**
   * Defines a template to get the tilt position of the cover. Legal values are numbers between 0 (closed) and 100 (open).
   * https://www.home-assistant.io/integrations/template#tilt
   */
  tilt?: TemplateValue;

  /**
   * Defines if the cover tilt works in optimistic mode.
   * https://www.home-assistant.io/integrations/template#tilt_optimistic
   */
  tilt_optimistic?: BooleanValue;

  /**
   * The speeds the cover supports.
   * https://www.home-assistant.io/integrations/template#supported_speeds
   */
  supported_speeds?: string | string[];

  /**
   * Defines a template to get the tilt position that counts as open.
   * https://www.home-assistant.io/integrations/template#open_tilt_position
   */
  open_tilt_position?: TemplateValue;

  /**
   * Defines a template to get the tilt positions that count as closed.
   * https://www.home-assistant.io/integrations/template#closed_tilt_positions
   */
  closed_tilt_positions?: TemplateValue;

  /**
   * Defines a template to get the angle of the tilt at position 0.
   * https://www.home-assistant.io/integrations/template#tilt_start_angle
   */
  tilt_start_angle?: TemplateValue;

  /**
   * Defines a template to get the angle of the tilt at position 100.
   * https://www.home-assistant.io/integrations/template#tilt_end_angle
   */
  tilt_end_angle?: TemplateValue;
}

interface EventItem extends BaseItem {
  /**
   * Sets the class of the device, changing the device state and icon that is displayed on the UI.
   * https://www.home-assistant.io/integrations/template#device_class
   */
  device_class?: string;

  /**
   * Defines a template for the event type.
   * https://www.home-assistant.io/integrations/template#event_type
   */
  event_type?: TemplateValue;

  /**
   * Defines a template for the list of available event types. Must render as a list.
   * https://www.home-assistant.io/integrations/template#event_types
   */
  event_types?: TemplateValue;
}

interface FanItem extends BaseItem {
  /**
   * Defines a template to get the direction of the fan. Valid values are 'forward' or 'reverse'.
   * https://www.home-assistant.io/integrations/template#direction
   */
  direction?: TemplateValue;

  /**
   * Defines a template to get the oscillating state of the fan. Valid values are true or false.
   * https://www.home-assistant.io/integrations/template#oscillating
   */
  oscillating?: TemplateValue;

  /**
   * Defines a template to get the speed percentage of the fan.
   * https://www.home-assistant.io/integrations/template#percentage
   */
  percentage?: TemplateValue;

  /**
   * Defines a template to get the preset mode of the fan.
   * https://www.home-assistant.io/integrations/template#preset_mode
   */
  preset_mode?: TemplateValue;

  /**
   * List of preset modes the fan is capable of.
   * https://www.home-assistant.io/integrations/template#preset_modes
   */
  preset_modes?: string | string[];

  /**
   * Defines actions to run when the fan is given a direction command.
   * https://www.home-assistant.io/integrations/template#set_direction
   */
  set_direction?: Action | Action[];

  /**
   * Defines actions to run when the fan is given an oscillating command.
   * https://www.home-assistant.io/integrations/template#set_oscillating
   */
  set_oscillating?: Action | Action[];

  /**
   * Defines actions to run when the fan is given a speed percentage command.
   * https://www.home-assistant.io/integrations/template#set_percentage
   */
  set_percentage?: Action | Action[];

  /**
   * Defines actions to run when the fan is given a preset mode command.
   * https://www.home-assistant.io/integrations/template#set_preset_mode
   */
  set_preset_mode?: Action | Action[];

  /**
   * The number of speeds the fan supports.
   * https://www.home-assistant.io/integrations/template#speed_count
   */
  speed_count?: number;

  /**
   * Defines a template to get the state of the fan. Valid values are 'on' or 'off'.
   * https://www.home-assistant.io/integrations/template#state
   */
  state?: TemplateValue;

  /**
   * Defines actions to run when the fan is turned off.
   * https://www.home-assistant.io/integrations/template#turn_off
   */
  turn_off?: Action | Action[];

  /**
   * Defines actions to run when the fan is turned on.
   * https://www.home-assistant.io/integrations/template#turn_on
   */
  turn_on?: Action | Action[];

  /**
   * Defines if the entity works in optimistic mode: its state changes when a command is given, without waiting for the state template.
   * https://www.home-assistant.io/integrations/template#optimistic
   */
  optimistic?: BooleanValue;
}

interface LightItem extends BaseItem {
  /**
   * Defines a template to get the current effect.
   * https://www.home-assistant.io/integrations/template#effect
   */
  effect?: TemplateValue;

  /**
   * Defines a template to get the list of supported effects. Must render as a list.
   * https://www.home-assistant.io/integrations/template#effect_list
   */
  effect_list?: TemplateValue;

  /**
   * Defines a template to get the HS color of the light. Must render as a tuple (hue, saturation).
   * https://www.home-assistant.io/integrations/template#hs
   */
  hs?: TemplateValue;

  /**
   * Defines a template to get the brightness of the light.
   * https://www.home-assistant.io/integrations/template#level
   */
  level?: TemplateValue;

  /**
   * Defines a template to get the maximum mireds value of the light.
   * https://www.home-assistant.io/integrations/template#max_mireds
   */
  max_mireds?: TemplateValue;

  /**
   * Defines a template to get the minimum mireds value of the light.
   * https://www.home-assistant.io/integrations/template#min_mireds
   */
  min_mireds?: TemplateValue;

  /**
   * Defines a template to get the RGB color of the light. Must render as a tuple (red, green, blue).
   * https://www.home-assistant.io/integrations/template#rgb
   */
  rgb?: TemplateValue;

  /**
   * Defines a template to get the RGBW color of the light. Must render as a tuple (red, green, blue, white).
   * https://www.home-assistant.io/integrations/template#rgbw
   */
  rgbw?: TemplateValue;

  /**
   * Defines a template to get the RGBWW color of the light. Must render as a tuple (red, green, blue, cold white, warm white).
   * https://www.home-assistant.io/integrations/template#rgbww
   */
  rgbww?: TemplateValue;

  /**
   * Defines actions to run when the light is given an effect command.
   * https://www.home-assistant.io/integrations/template#set_effect
   */
  set_effect?: Action | Action[];

  /**
   * Defines actions to run when the light is given an HS color command.
   * https://www.home-assistant.io/integrations/template#set_hs
   */
  set_hs?: Action | Action[];

  /**
   * Defines actions to run when the light is given a brightness command.
   * https://www.home-assistant.io/integrations/template#set_level
   */
  set_level?: Action | Action[];

  /**
   * Defines actions to run when the light is given an RGB color command.
   * https://www.home-assistant.io/integrations/template#set_rgb
   */
  set_rgb?: Action | Action[];

  /**
   * Defines actions to run when the light is given an RGBW color command.
   * https://www.home-assistant.io/integrations/template#set_rgbw
   */
  set_rgbw?: Action | Action[];

  /**
   * Defines actions to run when the light is given an RGBWW color command.
   * https://www.home-assistant.io/integrations/template#set_rgbww
   */
  set_rgbww?: Action | Action[];

  /**
   * Defines actions to run when the light is given a color temperature command.
   * https://www.home-assistant.io/integrations/template#set_temperature
   */
  set_temperature?: Action | Action[];

  /**
   * Defines a template to get the state of the light. Valid values are 'on' or 'off'.
   * https://www.home-assistant.io/integrations/template#state
   */
  state?: TemplateValue;

  /**
   * Defines a template to get if the light supports transition.
   * https://www.home-assistant.io/integrations/template#supports_transition
   */
  supports_transition?: TemplateValue;

  /**
   * Defines a template to get the color temperature of the light.
   * https://www.home-assistant.io/integrations/template#temperature
   */
  temperature?: TemplateValue;

  /**
   * Defines actions to run when the light is turned off.
   * https://www.home-assistant.io/integrations/template#turn_off
   */
  turn_off?: Action | Action[];

  /**
   * Defines actions to run when the light is turned on.
   * https://www.home-assistant.io/integrations/template#turn_on
   */
  turn_on?: Action | Action[];

  /**
   * Defines if the entity works in optimistic mode: its state changes when a command is given, without waiting for the state template.
   * https://www.home-assistant.io/integrations/template#optimistic
   */
  optimistic?: BooleanValue;

  /**
   * Defines a template to get the maximum color temperature of the light in kelvin.
   * https://www.home-assistant.io/integrations/template#max_kelvin
   */
  max_kelvin?: TemplateValue;

  /**
   * Defines a template to get the minimum color temperature of the light in kelvin.
   * https://www.home-assistant.io/integrations/template#min_kelvin
   */
  min_kelvin?: TemplateValue;

  /**
   * Defines a template to get the color temperature of the light in kelvin.
   * https://www.home-assistant.io/integrations/template#temperature_kelvin
   */
  temperature_kelvin?: TemplateValue;

  /**
   * Defines a template to get the XY color of the light. Must render as a tuple (x, y).
   * https://www.home-assistant.io/integrations/template#xy
   */
  xy?: TemplateValue;

  /**
   * Defines actions to run when the light is given an XY color command.
   * https://www.home-assistant.io/integrations/template#set_xy
   */
  set_xy?: Action | Action[];
}

interface LockItem extends BaseItem {
  /**
   * Defines a template for the code format. Should be a valid Python regex or None.
   * https://www.home-assistant.io/integrations/template#code_format
   */
  code_format?: TemplateValue;

  /**
   * Defines actions to run to lock the lock.
   * https://www.home-assistant.io/integrations/template#lock
   */
  lock?: Action | Action[];

  /**
   * Defines actions to run to open the lock.
   * https://www.home-assistant.io/integrations/template#open
   */
  open?: Action | Action[];

  /**
   * Defines a template to get the state of the lock. Valid values are locked, unlocked, open, locking, unlocking, opening, jammed.
   * https://www.home-assistant.io/integrations/template#state
   */
  state?: TemplateValue;

  /**
   * Defines actions to run to unlock the lock.
   * https://www.home-assistant.io/integrations/template#unlock
   */
  unlock?: Action | Action[];

  /**
   * Defines if the entity works in optimistic mode: its state changes when a command is given, without waiting for the state template.
   * https://www.home-assistant.io/integrations/template#optimistic
   */
  optimistic?: BooleanValue;
}

interface ImageItem extends BaseItem {
  /**
   * The URL on which the image is served.
   * https://www.home-assistant.io/integrations/template/#url
   */
  url: TemplateValue;

  /**
   * Enable or disable SSL certificate verification.
   * Set to false to use an http-only URL, or you have a self-signed SSL certificate and haven’t installed the CA certificate to enable verification.
   * https://www.home-assistant.io/integrations/template/#verify_ssl
   */
  verify_ssl?: BooleanValue;
}

interface NumberItem extends BaseItem {
  /**
   * Template for the number’s maximum value.
   * https://www.home-assistant.io/integrations/template#max
   */
  max?: TemplateValue;

  /**
   * Template for the number’s minimum value.
   * https://www.home-assistant.io/integrations/template#min
   */
  min?: TemplateValue;

  /**
   * Flag that defines if number works in optimistic mode.
   * https://www.home-assistant.io/integrations/template#optimistic
   */
  optimistic?: BooleanValue;

  /**
   * Defines actions to run when the number value changes. The variable `value` will contain the number entered.
   * https://www.home-assistant.io/integrations/template#set_value
   */
  set_value: Action | Action[];

  /**
   * Defines a template to get the state of the sensor.
   * https://www.home-assistant.io/integrations/template#state
   */
  state?: TemplateValue;

  /**
   * Template for the number’s increment/decrement step.
   * https://www.home-assistant.io/integrations/template#step
   */
  step?: TemplateValue;

  /**
   * Sets the class of the number, changing the icon that is displayed on the UI.
   * https://www.home-assistant.io/integrations/template#device_class
   */
  device_class?: DeviceClassesSensor;

  /**
   * Defines the unit of measurement of the number, if any.
   * https://www.home-assistant.io/integrations/template#unit_of_measurement
   */
  unit_of_measurement?: string;
}

interface SelectItem extends BaseItem {
  /**
   * Flag that defines if select works in optimistic mode.
   * https://www.home-assistant.io/integrations/template#options
   */
  optimistic?: BooleanValue;

  /**
   * Template for the select’s available options.
   * https://www.home-assistant.io/integrations/template#options
   */
  options: TemplateValue;

  /**
   * Defines actions to run to select an option from the options list. The variable `option` will contain the option selected.
   * https://www.home-assistant.io/integrations/template#select_option
   */
  select_option?: Action | Action[];

  /**
   * Template for the select’s current value.
   * https://www.home-assistant.io/integrations/template#state
   */
  state?: TemplateValue;
}

export interface SensorItem extends BaseItem {
  /**
   * Sets the class of the device, changing the device state and icon that is displayed on the UI (see below). It does not set the unit_of_measurement.
   * https://www.home-assistant.io/integrations/template#device_class
   */
  device_class?: DeviceClassesSensor;

  /**
   * Defines a template for the entity picture of the sensor.
   * https://www.home-assistant.io/integrations/template#picture
   */
  picture?: TemplateValue;

  /**
   * The state_class of the sensor. This will also display the value based on the user profile Number Format setting and influence the graphical presentation in the history visualization as a continuous value.
   * https://www.home-assistant.io/integrations/template#state_class
   */
  state_class?: StateClassesSensor;

  /**
   * Defines a template to get the state of the sensor.
   * https://www.home-assistant.io/integrations/template#state
   */
  state: TemplateValue;

  /**
   * Defines the units of measurement of the sensor, if any. This will also display the value based on the user profile Number Format setting and influence the graphical presentation in the history visualization as a continuous value.
   * https://www.home-assistant.io/integrations/template#state
   */
  unit_of_measurement?: string;

  /**
   * Defines a template for when the state of the sensor was last reset. The state_class must be total.
   * https://www.home-assistant.io/integrations/template#last_reset
   */
  last_reset?: TemplateValue;
}

interface SwitchItem extends BaseItem {
  /**
   * Defines an action to run when the switch is turned off.
   * https://www.home-assistant.io/integrations/template#turn_off
   */
  turn_off?: Action | Action[];

  /**
   * Defines an action to run when the switch is turned on.
   * https://www.home-assistant.io/integrations/template#turn_on
   */
  turn_on?: Action | Action[];

  /**
   * Flag that defines if the switch works in optimistic mode. Defaults to true when there is no state template.
   * https://www.home-assistant.io/integrations/template#optimistic
   */
  optimistic?: BooleanValue;

  /**
   * Defines a template to set the state of the switch. If not defined, the switch will optimistically assume all commands are successful.
   * https://www.home-assistant.io/integrations/template/#state
   */
  state?: TemplateValue;
}

interface UpdateItem extends BaseItem {
  /**
   * Enable automatic backup option.
   * https://www.home-assistant.io/integrations/template#backup
   */
  backup?: BooleanValue;

  /**
   * Sets the class of the device, changing the device state and icon that is displayed on the UI.
   * https://www.home-assistant.io/integrations/template#device_class
   */
  device_class?: string;

  /**
   * Defines a template for whether an update is in progress.
   * https://www.home-assistant.io/integrations/template#in_progress
   */
  in_progress?: TemplateValue;

  /**
   * Defines actions to run to install the update.
   * https://www.home-assistant.io/integrations/template#install
   */
  install?: Action | Action[];

  /**
   * Defines a template for the currently installed version.
   * https://www.home-assistant.io/integrations/template#installed_version
   */
  installed_version?: TemplateValue;

  /**
   * Defines a template for the latest available version.
   * https://www.home-assistant.io/integrations/template#latest_version
   */
  latest_version?: TemplateValue;

  /**
   * Defines a template for the release summary.
   * https://www.home-assistant.io/integrations/template#release_summary
   */
  release_summary?: TemplateValue;

  /**
   * Defines a template for the release URL.
   * https://www.home-assistant.io/integrations/template#release_url
   */
  release_url?: TemplateValue;

  /**
   * Allow selecting a specific version to install.
   * https://www.home-assistant.io/integrations/template#specific_version
   */
  specific_version?: BooleanValue;

  /**
   * Defines a template for the title of the update.
   * https://www.home-assistant.io/integrations/template#title
   */
  title?: TemplateValue;

  /**
   * Defines a template for the update progress percentage.
   * https://www.home-assistant.io/integrations/template#update_percent
   */
  update_percent?: TemplateValue;

  /**
   * Defines a template to get the progress of the update, as a percentage.
   * https://www.home-assistant.io/integrations/template#update_percentage
   */
  update_percentage?: TemplateValue;
}

interface VacuumItem extends BaseItem {
  /**
   * Defines a template to get the battery level of the vacuum. Legal values are numbers between 0 and 100.
   * https://www.home-assistant.io/integrations/template#battery_level
   */
  battery_level?: TemplateValue;

  /**
   * Defines actions to run when the vacuum is given a clean spot command.
   * https://www.home-assistant.io/integrations/template#clean_spot
   */
  clean_spot?: Action | Action[];

  /**
   * Defines a template to get the fan speed of the vacuum.
   * https://www.home-assistant.io/integrations/template#fan_speed
   */
  fan_speed?: TemplateValue;

  /**
   * List of fan speeds supported by the vacuum.
   * https://www.home-assistant.io/integrations/template#fan_speeds
   */
  fan_speeds?: string | string[];

  /**
   * Defines actions to run when the vacuum is given a locate command.
   * https://www.home-assistant.io/integrations/template#locate
   */
  locate?: Action | Action[];

  /**
   * Defines actions to run when the vacuum is paused.
   * https://www.home-assistant.io/integrations/template#pause
   */
  pause?: Action | Action[];

  /**
   * Defines actions to run when the vacuum is given a return to base command.
   * https://www.home-assistant.io/integrations/template#return_to_base
   */
  return_to_base?: Action | Action[];

  /**
   * Defines actions to run when the vacuum is given a command to set the fan speed.
   * https://www.home-assistant.io/integrations/template#set_fan_speed
   */
  set_fan_speed?: Action | Action[];

  /**
   * Defines actions to run when the vacuum is started.
   * https://www.home-assistant.io/integrations/template#start
   */
  start?: Action | Action[];

  /**
   * Defines a template to get the state of the vacuum. Valid values are docked, cleaning, idle, paused, returning, error.
   * https://www.home-assistant.io/integrations/template#state
   */
  state?: TemplateValue;

  /**
   * Defines actions to run when the vacuum is stopped.
   * https://www.home-assistant.io/integrations/template#stop
   */
  stop?: Action | Action[];

  /**
   * Defines if the entity works in optimistic mode: its state changes when a command is given, without waiting for the state template.
   * https://www.home-assistant.io/integrations/template#optimistic
   */
  optimistic?: BooleanValue;

  /**
   * Defines a template to get the areas the vacuum can clean.
   * https://www.home-assistant.io/integrations/template#segments
   */
  segments?: TemplateValue;

  /**
   * Defines actions to run when the vacuum is given a command to clean areas.
   * https://www.home-assistant.io/integrations/template#clean_segments
   */
  clean_segments?: Action | Action[];
}

/**
 * The older names of the options, which Home Assistant still accepts
 */
interface LegacyWeatherItem extends BaseItem {
  /**
   * Defines a template for the apparent temperature.
   * https://www.home-assistant.io/integrations/template#apparent_temperature
   */
  apparent_temperature_template?: TemplateValue;

  /**
   * Defines a template for the attribution to be shown in the frontend.
   * https://www.home-assistant.io/integrations/template#attribution
   */
  attribution_template?: TemplateValue;

  /**
   * Defines a template for the cloud coverage.
   * https://www.home-assistant.io/integrations/template#cloud_coverage
   */
  cloud_coverage_template?: TemplateValue;

  /**
   * Defines a template for the current weather condition.
   * https://www.home-assistant.io/integrations/template#condition
   */
  condition_template: TemplateValue;

  /**
   * Defines a template for the dew point.
   * https://www.home-assistant.io/integrations/template#dew_point
   */
  dew_point_template?: TemplateValue;

  /**
   * Defines a template for the daily forecast data.
   * https://www.home-assistant.io/integrations/template#forecast_daily
   */
  forecast_daily_template?: TemplateValue;

  /**
   * Defines a template for the hourly forecast data.
   * https://www.home-assistant.io/integrations/template#forecast_hourly
   */
  forecast_hourly_template?: TemplateValue;

  /**
   * Defines a template for the twice daily forecast data.
   * https://www.home-assistant.io/integrations/template#forecast_twice_daily
   */
  forecast_twice_daily_template?: TemplateValue;

  /**
   * Defines a template for the current humidity.
   * https://www.home-assistant.io/integrations/template#humidity
   */
  humidity_template: TemplateValue;

  /**
   * Defines a template for the ozone level.
   * https://www.home-assistant.io/integrations/template#ozone
   */
  ozone_template?: TemplateValue;

  /**
   * The unit of measurement for precipitation.
   * https://www.home-assistant.io/integrations/template#precipitation_unit
   */
  precipitation_unit?: string;

  /**
   * Defines a template for the current air pressure.
   * https://www.home-assistant.io/integrations/template#pressure
   */
  pressure_template?: TemplateValue;

  /**
   * Unit for pressure output.
   * https://www.home-assistant.io/integrations/template#pressure_unit
   */
  pressure_unit?: PressureUnit;

  /**
   * Defines a template for the current temperature.
   * https://www.home-assistant.io/integrations/template#temperature
   */
  temperature_template: TemplateValue;

  /**
   * Unit for temperature output.
   * https://www.home-assistant.io/integrations/template#temperature_unit
   */
  temperature_unit?: TemperatureUnit;

  /**
   * Defines a template for the UV index.
   * https://www.home-assistant.io/integrations/template#uv_index
   */
  uv_index_template?: TemplateValue;

  /**
   * Defines a template for the current visibility.
   * https://www.home-assistant.io/integrations/template#visibility
   */
  visibility_template?: TemplateValue;

  /**
   * Unit for visibility output.
   * https://www.home-assistant.io/integrations/template#visibility_unit
   */
  visibility_unit?: VisibilityUnit;

  /**
   * Defines a template for the current wind bearing.
   * https://www.home-assistant.io/integrations/template#wind_bearing
   */
  wind_bearing_template?: TemplateValue;

  /**
   * Defines a template for the current wind gust speed.
   * https://www.home-assistant.io/integrations/template#wind_gust_speed
   */
  wind_gust_speed_template?: TemplateValue;

  /**
   * Defines a template for the current wind speed.
   * https://www.home-assistant.io/integrations/template#wind_speed
   */
  wind_speed_template?: TemplateValue;

  /**
   * Unit for wind speed output.
   * https://www.home-assistant.io/integrations/template#wind_speed_unit
   */
  wind_speed_unit?: WindSpeedUnit;
}

interface WeatherItem extends BaseItem {
  /**
   * Defines a template for the apparent temperature.
   * https://www.home-assistant.io/integrations/template#apparent_temperature
   */
  apparent_temperature?: TemplateValue;

  /**
   * Defines a template for the attribution to be shown in the frontend.
   * https://www.home-assistant.io/integrations/template#attribution
   */
  attribution?: TemplateValue;

  /**
   * Defines a template for the cloud coverage.
   * https://www.home-assistant.io/integrations/template#cloud_coverage
   */
  cloud_coverage?: TemplateValue;

  /**
   * Defines a template for the current weather condition.
   * https://www.home-assistant.io/integrations/template#condition
   */
  condition?: TemplateValue;

  /**
   * Defines a template for the dew point.
   * https://www.home-assistant.io/integrations/template#dew_point
   */
  dew_point?: TemplateValue;

  /**
   * Defines a template for the daily forecast data.
   * https://www.home-assistant.io/integrations/template#forecast_daily
   */
  forecast_daily?: TemplateValue;

  /**
   * Defines a template for the hourly forecast data.
   * https://www.home-assistant.io/integrations/template#forecast_hourly
   */
  forecast_hourly?: TemplateValue;

  /**
   * Defines a template for the twice daily forecast data.
   * https://www.home-assistant.io/integrations/template#forecast_twice_daily
   */
  forecast_twice_daily?: TemplateValue;

  /**
   * Defines a template for the current humidity.
   * https://www.home-assistant.io/integrations/template#humidity
   */
  humidity?: TemplateValue;

  /**
   * Defines a template for the ozone level.
   * https://www.home-assistant.io/integrations/template#ozone
   */
  ozone?: TemplateValue;

  /**
   * The unit of measurement for precipitation.
   * https://www.home-assistant.io/integrations/template#precipitation_unit
   */
  precipitation_unit?: string;

  /**
   * Defines a template for the current air pressure.
   * https://www.home-assistant.io/integrations/template#pressure
   */
  pressure?: TemplateValue;

  /**
   * Unit for pressure output.
   * https://www.home-assistant.io/integrations/template#pressure_unit
   */
  pressure_unit?: PressureUnit;

  /**
   * Defines a template for the current temperature.
   * https://www.home-assistant.io/integrations/template#temperature
   */
  temperature?: TemplateValue;

  /**
   * Unit for temperature output.
   * https://www.home-assistant.io/integrations/template#temperature_unit
   */
  temperature_unit?: TemperatureUnit;

  /**
   * Defines a template for the UV index.
   * https://www.home-assistant.io/integrations/template#uv_index
   */
  uv_index?: TemplateValue;

  /**
   * Defines a template for the current visibility.
   * https://www.home-assistant.io/integrations/template#visibility
   */
  visibility?: TemplateValue;

  /**
   * Unit for visibility output.
   * https://www.home-assistant.io/integrations/template#visibility_unit
   */
  visibility_unit?: VisibilityUnit;

  /**
   * Defines a template for the current wind bearing.
   * https://www.home-assistant.io/integrations/template#wind_bearing
   */
  wind_bearing?: TemplateValue;

  /**
   * Defines a template for the current wind gust speed.
   * https://www.home-assistant.io/integrations/template#wind_gust_speed
   */
  wind_gust_speed?: TemplateValue;

  /**
   * Defines a template for the current wind speed.
   * https://www.home-assistant.io/integrations/template#wind_speed
   */
  wind_speed?: TemplateValue;

  /**
   * Unit for wind speed output.
   * https://www.home-assistant.io/integrations/template#wind_speed_unit
   */
  wind_speed_unit?: WindSpeedUnit;
}

interface ClimateItem extends BaseItem {
  /**
   * Defines a template to get the current humidity.
   * https://www.home-assistant.io/integrations/template#current_humidity
   */
  current_humidity?: TemplateValue;

  /**
   * Defines a template to get the current temperature.
   * https://www.home-assistant.io/integrations/template#current_temperature
   */
  current_temperature?: TemplateValue;

  /**
   * Defines a template to get the fan mode.
   * https://www.home-assistant.io/integrations/template#fan_mode
   */
  fan_mode?: TemplateValue;

  /**
   * Defines a template to get the list of fan modes.
   * https://www.home-assistant.io/integrations/template#fan_modes
   */
  fan_modes?: TemplateValue;

  /**
   * Defines a template to get what the device is doing now, such as heating or idle.
   * https://www.home-assistant.io/integrations/template#hvac_action
   */
  hvac_action?: TemplateValue;

  /**
   * Defines a template to get the HVAC mode.
   * https://www.home-assistant.io/integrations/template#hvac_mode
   */
  hvac_mode?: TemplateValue;

  /**
   * Defines a template to get the list of HVAC modes.
   * https://www.home-assistant.io/integrations/template#hvac_modes
   */
  hvac_modes: TemplateValue;

  /**
   * The maximum humidity that can be set.
   * https://www.home-assistant.io/integrations/template#max_humidity
   */
  max_humidity?: number | string;

  /**
   * The maximum temperature that can be set.
   * https://www.home-assistant.io/integrations/template#max_temperature
   */
  max_temperature?: number | string;

  /**
   * The minimum humidity that can be set.
   * https://www.home-assistant.io/integrations/template#min_humidity
   */
  min_humidity?: number | string;

  /**
   * The minimum temperature that can be set.
   * https://www.home-assistant.io/integrations/template#min_temperature
   */
  min_temperature?: number | string;

  /**
   * The precision of the temperatures.
   * https://www.home-assistant.io/integrations/template#precision
   */
  precision?: 0.1 | 0.5 | 1;

  /**
   * Defines a template to get the preset mode.
   * https://www.home-assistant.io/integrations/template#preset_mode
   */
  preset_mode?: TemplateValue;

  /**
   * Defines a template to get the list of preset modes.
   * https://www.home-assistant.io/integrations/template#preset_modes
   */
  preset_modes?: TemplateValue;

  /**
   * Defines a template to get the swing mode.
   * https://www.home-assistant.io/integrations/template#swing_mode
   */
  swing_mode?: TemplateValue;

  /**
   * Defines a template to get the list of swing modes.
   * https://www.home-assistant.io/integrations/template#swing_modes
   */
  swing_modes?: TemplateValue;

  /**
   * Defines a template to get the horizontal swing mode.
   * https://www.home-assistant.io/integrations/template#swing_horizontal_mode
   */
  swing_horizontal_mode?: TemplateValue;

  /**
   * Defines a template to get the list of horizontal swing modes.
   * https://www.home-assistant.io/integrations/template#swing_horizontal_modes
   */
  swing_horizontal_modes?: TemplateValue;

  /**
   * Defines a template to get the target humidity.
   * https://www.home-assistant.io/integrations/template#target_humidity
   */
  target_humidity?: TemplateValue;

  /**
   * The step the target humidity changes by.
   * https://www.home-assistant.io/integrations/template#target_humidity_step
   */
  target_humidity_step?: number | string;

  /**
   * Defines a template to get the target temperature.
   * https://www.home-assistant.io/integrations/template#target_temperature
   */
  target_temperature?: TemplateValue;

  /**
   * Defines a template to get the upper target temperature.
   * https://www.home-assistant.io/integrations/template#target_temperature_high
   */
  target_temperature_high?: TemplateValue;

  /**
   * Defines a template to get the lower target temperature.
   * https://www.home-assistant.io/integrations/template#target_temperature_low
   */
  target_temperature_low?: TemplateValue;

  /**
   * The step the target temperature changes by.
   * https://www.home-assistant.io/integrations/template#target_temperature_step
   */
  target_temperature_step?: number | string;

  /**
   * The unit the temperatures are in.
   * https://www.home-assistant.io/integrations/template#temperature_unit
   */
  temperature_unit?: TemperatureUnit;

  /**
   * Defines if the entity works in optimistic mode: its state changes when a command is given, without waiting for the state template.
   * https://www.home-assistant.io/integrations/template#optimistic
   */
  optimistic?: BooleanValue;

  /**
   * Defines actions to run when the fan mode is set.
   * https://www.home-assistant.io/integrations/template#set_fan_mode
   */
  set_fan_mode?: Action | Action[];

  /**
   * Defines actions to run when the target humidity is set.
   * https://www.home-assistant.io/integrations/template#set_humidity
   */
  set_humidity?: Action | Action[];

  /**
   * Defines actions to run when the HVAC mode is set.
   * https://www.home-assistant.io/integrations/template#set_hvac_mode
   */
  set_hvac_mode: Action | Action[];

  /**
   * Defines actions to run when the preset mode is set.
   * https://www.home-assistant.io/integrations/template#set_preset_mode
   */
  set_preset_mode?: Action | Action[];

  /**
   * Defines actions to run when the swing mode is set.
   * https://www.home-assistant.io/integrations/template#set_swing_mode
   */
  set_swing_mode?: Action | Action[];

  /**
   * Defines actions to run when the horizontal swing mode is set.
   * https://www.home-assistant.io/integrations/template#set_swing_horizontal_mode
   */
  set_swing_horizontal_mode?: Action | Action[];

  /**
   * Defines actions to run when the target temperature is set.
   * https://www.home-assistant.io/integrations/template#set_temperature
   */
  set_temperature?: Action | Action[];
}

interface DeviceTrackerItem extends BaseItem {
  /**
   * Defines a template to get the zones the device is in.
   * https://www.home-assistant.io/integrations/template#in_zones
   */
  in_zones?: TemplateValue;

  /**
   * Defines a template to get the latitude of the device.
   * https://www.home-assistant.io/integrations/template#latitude
   */
  latitude?: TemplateValue;

  /**
   * Defines a template to get the accuracy of the location in meters.
   * https://www.home-assistant.io/integrations/template#location_accuracy
   */
  location_accuracy?: TemplateValue;

  /**
   * Defines a template to get the longitude of the device.
   * https://www.home-assistant.io/integrations/template#longitude
   */
  longitude?: TemplateValue;
}

interface MediaPlayerItem extends BaseItem {
  /**
   * Sets the class of the media player, changing the icon that is displayed on the UI.
   * https://www.home-assistant.io/integrations/template#device_class
   */
  device_class?: DeviceClassesMediaPlayer;

  /**
   * Defines a template to get the media player's app id.
   * https://www.home-assistant.io/integrations/template#app_id
   */
  app_id?: TemplateValue;

  /**
   * Defines a template to get the media player's app name.
   * https://www.home-assistant.io/integrations/template#app_name
   */
  app_name?: TemplateValue;

  /**
   * Defines a template to get the media player's is volume muted.
   * https://www.home-assistant.io/integrations/template#is_volume_muted
   */
  is_volume_muted?: TemplateValue;

  /**
   * Defines a template to get the media player's media album artist.
   * https://www.home-assistant.io/integrations/template#media_album_artist
   */
  media_album_artist?: TemplateValue;

  /**
   * Defines a template to get the media player's media album name.
   * https://www.home-assistant.io/integrations/template#media_album_name
   */
  media_album_name?: TemplateValue;

  /**
   * Defines a template to get the media player's media artist.
   * https://www.home-assistant.io/integrations/template#media_artist
   */
  media_artist?: TemplateValue;

  /**
   * Defines a template to get the media player's media channel.
   * https://www.home-assistant.io/integrations/template#media_channel
   */
  media_channel?: TemplateValue;

  /**
   * Defines a template to get the media player's media content id.
   * https://www.home-assistant.io/integrations/template#media_content_id
   */
  media_content_id?: TemplateValue;

  /**
   * Defines a template to get the media player's media content type.
   * https://www.home-assistant.io/integrations/template#media_content_type
   */
  media_content_type?: TemplateValue;

  /**
   * Defines a template to get the media player's media duration.
   * https://www.home-assistant.io/integrations/template#media_duration
   */
  media_duration?: TemplateValue;

  /**
   * Defines a template to get the media player's media episode.
   * https://www.home-assistant.io/integrations/template#media_episode
   */
  media_episode?: TemplateValue;

  /**
   * Defines a template to get the media player's media image url.
   * https://www.home-assistant.io/integrations/template#media_image_url
   */
  media_image_url?: TemplateValue;

  /**
   * Defines a template to get the media player's media playlist.
   * https://www.home-assistant.io/integrations/template#media_playlist
   */
  media_playlist?: TemplateValue;

  /**
   * Defines a template to get the media player's media position.
   * https://www.home-assistant.io/integrations/template#media_position
   */
  media_position?: TemplateValue;

  /**
   * Defines a template to get the media player's media season.
   * https://www.home-assistant.io/integrations/template#media_season
   */
  media_season?: TemplateValue;

  /**
   * Defines a template to get the media player's media series title.
   * https://www.home-assistant.io/integrations/template#media_series_title
   */
  media_series_title?: TemplateValue;

  /**
   * Defines a template to get the media player's media title.
   * https://www.home-assistant.io/integrations/template#media_title
   */
  media_title?: TemplateValue;

  /**
   * Defines a template to get the media player's media track.
   * https://www.home-assistant.io/integrations/template#media_track
   */
  media_track?: TemplateValue;

  /**
   * Defines a template to get the media player's repeat.
   * https://www.home-assistant.io/integrations/template#repeat
   */
  repeat?: TemplateValue;

  /**
   * Defines a template to get the media player's shuffle.
   * https://www.home-assistant.io/integrations/template#shuffle
   */
  shuffle?: TemplateValue;

  /**
   * Defines a template to get the media player's sound mode.
   * https://www.home-assistant.io/integrations/template#sound_mode
   */
  sound_mode?: TemplateValue;

  /**
   * Defines a template to get the media player's sound mode list.
   * https://www.home-assistant.io/integrations/template#sound_mode_list
   */
  sound_mode_list?: TemplateValue;

  /**
   * Defines a template to get the media player's source.
   * https://www.home-assistant.io/integrations/template#source
   */
  source?: TemplateValue;

  /**
   * Defines a template to get the media player's source list.
   * https://www.home-assistant.io/integrations/template#source_list
   */
  source_list?: TemplateValue;

  /**
   * Defines a template to get the media player's state.
   * https://www.home-assistant.io/integrations/template#state
   */
  state?: TemplateValue;

  /**
   * Defines a template to get the media player's volume level.
   * https://www.home-assistant.io/integrations/template#volume_level
   */
  volume_level?: TemplateValue;

  /**
   * Defines actions to run when the media player is given the clear_playlist command.
   * https://www.home-assistant.io/integrations/template#clear_playlist
   */
  clear_playlist?: Action | Action[];

  /**
   * Defines actions to run when the media player is given the media_next_track command.
   * https://www.home-assistant.io/integrations/template#media_next_track
   */
  media_next_track?: Action | Action[];

  /**
   * Defines actions to run when the media player is given the media_pause command.
   * https://www.home-assistant.io/integrations/template#media_pause
   */
  media_pause?: Action | Action[];

  /**
   * Defines actions to run when the media player is given the media_play command.
   * https://www.home-assistant.io/integrations/template#media_play
   */
  media_play?: Action | Action[];

  /**
   * Defines actions to run when the media player is given the media_previous_track command.
   * https://www.home-assistant.io/integrations/template#media_previous_track
   */
  media_previous_track?: Action | Action[];

  /**
   * Defines actions to run when the media player is given the media_seek command.
   * https://www.home-assistant.io/integrations/template#media_seek
   */
  media_seek?: Action | Action[];

  /**
   * Defines actions to run when the media player is given the media_stop command.
   * https://www.home-assistant.io/integrations/template#media_stop
   */
  media_stop?: Action | Action[];

  /**
   * Defines actions to run when the media player is given the play_media command.
   * https://www.home-assistant.io/integrations/template#play_media
   */
  play_media?: Action | Action[];

  /**
   * Defines actions to run when the media player is given the repeat_set command.
   * https://www.home-assistant.io/integrations/template#repeat_set
   */
  repeat_set?: Action | Action[];

  /**
   * Defines actions to run when the media player is given the select_sound_mode command.
   * https://www.home-assistant.io/integrations/template#select_sound_mode
   */
  select_sound_mode?: Action | Action[];

  /**
   * Defines actions to run when the media player is given the select_source command.
   * https://www.home-assistant.io/integrations/template#select_source
   */
  select_source?: Action | Action[];

  /**
   * Defines actions to run when the media player is given the shuffle_set command.
   * https://www.home-assistant.io/integrations/template#shuffle_set
   */
  shuffle_set?: Action | Action[];

  /**
   * Defines actions to run when the media player is given the turn_off command.
   * https://www.home-assistant.io/integrations/template#turn_off
   */
  turn_off?: Action | Action[];

  /**
   * Defines actions to run when the media player is given the turn_on command.
   * https://www.home-assistant.io/integrations/template#turn_on
   */
  turn_on?: Action | Action[];

  /**
   * Defines actions to run when the media player is given the volume_down command.
   * https://www.home-assistant.io/integrations/template#volume_down
   */
  volume_down?: Action | Action[];

  /**
   * Defines actions to run when the media player is given the volume_mute command.
   * https://www.home-assistant.io/integrations/template#volume_mute
   */
  volume_mute?: Action | Action[];

  /**
   * Defines actions to run when the media player is given the volume_set command.
   * https://www.home-assistant.io/integrations/template#volume_set
   */
  volume_set?: Action | Action[];

  /**
   * Defines actions to run when the media player is given the volume_up command.
   * https://www.home-assistant.io/integrations/template#volume_up
   */
  volume_up?: Action | Action[];

  /**
   * Defines if the entity works in optimistic mode: its state changes when a command is given, without waiting for the state template.
   * https://www.home-assistant.io/integrations/template#optimistic
   */
  optimistic?: BooleanValue;
}

interface WaterHeaterItem extends BaseItem {
  /**
   * Defines a template to get whether away mode is on.
   * https://www.home-assistant.io/integrations/template#away_mode
   */
  away_mode?: TemplateValue;

  /**
   * Defines a template to get the current temperature.
   * https://www.home-assistant.io/integrations/template#current_temperature
   */
  current_temperature?: TemplateValue;

  /**
   * The maximum temperature that can be set.
   * https://www.home-assistant.io/integrations/template#max_temperature
   */
  max_temperature?: number | string;

  /**
   * The minimum temperature that can be set.
   * https://www.home-assistant.io/integrations/template#min_temperature
   */
  min_temperature?: number | string;

  /**
   * Defines a template to get the list of operation modes.
   * https://www.home-assistant.io/integrations/template#operation_list
   */
  operation_list: TemplateValue;

  /**
   * Defines a template to get the operation mode.
   * https://www.home-assistant.io/integrations/template#operation_mode
   */
  operation_mode?: TemplateValue;

  /**
   * Defines a template to get the target temperature.
   * https://www.home-assistant.io/integrations/template#target_temperature
   */
  target_temperature?: TemplateValue;

  /**
   * The step the target temperature changes by.
   * https://www.home-assistant.io/integrations/template#target_temperature_step
   */
  target_temperature_step?: number | string;

  /**
   * The unit the temperatures are in.
   * https://www.home-assistant.io/integrations/template#temperature_unit
   */
  temperature_unit?: TemperatureUnit;

  /**
   * Defines if the entity works in optimistic mode: its state changes when a command is given, without waiting for the state template.
   * https://www.home-assistant.io/integrations/template#optimistic
   */
  optimistic?: BooleanValue;

  /**
   * Defines actions to run when the operation mode is set.
   * https://www.home-assistant.io/integrations/template#set_operation_mode
   */
  set_operation_mode: Action | Action[];

  /**
   * Defines actions to run when the target temperature is set.
   * https://www.home-assistant.io/integrations/template#set_temperature
   */
  set_temperature?: Action | Action[];

  /**
   * Defines actions to run when the water heater is turned off.
   * https://www.home-assistant.io/integrations/template#turn_off
   */
  turn_off?: Action | Action[];

  /**
   * Defines actions to run when the water heater is turned on.
   * https://www.home-assistant.io/integrations/template#turn_on
   */
  turn_on?: Action | Action[];

  /**
   * Defines actions to run when away mode is turned off.
   * https://www.home-assistant.io/integrations/template#turn_away_mode_off
   */
  turn_away_mode_off?: Action | Action[];

  /**
   * Defines actions to run when away mode is turned on.
   * https://www.home-assistant.io/integrations/template#turn_away_mode_on
   */
  turn_away_mode_on?: Action | Action[];
}

export interface AlarmControlPanelPlatformSchema extends PlatformSchema {
  /**
   * The template integrations creates alarm control panels that combine integrations or adds pre-processing logic to actions.
   * https://www.home-assistant.io/integrations/alarm_control_panel.template/
   */
  platform: "template";

  /**
   * List of panels.
   * https://www.home-assistant.io/integrations/alarm_control_panel.template/#panels
   */
  panels: {
    [key: string]: AlarmControlPanelPlatformItem | IncludeNamed;
  };
}

export interface BinarySensorPlatformSchema extends PlatformSchema {
  /**
   * The template platform supports binary sensors which get their values from other entities. The state of a Template Binary Sensor can only be on or off.
   * https://www.home-assistant.io/integrations/binary_sensor.template
   */
  platform: "template";

  /**
   * List of sensors.
   * https://www.home-assistant.io/integrations/binary_sensor.template#sensors
   */
  sensors: {
    [key: string]: BinarySensorPlatformItem | IncludeNamed;
  };
}

export interface CoverPlatformSchema extends PlatformSchema {
  /**
   * The template platform can create covers that combine integrations and provides the ability to run scripts or invoke services for each of the open, close, stop, position and tilt commands of a cover.
   * https://www.home-assistant.io/integrations/cover.template
   */
  platform: "template";

  /**
   * List of covers.
   * https://www.home-assistant.io/integrations/cover.template/#covers
   */
  covers: {
    [key: string]: CoverPlatformItem | IncludeNamed;
  };
}

export interface FanPlatformSchema extends PlatformSchema {
  /**
   * The template platform creates fans that combine integrations and provides the ability to run scripts or invoke services for each of the turn_on, turn_off, set_speed, set_oscillating, and set_direction commands of a fan.
   * https://www.home-assistant.io/integrations/fan.template
   */
  platform: "template";

  /**
   * List of fans.
   * https://www.home-assistant.io/integrations/fan.template/#fans
   */
  fans: {
    [key: string]: FanPlatformItem | IncludeNamed;
  };
}

export interface LightPlatformSchema extends PlatformSchema {
  /**
   * The template platform creates lights that combine integrations and provides the ability to run scripts or invoke services for each of the on, off, and brightness commands of a light.
   * https://www.home-assistant.io/integrations/light.template
   */
  platform: "template";

  /**
   * List of lights.
   * https://www.home-assistant.io/integrations/fan.template/#lights
   */
  lights: {
    [key: string]: LightPlatformItem | IncludeNamed;
  };
}

export interface LockPlatformSchema extends PlatformSchema {
  /**
   * The template platform creates locks that combines components.
   * https://www.home-assistant.io/integrations/lock.template
   */
  platform: "template";

  /**
   * Defines a template to get the available state of the component. If the template returns true, the device is available.
   * https://www.home-assistant.io/integrations/lock.template/#availability_template
   */
  availability_template?: Template;

  /**
   * Defines an action to lock the lock.
   * https://www.home-assistant.io/integrations/lock.template/#lock
   */
  lock: Action | Action[];

  /**
   * Name to use in the frontend.
   * https://www.home-assistant.io/integrations/lock.template/#name
   */
  name?: string;

  /**
   * Force lock state to use optimistic mode.
   * https://www.home-assistant.io/integrations/lock.template/#optimistic
   */
  optimistic?: boolean;

  /**
   * An ID that uniquely identifies this lock. Set this to an unique value to allow customization trough the UI.
   * https://www.home-assistant.io/integrations/lock.template/#unique_id
   */
  unique_id?: string;

  /**
   * Defines an action to unlock the lock.
   * https://www.home-assistant.io/integrations/lock.template/#unlock
   */
  unlock: Action | Action[];

  /**
   * Defines a template to set the state of the lock.
   * https://www.home-assistant.io/integrations/lock.template/#value_template
   */
  value_template: Template;
}

export interface SensorPlatformSchema extends PlatformSchema {
  /**
   * The template platform supports sensors which get their values from other entities.
   * https://www.home-assistant.io/integrations/template
   */
  platform: "template";

  /**
   * List of sensors.
   * https://www.home-assistant.io/integrations/template#sensors
   */
  sensors: {
    [key: string]: SensorPlatformItem | IncludeNamed;
  };
}

export interface SwitchPlatformSchema extends PlatformSchema {
  /**
   * The template platform creates switches that combines components.
   * https://www.home-assistant.io/integrations/switch.template
   */
  platform: "template";

  /**
   * List of switches.
   * https://www.home-assistant.io/integrations/switch.template#switches
   */
  switches: {
    [key: string]: SwitchPlatformItem | IncludeNamed;
  };
}

export interface VacuumPlatformSchema extends PlatformSchema {
  /**
   * The template platform creates vacuums that combine integrations and provides the ability to run scripts or invoke services for each of the start, pause, stop, return_to_base, clean_spot, locate and set_fan_speed commands of a vacuum.
   * https://www.home-assistant.io/integrations/vacuum.template
   */
  platform: "template";

  /**
   * List of vacuums.
   * https://www.home-assistant.io/integrations/vacuum.template#vacuums
   */
  vacuums: {
    [key: string]: VacuumPlatformItem | IncludeNamed;
  };
}

export interface WeatherPlatformSchema extends PlatformSchema {
  /**
   * The template integrations creates weather provider that combines integrations and an existing weather provider into a fused weather provider.
   * https://www.home-assistant.io/integrations/weather.template
   */
  platform: "template";

  /**
   * Defines a template for the current apparent temperature.
   * https://www.home-assistant.io/integrations/weather.template#apparent_temperature_template
   */
  apparent_temperature_template?: Template;

  /**
   * The attribution to be shown in the frontend.
   * https://www.home-assistant.io/integrations/weather.template#attribution_template
   */
  attribution_template?: Template;

  /**
   * Defines templates for the current cloud coverage.
   * https://www.home-assistant.io/integrations/weather.template#cloud_coverage_template
   */
  cloud_coverage_template?: Template;

  /**
   * Defines templates for the current weather condition.
   * https://www.home-assistant.io/integrations/weather.template#condition_template
   */
  condition_template: Template;

  /**
   * Defines templates for the current dew point.
   * https://www.home-assistant.io/integrations/weather.template#dew_point_template
   */
  dew_point_template?: Template;

  /**
   * Defines templates for the daily forcast data.
   * https://www.home-assistant.io/integrations/weather.template#forecast_template
   */
  forecast_daily_template?: Template;

  /**
   * Defines templates for the twice daily forcast data.
   * https://www.home-assistant.io/integrations/weather.template#forecast_template
   */
  forecast_twice_daily_template?: Template;

  /**
   * Defines templates for the hourly forcast data.
   * https://www.home-assistant.io/integrations/weather.template#forecast_template
   */
  forecast_hourly_template?: Template;

  /**
   * Defines templates for the current humidity.
   * https://www.home-assistant.io/integrations/weather.template#humidity_template
   */
  humidity_template: Template;

  /**
   * Name to use in the frontend.
   * https://www.home-assistant.io/integrations/weather.template#name
   */
  name: string;

  /**
   * The current ozone level.
   * https://www.home-assistant.io/integrations/weather.template#ozone_template
   */
  ozone_template?: Template;

  /**
   * The unit of measurement for the precipitation output.
   * https://www.home-assistant.io/integrations/weather.template#precipitation_unit
   */
  precipitation_unit?: string;

  /**
   * Defines templates for the current air pressure.
   * https://www.home-assistant.io/integrations/weather.template#pressure_template
   */
  pressure_template?: Template;

  /**
   * Unit for pressure_template output.
   * https://www.home-assistant.io/integrations/weather.template#pressure_unit
   */
  pressure_unit?: PressureUnit;

  /**
   * Defines templates for the current temperature.
   * https://www.home-assistant.io/integrations/weather.template#temperature_template
   */
  temperature_template: Template;

  /**
   * Unit for temperature_template output.
   * https://www.home-assistant.io/integrations/weather.template#temperature_unit
   */
  temperature_unit?: TemperatureUnit;

  /**
   * An ID that uniquely identifies this weather entity. Set this to a unique value to allow customization through the UI.
   * https://www.home-assistant.io/integrations/weather.template#unique_id
   */
  unique_id?: string;

  /**
   * The current visibility.
   * https://www.home-assistant.io/integrations/weather.template#visibility_template
   */
  visibility_template?: Template;

  /**
   * Unit for visibility_template output.
   * https://www.home-assistant.io/integrations/weather.template#visibility_unit
   */
  visibility_unit?: VisibilityUnit;

  /**
   * The current wind bearing.
   * https://www.home-assistant.io/integrations/weather.template#wind_bearing_template
   */
  wind_bearing_template?: Template;

  /**
   * Defines templates for the current wind gust speed.
   * https://www.home-assistant.io/integrations/weather.template#wind_gust_speed_template
   */
  wind_gust_speed_template?: Template;

  /**
   * Defines templates for the current wind speed.
   * https://www.home-assistant.io/integrations/weather.template#wind_speed_template
   */
  wind_speed_template?: Template;

  /**
   * Unit for wind_speed_template output.
   * https://www.home-assistant.io/integrations/weather.template#wind_speed_unit
   */
  wind_speed_unit?: WindSpeedUnit;
}

interface AlarmControlPanelPlatformItem {
  /**
   * Defines an action to run when the alarm is armed to away mode.
   * https://www.home-assistant.io/integrations/alarm_control_panel.template/#arm_away
   */
  arm_away?: Action | Action[] | IncludeList;

  /**
   * Defines an action to run when the alarm is armed to home mode.
   * https://www.home-assistant.io/integrations/alarm_control_panel.template/#arm_home
   */
  arm_home?: Action | Action[] | IncludeList;

  /**
   * Defines an action to run when the alarm is armed to night mode.
   * https://www.home-assistant.io/integrations/alarm_control_panel.template/#arm_night
   */
  arm_night?: Action | Action[] | IncludeList;

  /**
   * If true, the code is required to arm the alarm.
   * https://www.home-assistant.io/integrations/alarm_control_panel.template/#code_arm_required
   */
  code_arm_required?: boolean;

  /**
   * Format for the code used to arm/disarm the alarm.
   * https://www.home-assistant.io/integrations/alarm_control_panel.template/#code_format
   */
  code_format?: "no_code" | "number" | "text";

  /**
   * Defines an action to run when the alarm is disarmed.
   * https://www.home-assistant.io/integrations/alarm_control_panel.template/#disarm
   */
  disarm?: Action | Action[] | IncludeList;

  /**
   * Name to use in the frontend.
   * https://www.home-assistant.io/integrations/alarm_control_panel.template/#name
   */
  name?: string;

  /**
   * An ID that uniquely identifies this alarm control panel. Set this to an unique value to allow customization trough the UI.
   * https://www.home-assistant.io/integrations/alarm_control_panel.template/#unique_id
   */
  unique_id?: string;

  /**
   * Defines a template to set the state of the alarm panel. Only the states armed_away, armed_home, armed_night, disarmed, pending, triggered and unavailable are used.
   * https://www.home-assistant.io/integrations/alarm_control_panel.template/#value_template
   */
  value_template?: Template;
}

interface BinarySensorPlatformItem {
  /**
   * Defines templates for attributes of the sensor.
   * https://www.home-assistant.io/integrations/binary_sensor.template#attribute_templates
   */
  attribute_templates?: { [key: string]: Template };

  /**
   * Defines a template to get the available state of the sensor. Return true if the device is available, false otherwise.
   * https://www.home-assistant.io/integrations/binary_sensor.template#availability_template
   */
  availability_template?: Template;

  /**
   * The amount of time the template state must be not met before this sensor will switch to off.
   * https://www.home-assistant.io/integrations/binary_sensor.template#delay_off
   */
  delay_off?: TimePeriod;

  /**
   * The amount of time the template state must be met before this sensor will switch to on.
   * https://www.home-assistant.io/integrations/binary_sensor.template#delay_on
   */
  delay_on?: TimePeriod;

  /**
   * Sets the class of the device, changing the device state and icon that is displayed on the frontend.
   * https://www.home-assistant.io/integrations/binary_sensor.template#device_class
   */
  device_class?: DeviceClassesBinarySensor;

  /**
   * Defines a template for the entity picture of the sensor.
   * https://www.home-assistant.io/integrations/binary_sensor.template#entity_picture_template
   */
  entity_picture_template?: Template;

  /**
   * Name to use in the frontend.
   * https://www.home-assistant.io/integrations/binary_sensor.template#friendly_name
   */
  friendly_name?: string;

  /**
   * Defines a template for the icon of the sensor.
   * https://www.home-assistant.io/integrations/binary_sensor.template#icon_template
   */
  icon_template?: Template;

  /**
   * An ID that uniquely identifies this binary sensor. Set this to an unique value to allow customization through the UI.
   * https://www.home-assistant.io/integrations/binary_sensor.template#unique_id
   */
  unique_id?: string;

  /**
   * The sensor is on if the template evaluates as True and off otherwise.
   * https://www.home-assistant.io/integrations/binary_sensor.template#value_template
   */
  value_template: Template;
}

interface CoverPlatformItem {
  /**
   * Defines a template to get the available state of the component. If the template returns true, the device is available. If the template returns any other value, the device will be unavailable.
   * https://www.home-assistant.io/integrations/cover.template/#availability_template
   */
  availability_template?: Template;

  /**
   * Defines an action to close the cover.
   * https://www.home-assistant.io/integrations/cover.template/#close_cover
   */
  close_cover?: Action | Action[];

  /**
   * Sets the class of the device, changing the device state and icon that is displayed on the frontend.
   * https://www.home-assistant.io/integrations/cover.template/#device_class
   */
  device_class?: DeviceClassesCover;

  /**
   * Defines a template for the entity picture of the sensor.
   * https://www.home-assistant.io/integrations/cover.template/#entity_picture_template
   */
  entity_picture_template?: Template;

  /**
   * Name to use in the frontend.
   * https://www.home-assistant.io/integrations/cover.template/#friendly_name
   */
  friendly_name?: string;

  /**
   * Defines a template to specify which icon to use.
   * https://www.home-assistant.io/integrations/cover.template/#icon_template
   */
  icon_template?: Template;

  /**
   * Defines an action to open the cover. If open_cover is specified, close_cover must also be specified.
   * https://www.home-assistant.io/integrations/cover.template/#open_cover
   */
  open_cover?: Action | Action[];

  /**
   * Force cover position to use optimistic mode.
   * https://www.home-assistant.io/integrations/cover.template/#optimistic
   */
  optimistic?: boolean;

  /**
   * Defines a template to get the state of the cover. Legal values are numbers between 0 (closed) and 100 (open).
   * https://www.home-assistant.io/integrations/cover.template/#position_template
   */
  position_template?: Template;

  /**
   * Defines an action to set to a cover position (between 0 and 100).
   * https://www.home-assistant.io/integrations/cover.template/#set_cover_position
   */
  set_cover_position?: Action | Action[];

  /**
   * Defines an action to set the tilt of a cover (between 0 and 100).
   * https://www.home-assistant.io/integrations/cover.template/#set_cover_tilt_position
   */
  set_cover_tilt_position?: Action | Action[];

  /**
   * Defines an action to stop the cover.
   * https://www.home-assistant.io/integrations/cover.template/#stop_cover
   */
  stop_cover?: Action | Action[];

  /**
   * Force cover tilt position to use optimistic mode.
   * https://www.home-assistant.io/integrations/cover.template/#tilt_optimistic
   */
  tilt_optimistic?: boolean;

  /**
   * Defines a template to get the tilt state of the cover. Legal values are numbers between 0 (closed) and 100 (open).
   * https://www.home-assistant.io/integrations/cover.template/#tilt_template
   */
  tilt_template?: Template;

  /**
   * An ID that uniquely identifies this cover. Set this to an unique value to allow customization trough the UI.
   * https://www.home-assistant.io/integrations/cover.template/#unique_id
   */
  unique_id?: string;

  /**
   * Defines a template to get the state of the cover. Valid values are open/true or closed/false.
   * https://www.home-assistant.io/integrations/cover.template/#value_template
   */
  value_template?: Template;
}

interface FanPlatformItem {
  /**
   * Defines a template to get the available state of the component. If the template returns true, the device is available.
   * https://www.home-assistant.io/integrations/fan.template/#availability_template
   */
  availability_template?: Template;

  /**
   * Defines a template to get the direction of the fan. Valid value: ‘forward’/‘reverse’
   * https://www.home-assistant.io/integrations/fan.template/#direction_template
   */
  direction_template?: Template;

  /**
   * Name to use in the frontend.
   * https://www.home-assistant.io/integrations/fan.template/#friendly_name
   */
  friendly_name?: string;

  /**
   * Defines a template to get the osc state of the fan. Valid value: true/false
   * https://www.home-assistant.io/integrations/fan.template/#oscillating_template
   */
  oscillating_template?: Template;

  /**
   * Defines a template to get the speed percentage of the fan.
   * https://www.home-assistant.io/integrations/fan.template/#percentage_template
   */
  percentage_template?: Template;

  /**
   * Defines a template to get the preset mode of the fan.
   * https://www.home-assistant.io/integrations/fan.template/#preset_mode_template
   */
  preset_mode_template?: Template;

  /**
   * List of preset modes the fan is capable of. This is an arbitrary list of strings and must not contain any speeds.
   * https://www.home-assistant.io/integrations/fan.template/#preset_modes
   */
  preset_modes?: string[];

  /**
   * Defines an action to run when the fan is given a direction command.
   * https://www.home-assistant.io/integrations/fan.template/#set_direction
   */
  set_direction?: Action | Action[];

  /**
   * Defines an action to run when the fan is given an osc state command.
   * https://www.home-assistant.io/integrations/fan.template/#set_oscillating
   */
  set_oscillating?: Action | Action[];

  /**
   * Defines an action to run when the fan is given a speed percentage command.
   * https://www.home-assistant.io/integrations/fan.template/#set_percentage
   */
  set_percentage?: Action | Action[];

  /**
   * Defines an action to run when the fan is given a preset command.
   * https://www.home-assistant.io/integrations/fan.template/#set_preset_mode
   */
  set_preset_mode?: Action | Action[];

  /**
   * The number of speeds the fan supports. Used to calculate the percentage step for the fan.increase_speed and fan.decrease_speed services.
   * https://www.home-assistant.io/integrations/fan.template/#speed_count
   */
  speed_count?: PositiveInteger;

  /**
   * Defines an action to run when the fan is turned off.
   * https://www.home-assistant.io/integrations/fan.template/#turn_off
   */
  turn_off: Action | Action[];

  /**
   * Defines an action to run when the fan is turned on.
   * https://www.home-assistant.io/integrations/fan.template/#turn_on
   */
  turn_on: Action | Action[];

  /**
   * An ID that uniquely identifies this fan. Set this to an unique value to allow customization trough the UI.
   * https://www.home-assistant.io/integrations/fan.template/#unique_id
   */
  unique_id?: string;

  /**
   * Defines a template to get the state of the fan. Valid value: ‘on’/‘off’
   * https://www.home-assistant.io/integrations/fan.template/#value_template
   */
  value_template: Template;
}

interface LightPlatformItem {
  /**
   * Defines a template to get the available state of the component. If the template returns true, the device is available.
   * https://www.home-assistant.io/integrations/light.template#availability_template
   */
  availability_template?: Template;

  /**
   * Defines a template to get the list of supported effects. Must render a list.
   * https://www.home-assistant.io/integrations/light.template#effect_list_template
   */
  effect_list_template?: Template;

  /**
   * Defines a template to get the currently selected effect.
   * https://www.home-assistant.io/integrations/light.template#effect_template
   */
  effect_template?: Template;

  /**
   * Defines a template for the entity picture of the light.
   * https://www.home-assistant.io/integrations/light.template#entity_picture_template
   */
  entity_picture_template?: Template;

  /**
   * Name to use in the frontend.
   * https://www.home-assistant.io/integrations/light.template#friendly_name
   */
  friendly_name?: string;

  /**
   * Defines a template to get the HS color of the light. Must render a tuple (hue, saturation).
   * https://www.home-assistant.io/integrations/light.template#hs_template
   */
  hs_template?: Template;

  /**
   * Defines a template for an icon or picture, e.g., showing a different icon for different states.
   * https://www.home-assistant.io/integrations/light.template#icon_template
   */
  icon_template?: Template;

  /**
   * Defines a template to get the brightness of the light.
   * https://www.home-assistant.io/integrations/light.template#level_template
   */
  level_template?: Template;

  /**
   * Defines a template to get the max mireds value of the light.
   * https://www.home-assistant.io/integrations/light.template#max_mireds_template
   */
  max_mireds_template?: Template;

  /**
   * Defines a template to get the min mireds value of the light.
   * https://www.home-assistant.io/integrations/light.template#min_mireds_template
   */
  min_mireds_template?: Template;

  /**
   * Defines a template to get the RGB color of the light. Must render a tuple or a list (red, green, blue).
   * https://www.home-assistant.io/integrations/light.template#rgb_template
   */
  rgb_template?: Template;

  /**
   * Defines a template to get the RGBW color of the light. Must render a tuple or a list (red, green, blue, white).
   * https://www.home-assistant.io/integrations/light.template#rgbw_template
   */
  rgbw_template?: Template;

  /**
   * Defines a template to get the RGBWW color of the light. Must render a tuple or a list (red, green, blue, cold white, warm white).
   * https://www.home-assistant.io/integrations/light.template#rgbww_template
   */
  rgbww_template?: Template;

  /**
   * Defines an action to run when the light is given a effect command.
   * https://www.home-assistant.io/integrations/light.template#set_effect
   */
  set_effect?: Action | Action[];

  /**
   * Defines an action to run when the light is given a hs color command. Available variables: `hs` as a tuple, `h` and `s`.
   * https://www.home-assistant.io/integrations/light.template#set_hs
   */
  set_hs?: Action | Action[];

  /**
   * Defines an action to run when the light is given a brightness command.
   * https://www.home-assistant.io/integrations/light.template#set_level
   */
  set_level?: Action | Action[];

  /**
   * Defines an action to run when the light is given an RGB color command. Available variables: `rgb` as a tuple, `r`, `g` and `b`.
   * https://www.home-assistant.io/integrations/light.template#set_rgb
   */
  set_rgb?: Action | Action[];

  /**
   * Defines an action to run when the light is given an RGBW color command. Available variables: `rgbw` as a tuple, `rgb` as a tuple, `r`, `g`, `b` and `w`.
   * https://www.home-assistant.io/integrations/light.template#set_rgbw
   */
  set_rgbw?: Action | Action[];

  /**
   * Defines an action to run when the light is given an RGBWW color command. Available variables: `rgbww` as a tuple, `rgb` as a tuple, `r`, `g`, `b`, `cw` and `ww`.
   * https://www.home-assistant.io/integrations/light.template#set_rgbww
   */
  set_rgbww?: Action | Action[];

  /**
   * Defines an action to run when the light is given a color temperature command.
   * https://www.home-assistant.io/integrations/light.template#set_temperature
   */
  set_temperature?: Action | Action[];

  /**
   * Defines a template to get if light supports transition.
   * https://www.home-assistant.io/integrations/light.template#supports_transition_template
   */
  supports_transition_template?: Template;

  /**
   * Defines a template to get the color temperature of the light.
   * https://www.home-assistant.io/integrations/light.template#temperature_template
   */
  temperature_template?: Template;

  /**
   * Defines an action to run when the light is turned off.
   * https://www.home-assistant.io/integrations/light.template#turn_off
   */
  turn_off: Action | Action[];

  /**
   * Defines an action to run when the light is turned on.
   * https://www.home-assistant.io/integrations/light.template#turn_on
   */
  turn_on: Action | Action[];

  /**
   * An ID that uniquely identifies this light. Set this to an unique value to allow customisation trough the UI.
   * https://www.home-assistant.io/integrations/light.template#unique_id
   */
  unique_id?: string;

  /**
   * Defines a template to get the state of the light.
   * https://www.home-assistant.io/integrations/light.template#value_template
   */
  value_template?: Template;
}

interface SensorPlatformItem {
  /**
   * Defines templates for attributes of the sensor.
   * https://www.home-assistant.io/integrations/template#attribute_templates
   */
  attribute_templates?: { [key: string]: Template };

  /**
   * Defines a template to get the available state of the sensor. Return true if the device is available, false otherwise.
   * https://www.home-assistant.io/integrations/template#availability_template
   */
  availability_template?: Template;

  /**
   * Sets the class of the device, changing the device state and icon that is displayed on the frontend.
   * https://www.home-assistant.io/integrations/template#device_class
   */
  device_class?: DeviceClassesSensor;

  /**
   * Defines a template for the entity picture of the sensor.
   * https://www.home-assistant.io/integrations/binary_sensor.template#entity_picture_template
   */
  entity_picture_template?: Template;

  /**
   * Name to use in the frontend.
   * https://www.home-assistant.io/integrations/binary_sensor.template#friendly_name
   */
  friendly_name?: string;

  /**
   * Defines a template for the name to be used in the frontend (this overrides friendly_name).
   * https://www.home-assistant.io/integrations/binary_sensor.template#friendly_name
   */
  friendly_name_template?: Template;

  /**
   * Defines a template for the icon of the sensor.
   * https://www.home-assistant.io/integrations/binary_sensor.template#icon_template
   */
  icon_template?: Template;

  /**
   * The State Class of the sensor.
   * https://www.home-assistant.io/integrations/binary_sensor.template#state_class
   */
  state_class?: StateClassesSensor;

  /**
   * Defines the units of measurement of the sensor, if any. This will also influence the graphical presentation in the history visualization as a continuous value.
   * https://www.home-assistant.io/integrations/binary_sensor.template#unique_id
   */
  unit_of_measurement?: string;

  /**
   * An ID that uniquely identifies this binary sensor. Set this to an unique value to allow customization through the UI.
   * https://www.home-assistant.io/integrations/template#unique_id
   */
  unique_id?: string;

  /**
   * Defines a template to get the state of the sensor.
   * https://www.home-assistant.io/integrations/template#value_template
   */
  value_template: Template;
}

interface SwitchPlatformItem {
  /**
   * Defines a template to get the available state of the component. If the template returns true, the device is available.
   * https://www.home-assistant.io/integrations/switch.template#availability_template
   */
  availability_template?: Template;

  /**
   * Defines a template for the picture of the switch.
   * https://www.home-assistant.io/integrations/switch.template#entity_picture_template
   */
  entity_picture_template?: Template;

  /**
   * Name to use in the frontend.
   * https://www.home-assistant.io/integrations/switch.template#friendly_name
   */
  friendly_name?: string;

  /**
   * Defines a template for the icon of the switch.
   * https://www.home-assistant.io/integrations/switch.template#icon_template
   */
  icon_template?: Template;

  /**
   * Defines an action to run when the switch is turned off.
   * https://www.home-assistant.io/integrations/switch.template#turn_off
   */
  turn_off: Action | Action[];

  /**
   * Defines an action to run when the switch is turned on.
   * https://www.home-assistant.io/integrations/switch.template#turn_on
   */
  turn_on: Action | Action[];

  /**
   * An ID that uniquely identifies this switch. Set this to an unique value to allow customization trough the UI.
   * https://www.home-assistant.io/integrations/switch.template#unique_id
   */
  unique_id?: string;

  /**
   * Defines a template to set the state of the switch. If not defined, the switch will optimistically assume all commands are successful.
   * https://www.home-assistant.io/integrations/switch.template#value_template
   */
  value_template?: Template;
}

interface VacuumPlatformItem {
  /**
   * Defines templates for attributes of the sensor.
   * https://www.home-assistant.io/integrations/vacuum.template#attribute_templates
   */
  attribute_templates?: { [key: string]: Template };

  /**
   * Defines a template to get the available state of the component. If the template returns true, the device is available.
   * https://www.home-assistant.io/integrations/vacuum.template#availability_template
   */
  availability_template?: Template;

  /**
   * Defines a template to get the battery level of the vacuum. Legal values are numbers between 0 and 100.
   * https://www.home-assistant.io/integrations/vacuum.template#battery_level_template
   */
  battery_level_template?: Template;

  /**
   * Defines an action to run when the vacuum is given a clean spot command.
   * https://www.home-assistant.io/integrations/vacuum.template#clean_spot
   */
  clean_spot?: Action | Action[];

  /**
   * Defines a template to get the fan speed of the vacuum.
   * https://www.home-assistant.io/integrations/vacuum.template#fan_speed_template
   */
  fan_speed_template?: Template;

  /**
   * List of fan speeds supported by the vacuum.
   * https://www.home-assistant.io/integrations/vacuum.template#fan_speeds
   */
  fan_speeds?: string[];

  /**
   * Name to use in the frontend.
   * https://www.home-assistant.io/integrations/vacuum.template#friendly_name
   */
  friendly_name?: string;

  /**
   * Defines an action to run when the vacuum is given a locate command.
   * https://www.home-assistant.io/integrations/vacuum.template#locate
   */
  locate?: Action | Action[];

  /**
   * Defines an action to run when the vacuum is paused.
   * https://www.home-assistant.io/integrations/vacuum.template#pause
   */
  pause?: Action | Action[];

  /**
   * Defines an action to run when the vacuum is given a return to base command.
   * https://www.home-assistant.io/integrations/vacuum.template#return_to_base
   */
  return_to_base?: Action | Action[];

  /**
   * Defines an action to run when the vacuum is given a command to set the fan speed.
   * https://www.home-assistant.io/integrations/vacuum.template#set_fan_speed
   */
  set_fan_speed?: Action | Action[];

  /**
   * Defines an action to run when the vacuum is started.
   * https://www.home-assistant.io/integrations/vacuum.template#start
   */
  start: Action | Action[];

  /**
   * Defines an action to run when the vacuum is stopped.
   * https://www.home-assistant.io/integrations/vacuum.template#stop
   */
  stop?: Action | Action[];

  /**
   * An ID that uniquely identifies this vacuum. Set this to an unique value to allow customization trough the UI.
   * https://www.home-assistant.io/integrations/vacuum.template#unique_id
   */
  unique_id?: string;

  /**
   * Defines a template to get the state of the vacuum. Valid value: docked/cleaning/idle/paused/returning/error.
   * https://www.home-assistant.io/integrations/vacuum.template#value_template
   */
  value_template?: Template;
}