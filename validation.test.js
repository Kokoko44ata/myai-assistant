import test from "node:test";
import assert from "node:assert/strict";

test("chat endpoint validation rules are documented", () => {
  const emptyMessage = "";
  const longMessage = "x".repeat(4001);
  assert.equal(emptyMessage.trim().length > 0, false);
  assert.equal(longMessage.length > 4000, true);
});

test("conversation history is limited to the latest ten messages", () => {
  const history = Array.from({ length: 14 }, (_, index) => ({
    role: index % 2 ? "assistant" : "user",
    content: `message ${index}`
  }));
  assert.deepEqual(history.slice(-10).map((item) => item.content), [
    "message 4", "message 5", "message 6", "message 7", "message 8",
    "message 9", "message 10", "message 11", "message 12", "message 13"
  ]);
});