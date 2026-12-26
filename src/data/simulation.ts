export const emailScenarios = [
  { id: "complete", label: "Complete request", body: "Date: 2027-01-12 · Shift: Morning · Specialty: General medicine", fields: { date: "2027-01-12", shift: "Morning", specialty: "General medicine" } },
  { id: "incomplete", label: "Missing date", body: "Shift: Evening · Specialty: General medicine · Date not provided", fields: { date: "", shift: "Evening", specialty: "General medicine" } },
  { id: "invalid", label: "Invalid shift", body: "Date: 2027-01-12 · Shift: unknown · Specialty: General medicine", fields: { date: "2027-01-12", shift: "unknown", specialty: "General medicine" } },
] as const;

export function runEmailSimulation(fields: { date: string; shift: string; specialty: string }) {
  const issues: string[] = [];
  const isDateFormat = /^\d{4}-\d{2}-\d{2}$/.test(fields.date);
  const parsedDate = isDateFormat ? new Date(`${fields.date}T00:00:00.000Z`) : null;
  const validDate = parsedDate !== null && Number.isFinite(parsedDate.getTime())
    && parsedDate.toISOString().slice(0, 10) === fields.date;
  if (!validDate) issues.push("Valid shift date is required.");
  if (!["Morning", "Evening", "Night"].includes(fields.shift)) issues.push("Unrecognized shift type.");
  if (!fields.specialty.trim()) issues.push("Specialty is required.");
  return issues.length > 0
    ? { status: "review_required" as const, fields, issues }
    : { status: "validated" as const, fields, issues };
}
