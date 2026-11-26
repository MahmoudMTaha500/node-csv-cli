#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { parseCsv } from "./csv";

function main(argv: string[]): number {
  const file = argv[2];
  if (!file) {
    console.error("usage: csv-cli <file.csv>");
    return 2;
  }

  let input: string;
  try {
    input = readFileSync(file, "utf8");
  } catch {
    console.error(`error: cannot read ${file}`);
    return 1;
  }

  const rows = parseCsv(input);
  console.log(JSON.stringify(rows, null, 2));
  return 0;
}

process.exit(main(process.argv));
