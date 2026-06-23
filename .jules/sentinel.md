## 2026-06-23 - Weak RNG in Deck Shuffling
**Vulnerability:** Core deck shuffling logic used Math.random(), which is predictable and cryptographically insecure, making it vulnerable to sequence prediction attacks.
**Learning:** Even local-only deterministic browser games can suffer from predictable state if core logic relying on randomness does not use secure methods.
**Prevention:** Always use cryptographically secure PRNGs like crypto.getRandomValues() for critical logic requiring unpredictability, such as shuffling card decks.
