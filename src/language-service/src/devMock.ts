/**
 * Whether to use the static mock Home Assistant registries instead of a live instance. Only for
 * development and CI, so it's an environment variable and not a setting. VS Code passes its
 * environment on to the extension and the language server.
 */
export function isDevMockEnabled(): boolean {
  const value = process.env.HASS_DEV_MOCK;
  return value === "1" || value === "true";
}
