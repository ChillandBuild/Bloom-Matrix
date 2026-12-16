import { PASS_LIFETIME_SECONDS, VISITOR_ID_RE, makePass, newVisitorId, signVisitor } from "./anrilPass";

describe("anril chat pass", () => {
  it("matches Anril's own signing (keys.py sign_user over sha256(key))", () => {
    // Expected value computed with Anril's Python install snippet for the same inputs.
    expect(signVisitor("acs_live_test123", "visitor-abc", 1767225600)).toBe("60c8fe3af4e7f932145f9821cb6e60d1a43869f963955d2e8f9fcef0cf811603");
  });

  it("expires one hour after now", () => {
    const pass = makePass("acs_live_test123", "visitor-abc", 1_000_000);
    expect(pass.exp).toBe(1_000_000 + PASS_LIFETIME_SECONDS);
    expect(pass.signature).toBe(signVisitor("acs_live_test123", "visitor-abc", pass.exp));
  });

  it("hands out ids Anril accepts and the route recognises", () => {
    const id = newVisitorId();
    expect(id).toMatch(VISITOR_ID_RE);
    expect(id).toMatch(/^[A-Za-z0-9][A-Za-z0-9_.@:-]{0,127}$/);
    expect(VISITOR_ID_RE.test("visitor-../../x")).toBe(false);
  });
});
