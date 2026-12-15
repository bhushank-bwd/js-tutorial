class Chai {
  flavour: string;
  price: number;
  constructor(flavour: string, price: number) {
    this.flavour = flavour;
    this.price = price;
  }
}
const masalaChai = new Chai("Adrak", 10);
masalaChai.flavour = "Ginger";

class Chai2 {
  public flavour: string;
  private price: number = 45;
  constructor(flavour: string) {
    this.flavour = flavour;
  }
  display() {
    console.log("Price", this.price);
  }
}
const masalaChai2 = new Chai2("Adrak");
// masalaChai2.price = 11 // error
// console.log(masalaChai2.price);// error
masalaChai2.display();

class Chai3 {
  public flavour: string;
  readonly price: number = 45;
  constructor(flavour: string, price: number) {
    this.flavour = flavour;
    this.price = price;
  }
  display() {
    console.log("Price", this.price);
  }
}
// const masalaChai3 = new Chai3("Adrak",49)
// masalaChai3.price = 11 // error
// console.log(masalaChai3.price);
// masalaChai3.display()

class Chai4 {
  private _sugar = 2;
  get sugar() {
    return this._sugar;
  }
  set sugar(sugarValue: number) {
    if (sugarValue > 5) throw new Error("Too Sweet");
    this._sugar = sugarValue;
  }
}
let c4 = new Chai4();
// Get sugar value
console.log(c4.sugar); // 2
c4.sugar = 5;
// Get sugar value
console.log(c4.sugar); // 2

interface chaiRating {
  [flavour: string]: number;
}
const rating: chaiRating = {
  masala: 3.5,
};

interface User {
  name: string;
}
interface User {
  age: number;
}
const u: User = {
  // both User merged toGether
  name: "John",
  age: 26,
};
