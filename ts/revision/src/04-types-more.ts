let response: any = 45;

let numericLength: number = (response as string).length;

type Book = {
  name: string;
};
let bookString = '{"name":"who moved my cheese"}';
let bookObj = JSON.parse(bookString) as Book;
console.log(bookObj);
// const element = document.getElementById("username") as HTMLInputElement // type assertion
// console.log(element)

let value: any;
value = 1;
value = [1];
value = "1";
value.toUpperCase();
let newValue: unknown;
newValue = 1;
newValue = [1];
newValue = "1";
// newValue.toUpperCase(); // error due to unknown
if (typeof newValue == "string") {
  newValue.toUpperCase();
}
const data: unknown = "Sample Data";
const strData: string = data as string;

type Role = "Admin" | "User";

function getAccessByRole(role: Role): void {
  if (role == "Admin") {
    console.log("Redirect To Admin");
    return;
  }
  if (role == "User") {
    console.log("Redirect To User");
    return;
  }
  return role;
}
function getData(): never {
  throw new Error("Invalid Data");
}
