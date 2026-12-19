// Visitor's country for the site's country picker, from Vercel's IP geolocation header.
// Returns only a two-letter country code: no IP address or other personal data is stored or sent anywhere.
export const config = { runtime: "edge" };

export default function handler(request) {
  const country = (request.headers.get("x-vercel-ip-country") || "").toUpperCase();
  return new Response(JSON.stringify({ country }), {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "private, no-store",
    },
  });
}
