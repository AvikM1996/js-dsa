const twoSum = (arr, target) => {
  const map = {}; // value → index mapping

  for (let i = 0; i < arr.length; i++) {
    const complement = target - arr[i];

    if (map[complement] !== undefined) {
      return [map[complement], i];
    }

    map[arr[i]] = i;
  }
};
twoSum([1,2,4,3],5)