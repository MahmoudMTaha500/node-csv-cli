import { describe, expect, it } from "vitest";
import { parseCsv } from "../src/csv";

describe("parseCsv", () => {
  it("parses a simple sheet", () => {
    const rows = parseCsv("name,price\napple,1.5\nbanana,0.75");
    expect(rows).toEqual([
      { name: "apple", price: "1.5" },
      { name: "banana", price: "0.75" },
    ]);
  });

  it("handles quoted fields with commas", () => {
    const rows = parseCsv('name,note\nwidget,"big, red one"');
    expect(rows).toEqual([{ name: "widget", note: "big, red one" }]);
  });

  it("handles escaped quotes", () => {
    const rows = parseCsv('quote\n"she said ""hi"""');
    expect(rows).toEqual([{ quote: 'she said "hi"' }]);
  });

  it("returns an empty list for empty input", () => {
    expect(parseCsv("")).toEqual([]);
    expect(parseCsv("   \n  ")).toEqual([]);
  });

  it("fills missing trailing values with empty strings", () => {
    const rows = parseCsv("a,b,c\n1,2");
    expect(rows).toEqual([{ a: "1", b: "2", c: "" }]);
  });

  it("accepts CRLF line endings", () => {
    const rows = parseCsv("x,y\r\n1,2\r\n3,4");
    expect(rows).toHaveLength(2);
    expect(rows[1]).toEqual({ x: "3", y: "4" });
  });
});
