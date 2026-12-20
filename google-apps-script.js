/* =====================================================================
   SCRIPT À COLLER DANS GOOGLE SHEETS (Extensions > Apps Script)
   - Enregistre chaque participant et lui attribue un numéro de ticket unique
   - Une même personne (même prénom + nom) récupère toujours le même ticket
   - Ajoute un menu "🎟️ Tirage au sort" dans le Google Sheet
   ===================================================================== */

const ONGLET = "Participants";
const ENTETES = ["Ticket", "Prénom", "Nom", "Service", "Date", "Tirage"];

function feuille_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(ONGLET);
  if (!sh) sh = ss.insertSheet(ONGLET);
  if (sh.getLastRow() === 0) {
    sh.appendRow(ENTETES);
    sh.getRange(1, 1, 1, ENTETES.length).setFontWeight("bold");
    sh.setFrozenRows(1);
  }
  return sh;
}

function nettoyer_(v) {
  let s = String(v || "").trim().slice(0, 80);
  if (/^[=+\-@]/.test(s)) s = "'" + s; // évite les formules injectées
  return s;
}

function cle_(prenom, nom) {
  return (prenom + "|" + nom).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").trim();
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const d = JSON.parse(e.postData.contents);
    const prenom = nettoyer_(d.prenom), nom = nettoyer_(d.nom), service = nettoyer_(d.service);
    if (!prenom || !nom) return json_({ ok: false, error: "Prénom et nom obligatoires" });

    const sh = feuille_();
    const n = sh.getLastRow() - 1;
    const lignes = n > 0 ? sh.getRange(2, 1, n, 3).getValues() : [];
    const k = cle_(prenom, nom);
    for (const l of lignes) {
      if (cle_(String(l[1]).replace(/^'/, ""), String(l[2]).replace(/^'/, "")) === k) {
        return json_({ ok: true, ticket: l[0], deja: true });
      }
    }
    const ticket = n + 1;
    sh.appendRow([ticket, prenom, nom, service, new Date(), ""]);
    return json_({ ok: true, ticket: ticket });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return json_({ ok: true, message: "Le script du quiz fonctionne." });
}

/* ---------- Tirage au sort depuis le Google Sheet ---------- */

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("🎟️ Tirage au sort")
    .addItem("Tirer un gagnant", "tirerGagnant")
    .addItem("Remettre le tirage à zéro", "remettreAZero")
    .addToUi();
}

function tirerGagnant() {
  const ui = SpreadsheetApp.getUi();
  const sh = feuille_();
  const n = sh.getLastRow() - 1;
  if (n < 1) return ui.alert("Aucun participant pour l'instant.");
  const lignes = sh.getRange(2, 1, n, 6).getValues();
  const restants = [];
  let dejaTires = 0;
  lignes.forEach((l, i) => { if (l[5]) dejaTires++; else restants.push(i); });
  if (!restants.length) return ui.alert("Tout le monde a déjà été tiré au sort !");
  const i = restants[Math.floor(Math.random() * restants.length)];
  const l = lignes[i];
  sh.getRange(i + 2, 6).setValue("Tiré n°" + (dejaTires + 1));
  sh.getRange(i + 2, 1, 1, 6).setBackground("#fff2a8");
  ui.alert("🎉 Gagnant n°" + (dejaTires + 1),
    "Ticket n°" + String(l[0]).padStart(3, "0") + "\n" + l[1] + " " + l[2] + (l[3] ? " (" + l[3] + ")" : ""),
    ui.ButtonSet.OK);
}

function remettreAZero() {
  const ui = SpreadsheetApp.getUi();
  if (ui.alert("Effacer les résultats du tirage ?", "Les participants restent, seule la colonne Tirage est vidée.", ui.ButtonSet.YES_NO) !== ui.Button.YES) return;
  const sh = feuille_();
  const n = sh.getLastRow() - 1;
  if (n < 1) return;
  sh.getRange(2, 6, n, 1).clearContent();
  sh.getRange(2, 1, n, 6).setBackground(null);
}
