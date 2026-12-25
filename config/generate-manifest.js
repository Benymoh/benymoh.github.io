const fs = require("fs");
const path = require("path");

const racineProjet = path.join(__dirname, "..");
const racine = path.join(racineProjet, "pages", "2 Cool 2 Die");
const manifest = [];

const dossiers = fs.readdirSync(racine, { withFileTypes: true })
    .filter(entree => entree.isDirectory())
    .map(entree => entree.name)
    .sort((a, b) => a.localeCompare(b, "fr", { numeric: true }));

for (const dossier of dossiers) {
    const correspondance = dossier.match(/^Chapitre\s+(\d+)\s*-\s*(.+)$/i);
    if (!correspondance) continue;

    const numero = Number(correspondance[1]);
    const titre = correspondance[2].trim();
    const pages = fs.readdirSync(path.join(racine, dossier), { withFileTypes: true })
        .filter(entree => entree.isFile() && /^\d.*\.(png|jpe?g|webp|gif|avif)$/i.test(entree.name))
        .map(entree => entree.name)
        .sort((a, b) => {
            const an = Number(a.match(/^\d+/)?.[0] || 0);
            const bn = Number(b.match(/^\d+/)?.[0] || 0);
            return an - bn || a.localeCompare(b, "fr", { numeric: true });
        })
        .map(nom => `pages/2 Cool 2 Die/${encodeURIComponent(dossier)}/${encodeURIComponent(nom)}`);

    if (pages.length) {
        manifest.push({ titre: `Chapitre ${numero} — ${titre}`, pages });
    }
}

fs.writeFileSync(path.join(racineProjet, "chapters.json"), JSON.stringify(manifest, null, 2), "utf8");
console.log(`${manifest.length} chapitres liés, ${manifest.reduce((total, chapitre) => total + chapitre.pages.length, 0)} pages.`);
