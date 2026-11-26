# Sample CSV CLI (Node.js / TypeScript)

> **Sample / learning project.** A small CSV-to-JSON command line tool built
> to practice TypeScript, string parsing, and unit tests with vitest.
> Not a production tool — it loads the whole file into memory and covers the
> common CSV cases (quoted fields, escaped quotes, CRLF) only.

## What it does

Reads a CSV file and prints its rows as JSON:

```bash
npm install
npm run build
node dist/cli.js examples/people.csv
```

```json
[
  { "name": "Sara", "city": "Cairo" },
  { "name": "Omar", "city": "Alexandria" }
]
```

## Stack

- Node.js 20+
- TypeScript, zero runtime dependencies
- vitest for unit tests

## Test

```bash
npm test
```
