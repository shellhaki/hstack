---
name: hstack-parsing
description: "Parsing and language implementation. Use /hstack-parsing for parser, compiler, lexer, tokenizer, grammar, AST, interpreter, parse, normalizer, slug."
metadata:
  version: "1.0.0"
---

# Parsing and language implementation

Write the accepted grammar from the contract, including units, case, whitespace, separators, signs, fractions and trailing tokens. Distinguish omitted, unusable and empty-after-normalization input. Keep a mapping to original offsets for diagnostics.

Tokenize before applying precedence where useful. Specify associativity, exact units, overflow policy and where rounding happens. Require full consumption unless parsing a prefix is explicitly part of the API. Every error recovery path must advance or terminate. Bound recursion and input sizes.

Test equivalent forms, combined operators, unsupported suffixes, missing operands, deep nesting and malformed boundaries. Compare tree structure and behavior with an independent example. For transformations verify normalization and length constraints together.

## Further reading

- <https://craftinginterpreters.com/parsing-expressions.html>
