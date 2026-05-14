const RANK_VALUES = {
  2: 2,
  3: 3,
  4: 4,
  5: 5,
  6: 6,
  7: 7,
  8: 8,
  9: 9,
  10: 10,
  J: 11,
  Q: 12,
  K: 13,
  A: 14,
};

export const PAYOUTS = {
  royalFlush: 250,
  straightFlush: 50,
  fourOfAKind: 25,
  fullHouse: 9,
  flush: 6,
  straight: 4,
  threeOfAKind: 3,
  twoPair: 2,
  jacksOrBetter: 1,
  nothing: 0,
};

export const HAND_LABELS = {
  royalFlush: "Royal Flush",
  straightFlush: "Straight Flush",
  fourOfAKind: "Four of a Kind",
  fullHouse: "Full House",
  flush: "Flush",
  straight: "Straight",
  threeOfAKind: "Three of a Kind",
  twoPair: "Two Pair",
  jacksOrBetter: "Jacks or Better",
  nothing: "No Win",
};

export function evaluateHand(hand) {
  const rankValues = hand.map((card) => RANK_VALUES[card.rank]).sort((a, b) => a - b);
  const rankCounts = countBy(hand.map((card) => card.rank));
  const countValues = Object.values(rankCounts).sort((a, b) => b - a);
  const isFlush = hand.every((card) => card.suit === hand[0].suit);
  const isStraight = hasStraight(rankValues);
  const isRoyal = isFlush && sameValues(rankValues, [10, 11, 12, 13, 14]);

  let rank = "nothing";

  if (isRoyal) rank = "royalFlush";
  else if (isFlush && isStraight) rank = "straightFlush";
  else if (countValues[0] === 4) rank = "fourOfAKind";
  else if (countValues[0] === 3 && countValues[1] === 2) rank = "fullHouse";
  else if (isFlush) rank = "flush";
  else if (isStraight) rank = "straight";
  else if (countValues[0] === 3) rank = "threeOfAKind";
  else if (countValues[0] === 2 && countValues[1] === 2) rank = "twoPair";
  else if (hasJacksOrBetter(rankCounts)) rank = "jacksOrBetter";

  return {
    rank,
    label: HAND_LABELS[rank],
    payoutMultiplier: PAYOUTS[rank],
  };
}

function countBy(values) {
  return values.reduce((counts, value) => {
    counts[value] = (counts[value] ?? 0) + 1;
    return counts;
  }, {});
}

function sameValues(left, right) {
  return left.length === right.length && left.every((value, index) => value === right[index]);
}

function hasStraight(sortedRankValues) {
  if (sameValues(sortedRankValues, [2, 3, 4, 5, 14])) return true;

  return sortedRankValues.every((value, index, values) => {
    return index === 0 || value === values[index - 1] + 1;
  });
}

function hasJacksOrBetter(rankCounts) {
  return ["J", "Q", "K", "A"].some((rank) => rankCounts[rank] === 2);
}
