![Uploading IMG_SEGMENT_20261206_192202.png…]()
# Reasoning effort slider

Replaces the reasoning-effort list inside the composer's model menu with a
draggable slider.

- Open the model button at the bottom right of the composer, choose
  **Reasoning effort**, then drag the handle.
- Every level below the top one fills with DeepSeek blue. The top level turns
  the whole track into a purple gradient.
- The handle is the character image supplied for this plugin; pressing the
  track enlarges it slightly as press feedback.

The Client half replaces the `conversation.input.model` seat. The model list
and the model search still work there. Because a single-slot replacement does
not own the shipped seat's child declarations, contributions other plugins
make to `conversation.input.model.label` and `conversation.input.model.options`
(for example the Agent Team switch) are not rendered while this plugin is
enabled. Turn the plugin off in **Settings → Plugins** to restore DSH's
built-in seat.

No Host service, network request, credential, or session data is added by
this bundle; it reads the model catalog and writes the reasoning-effort
selection through the same remote methods the shipped selector uses.
