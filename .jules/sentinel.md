## 2026-05-23 - Insecure Randomness in Game Logic
**Vulnerability:** The application used `Math.random()` for shuffling decks, which generates predictable values, allowing a knowledgeable attacker to potentially infer the entire deck order and game state.
**Learning:** For deterministic testability, the codebase uses dependency injection for random functions (`randomFn`). The default value for this parameter must be a secure implementation (e.g. `crypto.getRandomValues()`) in critical game actions like shuffling.
**Prevention:** Avoid `Math.random()` for any game-critical logic involving randomness. Provide a default parameter using Cryptographically Secure Pseudo-Random Number Generators (CSPRNG) for production use while preserving dependency injection for testing environments.
