import request from "supertest";
import { describe, it, expect } from "vitest";

import app from "../src/app.js";

describe("POST /split", () => {
    it("returns 200 and splits the bill correctly", async () => {
        const response = await request(app)
            .post("/split")
            .send({ total: 100, people: 3, tipPercent: 15 });

        expect(response.status).toBe(200);
        expect(response.body).toEqual({ amounts: [38.34, 38.33, 38.33] });
    });

    it("returns 400 when people is not a whole number", async () => {
        const response = await request(app)
            .post("/split")
            .send({ total: 100, people: 2.5, tipPercent: 15 });

        expect(response.status).toBe(400);
        expect(response.body).toEqual({ error: "Number of people must be a positive integer." });
    });

    it.each([
        ["total is missing", { people: 3, tipPercent: 15 }, "Total must be a positive number."],
        ["total is a string", { total: "100", people: 3, tipPercent: 15 }, "Total must be a positive number."],
        ["total is 0", { total: 0, people: 3, tipPercent: 15 }, "Total must be a positive number."],
        ["people is 0", { total: 100, people: 0, tipPercent: 15 }, "Number of people must be a positive integer."],
        ["tipPercent is negative", { total: 100, people: 3, tipPercent: -5 }, "Tip percent must be a non-negative number."],
    ])("returns 400 when input is invalid: %s", async (_description, input, expectedError) => {
        const response = await request(app)
            .post("/split")
            .send(input);

        expect(response.status).toBe(400);
        expect(response.body.error).toEqual(expectedError)
    })
})
