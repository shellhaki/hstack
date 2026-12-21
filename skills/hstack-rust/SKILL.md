---
name: hstack-rust
description: "Rust ownership and async boundaries. Use for /hstack-rust or Rust, Cargo.toml, .rs, tokio, clippy."
metadata:
  version: "1.0.0"
---

# Rust ownership and async boundaries

Check workspace features, toolchain and minimum supported compiler. Sketch the owner and lifetime of borrowed data before adding clones or shared locks. Keep errors typed at library boundaries and add context where operations are chosen. Reserve panic for proven internal invariants.

Scope guards before await. Document cancellation safety for partial writes. For FFI specify allocation and release sides, validity, thread ownership and error mapping. Keep unsafe blocks narrow with explicit safety obligations.

Exercise dropped futures, malformed inputs and cleanup. Run workspace-appropriate cargo fmt --check, check, clippy and test with the supported feature sets. Check both default and relevant optional configurations.

## References

- <https://doc.rust-lang.org/book/ch04-00-understanding-ownership.html>
- <https://tokio.rs/tokio/tutorial/shared-state>
