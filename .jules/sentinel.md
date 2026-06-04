## 2024-05-15 - Insecure Randomness in Game Logic
**Vulnerability:** The application used `Math.random()` to shuffle the card deck (`shuffleDeck` in `src/game/cards.js`), which is not cryptographically secure.
**Learning:** Game logic involving randomness (such as card shuffling) must use a cryptographically secure pseudo-random number generator (CSPRNG) like `crypto.getRandomValues()`. `Math.random()` can be predicted, leading to exploits where the sequence of drawn cards can be determined by an attacker.
**Prevention:** Always use `crypto.getRandomValues()` instead of `Math.random()` for any randomness affecting game mechanics, security, or unpredictable outcomes.
