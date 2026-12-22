import { describe, it, expect } from "vitest";
import { isOperator, isRegistrationOpen } from "../access";

describe("isRegistrationOpen", () => {
  it("is closed in production and when NODE_ENV is missing", () => {
    expect(isRegistrationOpen({ NODE_ENV: "production" })).toBe(false);
    expect(isRegistrationOpen({})).toBe(false);
  });
  it("is open in development, and follows ALLOW_REGISTRATION when set", () => {
    expect(isRegistrationOpen({ NODE_ENV: "development" })).toBe(true);
    expect(isRegistrationOpen({ NODE_ENV: "production", ALLOW_REGISTRATION: "true" })).toBe(true);
    expect(isRegistrationOpen({ NODE_ENV: "development", ALLOW_REGISTRATION: "false" })).toBe(false);
  });
});

describe("isOperator", () => {
  it("matches listed usernames exactly", () => {
    const env = { OPERATOR_USERNAMES: "ana, ben" };
    expect(isOperator({ username: "ben" }, env)).toBe(true);
    expect(isOperator({ username: "Ben" }, env)).toBe(false);
    expect(isOperator({ username: "ana, ben" }, env)).toBe(false);
  });
  it("denies everyone when nothing is configured", () => {
    expect(isOperator({ username: "" }, {})).toBe(false);
    expect(isOperator({ username: "" }, { OPERATOR_USERNAMES: "," })).toBe(false);
    expect(isOperator(undefined, { OPERATOR_USERNAMES: "ana" })).toBe(false);
  });
});
