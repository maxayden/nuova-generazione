// Fonction Vercel : crée une page dans la base Notion
// « Inscriptions – Soirée du 7 janvier · Nuova Generazione » (page Mois Salon).
// Variables d'environnement (Vercel > Settings > Environment Variables) :
//   NOTION_TOKEN        secret de l'intégration Notion (connectée à la base)
//   NOTION_DATABASE_ID  43627c7708ae81d99de1ddf07a8ec131

const RESTRICTIONS = [
  "Végétarien", "Vegan", "Sans gluten", "Sans lactose",
  "Fruits à coque", "Poisson / crustacés", "Halal", "Autre"
];

const clip = (value, max) => String(value ?? "").trim().slice(0, max);
const text = (s) => [{ type: "text", text: { content: s } }];

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "method_not_allowed" });
  }

  const { NOTION_TOKEN, NOTION_DATABASE_ID } = process.env;
  if (!NOTION_TOKEN || !NOTION_DATABASE_ID) {
    return res.status(500).json({ error: "missing_configuration" });
  }

  let b;
  try {
    b = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
  } catch {
    return res.status(400).json({ error: "invalid_json" });
  }

  const firstName = clip(b.firstName, 100);
  const lastName = clip(b.lastName, 100);
  const email = clip(b.email, 200);
  const phone = clip(b.phone, 50);
  const attending = b.attending === true;
  const withGuest = attending && b.withGuest === true;
  const guestName = withGuest ? clip(b.guestName, 200) : "";
  const allergies = attending ? clip(b.allergies, 2000) : "";
  const restrictions = attending
    ? (Array.isArray(b.restrictions) ? b.restrictions : []).filter((r) => RESTRICTIONS.includes(r))
    : [];

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!firstName || !lastName || !emailOk || !phone || (withGuest && !guestName)) {
    return res.status(400).json({ error: "invalid_input" });
  }

  const properties = {
    "Invité": { title: text(`${firstName} ${lastName}`) },
    "Statut": attending ? { select: { name: "Inscrit" } } : { select: null },
    "Présence": { select: { name: attending ? "Présent" : "Absent" } },
    "Email": { email },
    "Téléphone": { phone_number: phone },
    "Accompagnant": { checkbox: withGuest },
    "Nom accompagnant": { rich_text: text(guestName) },
    "Personnes": { number: attending ? (withGuest ? 2 : 1) : 0 },
    "Restrictions": { multi_select: restrictions.map((name) => ({ name })) },
    "Allergies / précisions": { rich_text: text(allergies) },
    "Langue": { select: { name: b.lang === "nl" ? "NL" : "FR" } }
  };

  const r = await fetch("https://api.notion.com/v1/pages", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${NOTION_TOKEN}`,
      "Notion-Version": "2022-06-28",
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ parent: { database_id: NOTION_DATABASE_ID }, properties })
  });

  if (!r.ok) {
    console.error("Notion error", r.status, await r.text());
    return res.status(502).json({ error: "notion_error" });
  }
  return res.status(200).json({ ok: true });
};
