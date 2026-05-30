## 2024-05-15 - Insecure Randomness in Deck Shuffling
**Vulnerability:** The application used `Math.random()` to shuffle the deck, which is a predictable pseudo-random number generator and not suitable for cryptographic or security-sensitive operations, allowing a potential attacker to predict card draws.
**Learning:** Game logic that involves random chances (like card shuffling) requires cryptographically secure random number generators (CSPRNG) to prevent predictability and cheating.
**Prevention:** Use `crypto.getRandomValues()` instead of `Math.random()` for any randomness affecting game outcomes, and consider wrapping it in a helper function for usability.
