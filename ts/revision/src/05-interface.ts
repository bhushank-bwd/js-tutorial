// type Response = { ok: true } | { ok: false };
// class MyResponse implements Response{ // A class can only implement an object type or intersection of object types with statically known members
//     ok:boolean = true
// }
interface Response {
  ok: true | false;
}
class MyResponse implements Response {
  ok: boolean = true;
}
