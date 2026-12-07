import { describe, expect, it } from "vitest";
import { sayHello } from "../src";
import { ERROR_MESSAGES } from "../src/error-msg";

describe("Hello to Bob", () => {
    it("returns 'Hello BOB' when sayHello is called with 'Bob'", () => {
        const result = sayHello("bob");
        expect(result).toBe("Hello BOB");
    });

    it.each([
        [12, "a number"],
        [true, "a number"],
        [null, "null was passed"],
        [{ name: "bob" }, "an object"],
        [["bob", "mary"], "an array"],
    ])("throws error when %s is passed", (input: unknown, description: string) => {
        expect(() => sayHello(input as string)).toThrow(ERROR_MESSAGES.stringErr);
    });
});

//     it("should return an error if called with a boolean value", () => {
//         expect(() => sayHello(true)).toThrow(ERROR_MESSAGES.stringErr);
//     });

// });