export function normalizePhone(phone) {
  if (!phone) return null;

  // remove all non-digit characters
  let cleaned = phone.toString().trim().replace(/\D/g, "");

  // remove leading +
  if (cleaned.startsWith("0") && cleaned.length >= 9) {
    // 0711... or 0111...
    cleaned = "254" + cleaned.slice(1);
  } else if (cleaned.startsWith("7") && cleaned.length === 9) {
    cleaned = "254" + cleaned;
  } else if (cleaned.startsWith("1") && cleaned.length === 9) {
    // landline without leading 0 (rare)
    cleaned = "254" + cleaned;
  } else if (
    cleaned.startsWith("254") &&
    (cleaned.length === 12 || cleaned.length === 11)
  ) {
  
  } else {
    return null; // invalid number
  }

  return cleaned;
}
