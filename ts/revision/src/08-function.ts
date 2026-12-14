function displayStudent(
  name: string,
  age: number,
  course: string = "Python",
): string {
  // default at end
  return `Happy ${age} Birthday  ${name} and course ${course}`;
}
function square(num: number): number {
  return num * num;
}
function log(stmt: string): void {
  console.log(stmt);
}
function order(orderItem: { type: string; count: number }): void {
  console.log(orderItem);
}
