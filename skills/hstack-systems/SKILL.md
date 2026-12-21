---
name: hstack-systems
description: "C and C++ resource safety. Use for /hstack-systems or C++, C language, .cpp, .hpp, .c, CMake, embedded systems, firmware, native memory."
metadata:
  version: "1.0.0"
---

# C and C++ resource safety

Identify target ABI, language standard, compiler flags and constrained hardware. Document ownership and bounds at each pointer boundary. Check multiplication and conversion before allocating, handle partial reads and define byte order and alignment explicitly.

Use scoped ownership and RAII in C++. In C unwind acquired resources once in reverse order. A view must not outlive its owner or survive reallocation. Separate thread synchronization from volatile device access. Keep blocking operations outside critical sections where possible.

Test zero and maximum sizes, allocation failure and early exits. Use supported warning levels, memory and undefined-behavior sanitizers on an isolated test build. Check target-specific behavior separately from host simulation.

## References

- <https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines>
- <https://clang.llvm.org/docs/AddressSanitizer.html>
