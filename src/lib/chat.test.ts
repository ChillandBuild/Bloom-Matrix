import { chatRequestSchema, createRateLimiter, linkify, toChatReply } from "./chat";

describe("chatRequestSchema", () => {
  it("accepts a valid visitor and message", () => {
    const r = chatRequestSchema.safeParse({ visitorId: "bm-0123456789abcdef", message: "  Hi  " });
    expect(r.success && r.data.message).toBe("Hi");
  });

  it("rejects a bad visitor id, an empty or an over-long message", () => {
    expect(chatRequestSchema.safeParse({ visitorId: "anril-site-visitor:x", message: "hi" }).success).toBe(false);
    expect(chatRequestSchema.safeParse({ visitorId: "bm-0123456789abcdef", message: "   " }).success).toBe(false);
    expect(
      chatRequestSchema.safeParse({ visitorId: "bm-0123456789abcdef", message: "x".repeat(1001) }).success
    ).toBe(false);
  });
});

describe("toChatReply", () => {
  it("uses bubbles and the first two chips", () => {
    expect(toChatReply({ bubbles: ["One", "Two"], chips: ["a", "b", "c"], button: null, tag: "counted" })).toEqual({
      bubbles: ["One", "Two"],
      chips: ["a", "b"],
      contact: false,
    });
  });

  it("falls back to text split on blank lines", () => {
    expect(toChatReply({ text: "First\n\nSecond" }).bubbles).toEqual(["First", "Second"]);
  });

  it("flags a hand-off by button or tag", () => {
    expect(toChatReply({ text: "x", button: "contact" }).contact).toBe(true);
    expect(toChatReply({ text: "x", tag: "handoff" }).contact).toBe(true);
  });

  it("survives junk", () => {
    expect(toChatReply(null)).toEqual({ bubbles: [], chips: [], contact: false });
  });
});

describe("createRateLimiter", () => {
  it("blocks past the limit and frees up after the window", () => {
    const allow = createRateLimiter(2, 1000);
    expect(allow("ip", 0)).toBe(true);
    expect(allow("ip", 10)).toBe(true);
    expect(allow("ip", 20)).toBe(false);
    expect(allow("other", 20)).toBe(true);
    expect(allow("ip", 1001)).toBe(true);
  });
});

describe("linkify", () => {
  it("pulls out links without trailing punctuation", () => {
    expect(linkify("See https://www.bloommatrix.in/contact. Thanks")).toEqual([
      { type: "text", value: "See " },
      { type: "link", value: "https://www.bloommatrix.in/contact" },
      { type: "text", value: ". Thanks" },
    ]);
  });

  it("leaves plain text alone", () => {
    expect(linkify("No links here")).toEqual([{ type: "text", value: "No links here" }]);
  });
});
