## 2024-05-18 - Insecure Random Number Generation in Card Shuffling
**Vulnerability:** The application was using the standard, insecure `Math.random()` to shuffle the deck.
**Learning:** `Math.random()` is not cryptographically secure and can lead to predictability in the deck's card order, allowing players to cheat or exploit the game. Game mechanics involving randomness in security-sensitive contexts (like a gambling game) must use a CSPRNG.
**Prevention:** Always use `crypto.getRandomValues()` to generate secure random numbers when predictability can be exploited.
