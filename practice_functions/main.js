//main.js
import {add,multiply} from "./calc.js";

let output =add(35,45);
let result =multiply(2,5);

console.log("Addition "+output);
console.log("Multiply "+result);
async function visual()
{
    let demo= await import ("./calc.js");
    demo.displaym();
}
visual();