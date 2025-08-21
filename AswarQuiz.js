function findMissingRanges(frames) {
  const frameSet = new Set();
  let maxFrame = 0;

  for (let i = 0; i < frames.length; i++) {
    frameSet.add(frames[i]);
    if (frames[i] > maxFrame) {
      maxFrame = frames[i];
    }
  }

  const gaps = [];
  let missingCount = 0;
  let longestGap = [];
  let currentStart = null;


  for (let i = 1; i <= maxFrame; i++) {
    if (!frameSet.has(i)) {
      missingCount++;

      if (currentStart === null) {
        currentStart = i;
      }

  
      if (i === maxFrame) {
        gaps.push([currentStart, i]);
  
        if (!longestGap.length || (i - currentStart + 1) > (longestGap[1] - longestGap[0] + 1)) {
          longestGap = [currentStart, i];
        }
      }
    } else {
      if (currentStart !== null) {
        // End of a gap
        gaps.push([currentStart, i - 1]);
        if (!longestGap.length || (i - 1 - currentStart + 1) > (longestGap[1] - longestGap[0] + 1)) {
          longestGap = [currentStart, i - 1];
        }
        currentStart = null;
      }
    }
  }

  return {
    gaps: gaps,
    longest_gap: longestGap,
    missing_count: missingCount
  };
}
const frames = [1, 2, 3, 5, 6, 10, 11, 16];

console.log(findMissingRanges(frames));