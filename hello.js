const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
  { name: "Fern", moisture: 30 }, // Exactly 30: it does not need water because the threshold is strictly below 30.
  { name: "Aloe Vera", moisture: 45 },
  { name: "Cactus", moisture: 28 }
];

// I fixed this. The AI used > 30, which picked the plants that were already wet.
// Dry plants have moisture BELOW 30, so I changed it to < 30.
function needsWater(list) {
  return list.filter((p) => p.moisture < 30);
}

console.log("Water these:", needsWater(readings).map((p) => p.name));
// Output: Water these: [ 'Monstera', 'Snake Plant', 'Cactus' ]