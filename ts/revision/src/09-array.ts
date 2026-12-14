let arr1: string[] = ["A", "b", "C"];
let arr2: number[] = [1, 2, 4, 5];
let arr3: Array<number> = [1, 2, 4, 5];
type Student = {
  name: string;
  age: number;
};
let arr4: Array<Student> = [
  { name: "a", age: 1 },
  { name: "a", age: 1 },
];
let arr5: Student[] = [{ name: "a", age: 1 }];
let arr6: readonly string[] = ["A", "b", "C"];
// arr6.push("ss") // Property 'push' does not exist on type 'readonly string[]'
let arr7: number[][] = [[1], [2], [4], [5]];
let arr8: [string, number] = ["A", 1]; // check order while modification
let arr9: readonly [string, number] = ["A", 1]; // check order while modification
enum CupSize {
  SMALL,
  MEDIUM,
  LARGE = "LARGE",
}
const size = CupSize.MEDIUM;
const lSize = CupSize.LARGE;

enum Status {
  Pending = 0,
  Approved,
  Rejected,
}
const enum Sugar {
  Low = 1,
  MEDIUM = 2,
  LARGE = 3,
}
console.log(Status.Approved, size, lSize, CupSize.LARGE, Sugar.LARGE, 7);
