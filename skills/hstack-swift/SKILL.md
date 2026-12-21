---
name: hstack-swift
description: "Swift isolation and app state. Use for /hstack-swift or Swift, SwiftUI, Xcode, .swift, actor isolation."
metadata:
  version: "1.0.0"
---

# Swift isolation and app state

Check language mode, deployment target and build scheme. Place UI-bound state on the appropriate actor. After suspension verify the request still owns the result. Actor isolation alone does not keep a multi-step decision atomic across await.

Prefer structured tasks, propagate cancellation, inspect escaping closures for ownership cycles and choose weak captures according to lifetime. Keep persistence and network work away from frame-critical paths.

Build the actual scheme, test view disappearance, repeated taps and an older request finishing last. Verify resources are released and check Dynamic Type and VoiceOver on changed screens.

## References

- <https://docs.swift.org/swift-book/LanguageGuide/Concurrency.html>
- <https://developer.apple.com/design/human-interface-guidelines/accessibility>
