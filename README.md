# Nuova Generazione · Soirée du 7 janvier — Francorchamps Motors Brussels

Site d'inscription (FR / NL) pour la soirée d'ouverture du Mois Salon :
jeudi 7 janvier 2027, 17h30–20h30, Chaussée de Namur 250, 1300 Wavre. Inscriptions avant le 3 janvier.
Même parcours que le site End of the Year (Red & Jazz), aux couleurs de l'invitation (bleu nuit / bleu ardoise).

## Fichiers
- `index.html` — page (choix de langue → formulaire → merci)
- `fm-logo.png` — logo Official Ferrari Dealer · Francorchamps Motors Brussels
- `hero.webp` — visuel de l'invitation (seule la partie voiture est affichée)
- `api/inscription.js` — fonction Vercel qui crée une page dans Notion

## Notion
Base **Inscriptions – Soirée du 7 janvier · Nuova Generazione** (dans *Mois Salon*)
https://app.notion.com/p/43627c7708ae81d99de1ddf07a8ec131

Chaque réponse crée une page : Invité, Présence, Statut (= Inscrit si présent), Email, Téléphone,
Accompagnant, Nom accompagnant, Personnes, Restrictions, Allergies / précisions, Langue, Reçu le.

À faire une fois : dans Notion, ouvrir la base → ••• → Connexions → ajouter l'intégration utilisée par les autres sites.

## Vercel
Variables d'environnement :
- `NOTION_TOKEN` = secret de l'intégration Notion (la même que pour les autres sites)
- `NOTION_DATABASE_ID` = `43627c7708ae81d99de1ddf07a8ec131`

Si l'envoi vers Notion échoue, la réponse part par e-mail via Formspree (`mgavrezp`).
