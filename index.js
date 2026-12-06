/**
 * Host half of the reasoning-slider bundle.
 *
 * The feature is rendered entirely in the Web Client: the Client half
 * (`./client`) replaces the `conversation.input.model` seat. This Host half
 * exists so the bundle has an activatable Loader row and so Plugin Manager
 * can show the bundle's display metadata; it registers nothing.
 */
export function apply() {}
