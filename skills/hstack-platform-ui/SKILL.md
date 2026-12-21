---
name: hstack-platform-ui
description: "Adapt controls and navigation to the platform. Use /hstack-platform-ui for platform conventions, Material Design, Apple HIG, desktop app, macOS, adaptive navigation, tablet layout."
metadata:
  version: "1.0.0"
---

# Adapt controls and navigation to the platform

Identify the actual platform, input devices and available window space. Respect the host's existing system. On Apple platforms check standard toolbar roles, keyboard equivalents, safe areas and text enlargement. On Android check system back, adaptive navigation and restoration. For desktop check menu commands, visible shortcuts, resize bounds and focus across windows.

Preserve the same destination and selected item when changing navigation shape. A phone can push list → detail, while a wide view can show both. On shrink keep the current detail accessible and restore the list position on return.

Test touch, keyboard and pointer independently. Check split view, zoom, platform text settings, orientation and multi-window restoration. Document which interactions were simulated and which ran on a device.

## Further reading

- <https://developer.apple.com/design/human-interface-guidelines/layout>
- <https://developer.android.com/codelabs/adaptive-material-guidance>
