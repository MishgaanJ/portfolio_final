const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const parse = (s) => {
  const [y, m] = s.split("-").map(Number);
  return { y, m: m - 1 };
};

export function formatRange(start, end) {
  const s = parse(start);
  const left = `${MONTHS[s.m]} ${s.y}`;
  if (!end) return `${left} - Present`;
  const e = parse(end);
  return `${left} - ${MONTHS[e.m]} ${e.y}`;
}

// Inclusive month count, like LinkedIn: Oct 2023 -> Oct 2023 = 1 mo
export function formatDuration(start, end) {
  const s = parse(start);
  const now = new Date();
  const e = end ? parse(end) : { y: now.getFullYear(), m: now.getMonth() };
  const total = (e.y - s.y) * 12 + (e.m - s.m) + 1;
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts = [];
  if (years) parts.push(`${years} yr${years > 1 ? "s" : ""}`);
  if (months) parts.push(`${months} mo${months > 1 ? "s" : ""}`);
  return parts.join(" ") || "1 mo";
}
