# PetClearance Global Pet Travel & Biosecurity API Client (`petclearance-api`)

Zero-dependency JavaScript / Node.js client and CLI for the **[PetClearance](https://www.petclr.com)** international pet relocation, rabies titer countdown, and airline breed compliance engine across **100+ countries, 22 airlines, and 45 dog and cat breeds**.

- **Web Calculator & Country Rulebooks:** [https://www.petclr.com](https://www.petclr.com)
- **REST API & AI Agent Documentation:** [https://www.petclr.com/developers](https://www.petclr.com/developers)
- **OpenAPI 3.1 Specification:** [https://www.petclr.com/openapi.json](https://www.petclr.com/openapi.json)
- **LLM Integration Manifest:** [https://www.petclr.com/llms.txt](https://www.petclr.com/llms.txt)

---

## Features

- **Backward Veterinary Schedules:** Computes ISO 11784/11785 microchipping, 21–30 day primary rabies immunity waits, 90/180-day FAVN & RNATT serology countdowns, 24–120 hour *Echinococcus* tapeworm windows, and government health certificate endorsement deadlines.
- **Airline Live-Animal & Brachycephalic Checks:** Evaluates in-cabin weight caps (e.g., 8 kg European rule), manifest-cargo-only national laws (UK, Australia, New Zealand, Singapore, UAE), and snub-nosed BOAS hold embargoes.
- **Zero Dependencies:** Uses native `fetch` in Node.js 18+, Bun, Deno, Cloudflare Workers, and browsers.

---

## Quick Start

### 1. CLI Usage

```bash
node cli.mjs --origin usa --destination uk --airline british-airways --breed french-bulldog
```

### 2. JavaScript / Node.js SDK

```js
import { getCompliancePlan, getCatalog } from "./index.mjs";

const plan = await getCompliancePlan({
  origin: "usa",
  destination: "france",
  airline: "air-france",
  breed: "french-bulldog",
  departureDate: "2027-04-15",
});

console.log(plan.regulatoryFlags);
```

---

## Statutory Reference Guides

- [UK Animal Health Certificate (AHC) for France & EU Travel](https://www.petclr.com/guides/uk-animal-health-certificate-ahc)
- [US CDC Dog Import Form & 6-Month Minimum Age Guide](https://www.petclr.com/guides/cdc-dog-import-form-requirements)
- [International Airlines That Allow Dogs & Cats in Cabin](https://www.petclr.com/guides/airlines-allow-dogs-cats-in-cabin)
- [Flying Internationally With a French Bulldog or Snub-Nosed Breed](https://www.petclr.com/guides/flying-with-french-bulldog-snub-nosed-breeds)
- [FAVN & RNATT Rabies Antibody Titer Test Timeline & Labs](https://www.petclr.com/guides/rabies-titer-test-favn-rnatt-timeline)
- [Browse All 100+ Country Pet Import Rulebooks](https://www.petclr.com/countries)

---

## License

MIT © [PetClearance (petclr.com)](https://www.petclr.com)
