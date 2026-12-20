(() => {
  const C = CONFIG;
  const $ = (s) => document.querySelector(s);
  const CLE_STOCKAGE = "quiz-anniv-ticket";

  // ---------- Application du style ----------
  const root = document.documentElement.style;
  root.setProperty("--principale", C.couleurs.principale);
  root.setProperty("--accent", C.couleurs.accent);
  root.setProperty("--texte", C.couleurs.texte);
  root.setProperty("--carte", C.couleurs.carte);
  root.setProperty("--bonne", C.couleurs.bonne);
  root.setProperty("--mauvaise", C.couleurs.mauvaise);
  root.setProperty("--fond", C.couleurs.fond || "#ffffff");
  root.setProperty("--police-titres", `"${C.police.titres}"`);
  root.setProperty("--police-texte", `"${C.police.texte}"`);
  if (C.police.lienGoogleFonts) {
    const l = document.createElement("link");
    l.rel = "stylesheet"; l.href = C.police.lienGoogleFonts;
    document.head.appendChild(l);
  }
  document.title = `${C.titre} – ${C.nomHotel}`;

  if (C.images.fond) {
    const img = new Image();
    img.onload = () => { $(".fond").style.backgroundImage = `url("${C.images.fond}")`; };
    img.src = C.images.fond;
  }
  if (C.images.logo) {
    const img = new Image();
    img.onload = () => { const el = $(".logo"); el.src = C.images.logo; el.hidden = false; };
    img.src = C.images.logo;
  }
  if (C.images.ornement) {
    const img = new Image();
    img.onload = () => { const el = $(".ornement"); el.src = C.images.ornement; el.hidden = false; };
    img.src = C.images.ornement;
  }
  let logoImg = null;
  if (C.images.logoTicket) {
    const img = new Image();
    img.onload = () => { logoImg = img; };
    img.src = C.images.logoTicket;
  }

  $("#titre").textContent = C.titre;
  $("#sous-titre").textContent = C.sousTitre;
  $("#texte-fin").textContent = C.texteFin;
  $("#nb-questions").textContent = `${C.questions.length} questions · environ ${Math.max(1, Math.round(C.questions.length * 0.4))} min`;

  const select = $("select[name=service]");
  if (C.services && C.services.length) {
    for (const s of C.services) { const o = document.createElement("option"); o.value = o.textContent = s; select.appendChild(o); }
  } else {
    $("#champ-service").remove();
  }

  // ---------- Navigation ----------
  function afficher(id) {
    document.querySelectorAll(".ecran").forEach((e) => e.classList.toggle("actif", e.id === id));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------- Quiz ----------
  let index = 0;

  let selection = new Set();
  const estMultiple = (q) => Array.isArray(q.bonne);
  const bonnes = (q) => (estMultiple(q) ? q.bonne : [q.bonne]);

  function afficherQuestion() {
    const q = C.questions[index];
    selection = new Set();
    $(".progression-barre").style.width = `${(index / C.questions.length) * 100}%`;
    $(".compteur").textContent = `Question ${index + 1} / ${C.questions.length}`;
    $(".q-texte").textContent = q.question;
    const enigme = $(".enigme");
    enigme.textContent = q.enigme || "";
    enigme.hidden = !q.enigme;
    $(".consigne").hidden = !estMultiple(q);
    const zone = $(".choix");
    zone.innerHTML = "";
    q.choix.forEach((texte, i) => {
      const b = document.createElement("button");
      b.type = "button"; b.textContent = texte;
      b.addEventListener("click", () => {
        if (!estMultiple(q)) return corriger([i]);
        selection.has(i) ? selection.delete(i) : selection.add(i);
        b.classList.toggle("choisi", selection.has(i));
        $("#btn-valider").disabled = selection.size === 0;
      });
      zone.appendChild(b);
    });
    const valider = $("#btn-valider");
    valider.hidden = !estMultiple(q);
    valider.disabled = true;
    $(".feedback").hidden = true;
    $("#btn-suivant").hidden = true;
  }

  function corriger(choisis) {
    const q = C.questions[index];
    const ok = bonnes(q);
    [...document.querySelectorAll(".choix button")].forEach((b, j) => {
      b.disabled = true;
      b.classList.remove("choisi");
      if (ok.includes(j)) b.classList.add("bonne");
      else if (choisis.includes(j)) b.classList.add("mauvaise");
    });
    const juste = choisis.length === ok.length && choisis.every((j) => ok.includes(j));
    const fb = $(".feedback");
    fb.innerHTML = "";
    const titre = document.createElement("strong");
    if (juste) titre.textContent = "✅ Bonne réponse !";
    else if (ok.length === 1) titre.textContent = `❌ La bonne réponse était : ${q.choix[ok[0]]}`;
    else {
      const noms = ok.map((j) => q.choix[j]);
      titre.textContent = `❌ Les bonnes réponses étaient : ${noms.slice(0, -1).join(", ")} et ${noms[noms.length - 1]}`;
    }
    fb.appendChild(titre);
    if (q.explication) fb.appendChild(document.createTextNode(q.explication));
    fb.hidden = false;
    $("#btn-valider").hidden = true;
    const suivant = $("#btn-suivant");
    suivant.textContent = index === C.questions.length - 1 ? "Terminer" : "Question suivante";
    suivant.hidden = false;
  }

  $("#btn-valider").addEventListener("click", () => corriger([...selection]));
  $("#btn-start").addEventListener("click", () => { index = 0; afficherQuestion(); afficher("ecran-question"); });
  $("#btn-suivant").addEventListener("click", () => {
    index++;
    if (index < C.questions.length) afficherQuestion();
    else afficher("ecran-identite");
  });

  // ---------- Envoi ----------
  async function enregistrer(p) {
    if (!C.scriptUrl) return { ok: true, ticket: Math.floor(100 + Math.random() * 900), demo: true };
    const res = await fetch(C.scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(p),
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || "Erreur d'enregistrement");
    return data;
  }

  $("#form-identite").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target;
    const p = {
      prenom: f.prenom.value.trim(),
      nom: f.nom.value.trim(),
      service: f.service ? f.service.value : "",
    };
    const err = $(".erreur");
    if (!p.prenom || !p.nom || (f.service && !p.service)) {
      err.textContent = "Merci de remplir tous les champs."; err.hidden = false; return;
    }
    err.hidden = true;
    const btn = f.querySelector("button");
    btn.disabled = true; btn.textContent = "Envoi en cours…";
    try {
      const r = await enregistrer(p);
      const info = { ...p, ticket: r.ticket, deja: !!r.deja, demo: !!r.demo };
      if (!info.demo) localStorage.setItem(CLE_STOCKAGE, JSON.stringify(info));
      await montrerTicket(info);
    } catch (ex) {
      err.textContent = "Oups, l'envoi n'a pas marché. Vérifie ta connexion et réessaie.";
      err.hidden = false;
      console.error(ex);
    } finally {
      btn.disabled = false; btn.textContent = "Recevoir mon ticket 🎟️";
    }
  });

  // ---------- Ticket ----------
  const W = 1200, H = 560;
  let canvasTicket = null, infoTicket = null;
  const numero = (n) => String(n).padStart(3, "0");

  function rectArrondi(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function texteAjuste(ctx, texte, x, y, maxW, taille, style, famille) {
    let t = taille;
    do { ctx.font = `${style} ${t}px "${famille}", sans-serif`; t -= 2; } while (ctx.measureText(texte).width > maxW && t > 12);
    ctx.fillText(texte, x, y);
  }

  async function dessinerTicket(info) {
    try {
      await Promise.all([
        document.fonts.load(`700 40px "${C.police.titres}"`),
        document.fonts.load(`400 20px "${C.police.texte}"`),
        document.fonts.load(`600 20px "${C.police.texte}"`),
      ]);
    } catch (_) { /* polices système en secours */ }

    const cv = document.createElement("canvas");
    cv.width = W; cv.height = H;
    const ctx = cv.getContext("2d");
    const talon = 880; // position de la ligne pointillée

    // Fond
    ctx.fillStyle = C.couleurs.principale;
    rectArrondi(ctx, 0, 0, W, H, 36); ctx.fill();
    ctx.save(); rectArrondi(ctx, 0, 0, W, H, 36); ctx.clip();
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    ctx.beginPath(); ctx.arc(120, H, 260, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(talon - 60, 0, 180, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // Cadre doré
    ctx.strokeStyle = C.couleurs.accent; ctx.lineWidth = 4;
    rectArrondi(ctx, 22, 22, W - 44, H - 44, 24); ctx.stroke();

    // Encoches + pointillés du talon
    ctx.save(); ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath(); ctx.arc(talon, 0, 30, 0, Math.PI * 2); ctx.arc(talon, H, 30, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.setLineDash([14, 12]); ctx.strokeStyle = "rgba(255,255,255,0.6)"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(talon, 44); ctx.lineTo(talon, H - 44); ctx.stroke(); ctx.setLineDash([]);

    // Partie gauche
    let y = 90;
    const x = 70, largeur = talon - x - 50;
    ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
    if (logoImg) {
      const h = 110, w = logoImg.width * (h / logoImg.height);
      ctx.drawImage(logoImg, x, 52, w, h);
      y = 150;
    } else {
      ctx.fillStyle = C.couleurs.accent;
      texteAjuste(ctx, C.nomHotel.toUpperCase(), x, y, largeur, 26, "600", C.police.texte);
    }
    ctx.fillStyle = "#fff";
    texteAjuste(ctx, C.titreTicket || C.titre, x, y + 80, largeur, 54, "700", C.police.titres);
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    texteAjuste(ctx, "Ticket de tombola", x, y + 128, largeur, 32, "400", C.police.texte);

    ctx.fillStyle = "#fff";
    texteAjuste(ctx, `${info.prenom} ${info.nom}`, x, H - 110, largeur, 40, "600", C.police.texte);
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    const ligne = [info.service, C.dateTirage].filter(Boolean).join("  ·  ");
    if (ligne) texteAjuste(ctx, ligne, x, H - 68, largeur, 24, "400", C.police.texte);

    // Talon : numéro
    const cx = (talon + W) / 2;
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(255,255,255,0.8)";
    ctx.font = `600 26px "${C.police.texte}", sans-serif`;
    ctx.fillText("N°", cx, H / 2 - 70);
    ctx.fillStyle = C.couleurs.accent;
    texteAjuste(ctx, numero(info.ticket), cx, H / 2 + 40, W - talon - 70, 120, "700", C.police.titres);
    ctx.fillStyle = "rgba(255,255,255,0.8)";
    ctx.font = `400 22px "${C.police.texte}", sans-serif`;
    ctx.fillText("✦  Bonne chance !  ✦", cx, H / 2 + 110);

    return cv;
  }

  async function montrerTicket(info) {
    infoTicket = info;
    canvasTicket = await dessinerTicket(info);
    $("#ticket-img").src = canvasTicket.toDataURL("image/png");
    $("#ticket-titre").textContent = info.deja ? "Tu as déjà ton ticket !" : "Bravo !";
    $(".demo").hidden = !info.demo;
    afficher("ecran-ticket");
  }

  function nomFichier(ext) { return `ticket-${numero(infoTicket.ticket)}.${ext}`; }
  function telecharger(url, nom) {
    const a = document.createElement("a");
    a.href = url; a.download = nom; document.body.appendChild(a); a.click(); a.remove();
  }

  $("#btn-png").addEventListener("click", () => {
    canvasTicket.toBlob((blob) => {
      const url = URL.createObjectURL(blob);
      telecharger(url, nomFichier("png"));
      setTimeout(() => URL.revokeObjectURL(url), 5000);
    }, "image/png");
  });

  $("#btn-pdf").addEventListener("click", () => {
    if (!window.jspdf) { alert("Le PDF n'est pas encore prêt, réessaie dans une seconde."); return; }
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ orientation: "landscape", unit: "px", format: [W, H], hotfixes: ["px_scaling"] });
    pdf.addImage(canvasTicket.toDataURL("image/png"), "PNG", 0, 0, W, H);
    pdf.save(nomFichier("pdf"));
  });

  // ---------- Déjà joué sur ce téléphone ? ----------
  try {
    const deja = JSON.parse(localStorage.getItem(CLE_STOCKAGE) || "null");
    if (deja && deja.ticket) montrerTicket({ ...deja, deja: true });
  } catch (_) { /* ignore */ }
})();
