---
name: hstack-network
description: "Network failure boundaries. Use /hstack-network for networking, TCP, DNS, socket, WebSocket, HTTP/2, proxy, protocol, streaming response."
metadata:
  version: "1.0.0"
---

# Network failure boundaries

Trace one authorized request from resolver through connection, protocol negotiation, proxy, application and body consumption. Separate connection, first-byte, idle and total deadlines. Keep verification enabled and avoid logging credentials. Determine whether the request might already have committed before a disconnect.

Streams need explicit framing, bounds, backpressure and a single cleanup owner. One read can hold a partial message or several. Use established protocol libraries. Bound queues and propagate downstream cancellation upstream.

Test with a local mock transport splitting a frame, delaying headers, closing mid-body and consuming slowly. Check error classification, resource release and the retry policy for ambiguous writes.

## Further reading

- <https://www.rfc-editor.org/rfc/rfc9112.html>
- <https://www.rfc-editor.org/rfc/rfc9110.html>
