import { Bench } from "tinybench";

const bench = new Bench({ time: 1000 }); // Run each for 1 second

// Add the tasks you want to test on your ARM64 CPU
bench
  .add("RegExp parsing", () => {
    /o/.test("Hello World!");
  })
  .add("Array sorting", () => {
    [5, 3, 4, 1, 2].sort();
  });

await bench.run();

console.table(bench.table());
