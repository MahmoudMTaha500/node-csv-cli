/** Minimal CSV parser for the sample CSV CLI. Handles quoted fields and escaped quotes. */
export type CsvRow = Record<string, string>;

export function parseCsv(input: string): CsvRow[] {
  const trimmed = input.trim();
  if (trimmed === "") return [];

  const lines = trimmed.split(/\r?\n/);
  const headers = splitRow(lines[0]);

  return lines.slice(1).map((line) => {
    const values = splitRow(line);
    const row: CsvRow = {};
    headers.forEach((header, i) => {
      row[header] = values[i] ?? "";
    });
    return row;
  });
}

function splitRow(line: string): string[] {
  const fields: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') {
        current += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        current += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      fields.push(current);
      current = "";
    } else {
      current += ch;
    }
  }
  fields.push(current);
  return fields;
}
