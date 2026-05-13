const isNonEmpty = (v: string | undefined): v is string => Boolean(v && v.trim().length > 0);

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Contact endpoint — prefers Resend when configured, otherwise signals the client
 * to fall back to a direct mail link without failing the UX.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return Response.json({ ok: false, error: "Malformed payload." }, { status: 400 });
  }

  const record = body as Record<string, unknown>;

  if (isNonEmpty(record.company as string | undefined)) {
    return Response.json({ ok: true });
  }

  const name = String(record.name ?? "").trim();
  const email = String(record.email ?? "").trim();
  const message = String(record.body ?? record.message ?? "").trim();

  if (name.length < 2 || name.length > 120) {
    return Response.json({ ok: false, error: "Please provide a valid name." }, { status: 400 });
  }
  if (!validateEmail(email)) {
    return Response.json({ ok: false, error: "Please provide a valid email." }, { status: 400 });
  }
  if (message.length < 10 || message.length > 4000) {
    return Response.json(
      { ok: false, error: "Message should be between 10 and 4000 characters." },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_INBOX_EMAIL;
  const from = process.env.RESEND_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";

  if (!apiKey || !to) {
    return Response.json({ ok: true, mode: "mailto" as const });
  }

  const html = `
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Message:</strong></p>
    <pre style="white-space:pre-wrap;font-family:ui-monospace,monospace">${escapeHtml(
      message
    )}</pre>
  `;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `Portfolio inquiry from ${name}`,
      html,
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    console.error("Resend error", res.status, errText);
    return Response.json(
      { ok: false, error: "Email service unavailable. Please use the mail link instead." },
      { status: 502 }
    );
  }

  return Response.json({ ok: true, mode: "sent" as const });
}

function escapeHtml(input: string) {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
