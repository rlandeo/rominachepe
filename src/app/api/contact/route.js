// Formulario de contacto → email vía API transaccional de Brevo.
// https://developers.brevo.com/reference/sendtransacemail
const BREVO_URL = "https://api.brevo.com/v3";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (value = "") =>
  String(value).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
  );

async function brevo(path, body) {
  const res = await fetch(`${BREVO_URL}${path}`, {
    method: "POST",
    headers: {
      "api-key": process.env.BREVO_API_KEY,
      "content-type": "application/json",
      accept: "application/json",
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Brevo ${path} → ${res.status}: ${await res.text()}`);
  return res.status === 204 ? null : res.json().catch(() => null);
}

export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid_body" }, { status: 400 });
  }

  const email = String(payload.email || "").trim();
  const message = String(payload.message || "").trim();
  const origin = String(payload.origin || "Sitio").slice(0, 200);
  const pageUrl = String(payload.url || "").slice(0, 500);
  const lang = payload.lang === "en" ? "en" : "es";

  // Honeypot: los bots completan el campo oculto. Se responde OK sin enviar nada.
  if (payload.company) return Response.json({ ok: true });

  if (!EMAIL_RE.test(email) || message.length < 2 || message.length > 5000) {
    return Response.json({ ok: false, error: "invalid_fields" }, { status: 422 });
  }

  const { BREVO_API_KEY, CONTACT_EMAIL_TO, CONTACT_EMAIL_FROM, CONTACT_EMAIL_FROM_NAME } =
    process.env;
  if (!BREVO_API_KEY || !CONTACT_EMAIL_TO || !CONTACT_EMAIL_FROM) {
    console.error("[contact] Faltan BREVO_API_KEY, CONTACT_EMAIL_TO o CONTACT_EMAIL_FROM");
    return Response.json({ ok: false, error: "not_configured" }, { status: 500 });
  }

  try {
    await brevo("/smtp/email", {
      sender: { email: CONTACT_EMAIL_FROM, name: CONTACT_EMAIL_FROM_NAME || "Sitio web" },
      to: [{ email: CONTACT_EMAIL_TO }],
      replyTo: { email },
      subject: `Nuevo mensaje desde el sitio · ${origin}`,
      htmlContent: `
        <p><strong>Desde:</strong> ${escapeHtml(email)}</p>
        <p><strong>Página:</strong> ${escapeHtml(origin)} (${lang.toUpperCase()})<br>
        <a href="${escapeHtml(pageUrl)}">${escapeHtml(pageUrl)}</a></p>
        <hr>
        <p style="white-space:pre-line">${escapeHtml(message)}</p>`,
      textContent: `Desde: ${email}\nPágina: ${origin} (${lang})\n${pageUrl}\n\n${message}`,
    });

    // Opcional: guardar el contacto en una lista de Brevo.
    if (process.env.BREVO_LIST_ID) {
      await brevo("/contacts", {
        email,
        listIds: [Number(process.env.BREVO_LIST_ID)],
        updateEnabled: true,
      }).catch((error) => console.error("[contact] lista Brevo:", error.message));
    }

    return Response.json({ ok: true });
  } catch (error) {
    console.error("[contact]", error.message);
    return Response.json({ ok: false, error: "send_failed" }, { status: 502 });
  }
}
