function wrapArr<T>(item: T): T[] {
  return [item];
}
console.log(wrapArr("masala"));
console.log(wrapArr(7));
function pair<A, B>(a: A, b: B): [A, B] {
  return [a, b];
}
console.log(pair("masala", 5));
console.log(pair(11, "masala"));
interface Box<T> {
  content: T;
}
const numberBox: Box<string> = {
  content: "Box String",
};
const numberBox2: Box<number> = {
  content: 7,
};

interface ApiPromise<T> {
  status: number;
  data: T;
}
const res: ApiPromise<{ flavour: string }> = {
  status: 200,
  data: {
    flavour: "masala",
  },
};
