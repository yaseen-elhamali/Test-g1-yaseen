import { ERROR_MESSAGES } from "./error-msg.js";

export function sayHello(name: string) {
    if (typeof name !== "string") {
        throw new Error(ERROR_MESSAGES.stringErr);
    }

    return `Hello ${name.toUpperCase()}`;
}







// try {
//   console.log(sayHello(true));
// }

// console.log(
//   "this is a very important part of the code that needs to be executed ....."
// );