import { CampusNotification } from "./api";

const score = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

export function getPriorityItems(
  notifications: CampusNotification[],
  count: number
) {
  return [...notifications]
    .sort((first, second) => {
      const typeScore = score[second.Type] - score[first.Type];

      if (typeScore !== 0) {
        return typeScore;
      }

      return (
        new Date(second.Timestamp).getTime() -
        new Date(first.Timestamp).getTime()
      );
    })
    .slice(0, count);
}