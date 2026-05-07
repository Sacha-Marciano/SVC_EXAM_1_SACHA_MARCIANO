const suites = (arr, num) => {
  let suitesNumber = 0;

  for (i = 0; i < arr.length; i++) {
    if (typeof arr[i] !== "number") throw new Error("Not a number");

    let total = arr[i];

    for (j = i + 1; j < arr.length; j++) {
      total += arr[j];

      if (total === num) suitesNumber += 1;
    }
  }

  console.log(
    `${suitesNumber} suite${suitesNumber > 1 ? "s" : ""} are equal to ${num}`,
  );
  return suitesNumber;
};

// suites([1, 2, 3, 4, 5, 1], 6); // 2 suites are equal to 6
// suites([5, 1, 2, 4, 3], 7); // 2 suites are equal to 7
// suites([5, 1, 2, 4], 7); // 1 suite are equal to 7
// suites([5, 1, 2, "a", 3], 7); // Throws error
