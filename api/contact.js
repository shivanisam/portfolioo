const CONTACT_EMAIL = "shivaninaikoti7@gmail.com";
const RESEND_ENDPOINT = "https://api.resend.com/emails";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ message: "Method not allowed." });
  }

  const origin = req.headers.origin;
  const host = req.headers.host;
  if (origin) {
    let originHost;
    try {
      originHost = new URL(origin).host;
    } catch {
      return res.status(403).json({ message: "Invalid request origin." });
    }
    if (originHost !== host) {
      return res.status(403).json({ message: "Invalid request origin." });
    }
  }

  const body = req.body;
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return res.status(400).json({ message: "Please submit a valid contact form." });
  }

  if (typeof body.website === "string" && body.website.trim()) {
    return res.status(400).json({ message: "Invalid form submission." });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || name.length > 100) {
    return res.status(400).json({ message: "Enter a name of 1–100 characters." });
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    return res.status(400).json({ message: "Enter a valid email address." });
  }
  if (!subject || subject.length > 150 || /[\r\n]/.test(subject)) {
    return res.status(400).json({ message: "Enter a subject of 1–150 characters." });
  }
  if (!message || message.length > 5000) {
    return res.status(400).json({ message: "Enter a message of 1–5000 characters." });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    return res.status(503).json({ message: "Email delivery is not configured yet. Please email shivaninaikoti7@gmail.com directly." });
  }

  let resendResponse;
  try {
    resendResponse = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from,
        to: [CONTACT_EMAIL],
        reply_to: email,
        subject: `Portfolio contact: ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`
      })
    });
  } catch (error) {
    console.error("Resend request failed:", error.message);
    return res.status(502).json({ message: "Email delivery failed. Please email shivaninaikoti7@gmail.com directly." });
  }

  if (!resendResponse.ok) {
    console.error("Resend rejected the contact message with status", resendResponse.status);
    return res.status(502).json({ message: "Email delivery failed. Please email shivaninaikoti7@gmail.com directly." });
  }

  return res.status(200).json({ message: "Message sent." });
};
