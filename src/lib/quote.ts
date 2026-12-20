/**
 * Quote form helpers: phone checks and sending the request to the team's inbox.
 *
 * Sending: by default requests go to info@trexlabs.net through FormSubmit (formsubmit.co), which needs no
 * account. The very first request sends a one-time "Activate form" email to info@trexlabs.net: click it
 * once and every request after that arrives in the inbox. To use another service (Formspree, Web3Forms,
 * your own API), set VITE_FORM_ENDPOINT in .env to its JSON endpoint.
 */
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || "https://formsubmit.co/ajax/info@trexlabs.net";

export type PhoneCheck = { ok: true; value: string } | { ok: false; msg: string };

/**
 * Accepts international numbers (+44 7700 900123, 0044…) and Sri Lankan local numbers (077 459 7060).
 * Returns the number in +country format so the team can tap it to call or WhatsApp.
 */
export function checkPhone(raw: string, prefix = ""): PhoneCheck {
  const s = raw.trim();
  if (!s) return { ok: false, msg: "Please add your WhatsApp or phone number so we can reach you." };
  if (/[^\d\s+().-]/.test(s)) return { ok: false, msg: "Use numbers only, for example +94 77 123 4567." };
  let d = s.replace(/[\s().-]/g, "");
  if (/^\+\d{1,4}$/.test(d)) return { ok: false, msg: "Please add your number after the country code." };
  if (d.indexOf("+") > 0 || (d.match(/\+/g) || []).length > 1) return { ok: false, msg: "The + goes only at the start, for example +94 77 123 4567." };
  if (d.startsWith("00")) d = "+" + d.slice(2);
  // "+94 077…": the local 0 isn't dialled after the country code (Italy, +39, keeps it).
  if (prefix && prefix !== "+39" && d.startsWith(prefix + "0")) d = prefix + d.slice(prefix.length + 1);
  if (!d.startsWith("+")) {
    // Sri Lankan local format: 0 + 9 digits, mobiles start 07.
    if (/^0\d{9}$/.test(d)) d = "+94" + d.slice(1);
    else if (/^7\d{8}$/.test(d)) d = "+94" + d;
    else return { ok: false, msg: "Add your country code, for example +94 77 123 4567 or +44 7700 900123." };
  }
  const digits = d.slice(1);
  if (digits.length < 8) return { ok: false, msg: "This number looks too short. Please check it, including the country code." };
  if (digits.length > 15) return { ok: false, msg: "This number looks too long. Please check it." };
  if (digits.startsWith("94") && !/^94\d{9}$/.test(digits)) return { ok: false, msg: "Sri Lankan numbers have 9 digits after +94, for example +94 77 123 4567." };
  return { ok: true, value: d };
}

export const checkEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim());

/** Sends the request. Resolves true only when the service confirms it was delivered. */
export async function sendQuote(fields: Record<string, string>): Promise<boolean> {
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        _subject: `New quote request: ${fields.Name || "website"}${fields.Business ? ` (${fields.Business})` : ""}`,
        _template: "table",
        _captcha: "false",
        _replyto: fields.Email,
        ...fields,
      }),
    });
    if (!res.ok) return false;
    const j = (await res.json().catch(() => ({}))) as { success?: string | boolean; ok?: boolean };
    return j.success === true || j.success === "true" || j.ok === true;
  } catch {
    return false;
  }
}
