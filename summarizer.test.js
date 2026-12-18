import { describe, it, expect, vi } from "vitest";
import { summarizeText } from "../src/summarizer.js";

describe("summarizeText", () => {
  it("rejects empty input", async () => {
    await expect(summarizeText("   ", { apiKey: "test" }))
      .rejects.toThrow("Please enter text to summarize.");
  });

  it("rejects a missing API key", async () => {
    await expect(summarizeText("Some text", { apiKey: "" }))
      .rejects.toThrow("API key missing");
  });

  it("returns the generated summary", async () => {
    const fetchImpl = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        candidates: [{ content: { parts: [{ text: "- Point one\n- Point two" }] } }]
      })
    });
    const result = await summarizeText("A long article", {
      apiKey: "test-key",
      fetchImpl
    });
    expect(result).toContain("Point one");
    expect(fetchImpl).toHaveBeenCalledOnce();
  });

  it("reports an AI service error", async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ ok: false, status: 401 });
    await expect(summarizeText("Some text", {
      apiKey: "bad-key",
      fetchImpl
    })).rejects.toThrow("AI service error (401)");
  });

  it("handles an empty AI response", async () => {
    const fetchImpl = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ candidates: [] })
    });
    await expect(summarizeText("Some text", {
      apiKey: "test-key",
      fetchImpl
    })).rejects.toThrow("empty response");
  });
});