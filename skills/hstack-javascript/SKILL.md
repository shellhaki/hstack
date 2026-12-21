---
name: hstack-javascript
description: "JavaScript runtime behavior. Use for /hstack-javascript or JavaScript, Node.js, .js, .mjs, .jsx, .cjs, promise, event loop."
metadata:
  version: "1.0.0"
---

# JavaScript runtime behavior

Identify browser, worker or Node target, module format, exports and supported runtime. Test the actual import path. Validate unknown input at runtime. Distinguish absent, null, zero and empty string before defaulting.

Draw promise dependencies. Parallelize independent bounded reads, sequence dependent writes, and decide whether partial success is meaningful. Promise.all rejection leaves sibling work running. Propagate AbortSignal where supported and clean up listeners, timers and streams. Respect backpressure.

Test rejected and out-of-order operations, abort after partial progress, non-ASCII input and JSON serialization boundaries. Run the consumer's build in addition to unit tests where module resolution differs.

## References

- <https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all>
- <https://nodejs.org/api/stream.html>
