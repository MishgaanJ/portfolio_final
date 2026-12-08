// Frontend-only stub. When you add a backend, replace the body of this function
// with a real request, e.g.:
//
//   const res = await fetch("/api/contact", {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(values),
//   });
//   if (!res.ok) throw new Error("Request failed");
//
export async function sendContactMessage(values) {
  await new Promise((resolve) => setTimeout(resolve, 900));
  console.info("Contact form submitted (no backend yet):", values);
  return { ok: true };
}
