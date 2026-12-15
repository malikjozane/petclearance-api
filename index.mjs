const DEFAULT_BASE_URL = "https://www.petclr.com";

/**
 * Fetch supported countries, airlines, and dog/cat breeds from the PetClearance Catalog API.
 */
export async function getCatalog({ baseUrl = DEFAULT_BASE_URL } = {}) {
  const res = await fetch(`${baseUrl.replace(/\/+$/, "")}/api/v1/catalog`, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) {
    throw new Error(`PetClearance Catalog API HTTP ${res.status}`);
  }
  return res.json();
}

/**
 * Calculate backward veterinary timeline, rabies titer wait, tapeworm window,
 * and airline cabin/cargo eligibility for an international pet trip.
 */
export async function getCompliancePlan(
  { origin, destination, airline, breed = "dog", departureDate, weightKg } = {},
  { baseUrl = DEFAULT_BASE_URL } = {}
) {
  if (!origin || !destination || !airline) {
    throw new Error("origin, destination, and airline slugs are required");
  }
  const params = new URLSearchParams({ origin, destination, airline, breed });
  if (departureDate) params.set("departureDate", departureDate);
  if (weightKg != null) params.set("weightKg", String(weightKg));

  const url = `${baseUrl.replace(/\/+$/, "")}/api/v1/compliance?${params.toString()}`;
  const res = await fetch(url, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`PetClearance Compliance API HTTP ${res.status}: ${text}`);
  }
  return res.json();
}
