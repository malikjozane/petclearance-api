#!/usr/bin/env node
import { getCompliancePlan } from "./index.mjs";

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg.startsWith("--")) {
      const key = arg.slice(2);
      const next = argv[i + 1];
      if (next && !next.startsWith("--")) {
        out[key] = next;
        i++;
      } else {
        out[key] = "true";
      }
    }
  }
  return out;
}

const args = parseArgs(process.argv.slice(2));
if (args.help || !args.origin || !args.destination || !args.airline) {
  console.log(`Usage:
  node cli.mjs --origin usa --destination uk --airline british-airways [--breed french-bulldog] [--departureDate 2027-03-15]

Docs & Interactive Calculator: https://www.petclr.com/developers`);
  process.exit(args.help ? 0 : 1);
}

const result = await getCompliancePlan({
  origin: args.origin,
  destination: args.destination,
  airline: args.airline,
  breed: args.breed || "dog",
  departureDate: args.departureDate,
  weightKg: args.weightKg ? Number(args.weightKg) : undefined,
});

console.log(JSON.stringify(result, null, 2));
