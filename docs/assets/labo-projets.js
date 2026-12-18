// Le catalogue du laboratoire, la simulation de FocusBot et celle de GreenBot.
(function () {
  "use strict";
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const copie = (v) => JSON.parse(JSON.stringify(v));
  const entier = (v, min, max, defaut) => {
    const n = Math.round(Number(v));
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : defaut;
  };
  const stockage = {
    lire(cle) { try { return JSON.parse(localStorage.getItem(cle)); } catch { return null; } },
    ecrire(cle, v) { try { localStorage.setItem(cle, JSON.stringify(v)); } catch { /* stockage bloqué */ } }
  };
  // Ce que l'écran de la carte sait afficher : des lettres sans accent.
  const propre = (t, max) => String(t == null ? "" : t)
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/œ/g, "oe").replace(/Œ/g, "Oe")
    .replace(/[^\x20-\x7e]/g, "").replace(/\s+/g, " ").trim().slice(0, max);
  const c = (t) => t.replace(/\\/g, "").replace(/"/g, "'");
  const cadrer = (t) => (t + "                ").slice(0, 16);
  function texte(el, valeur) { if (el.textContent !== valeur) el.textContent = valeur; }
  function attribut(el, nom, valeur) { if (el.getAttribute(nom) !== valeur) el.setAttribute(nom, valeur); }
  const mmss = (s) => String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");

  function boutonCopier(bouton, zone, retour) {
    bouton.addEventListener("click", async () => {
      let ok = false;
      try { await navigator.clipboard.writeText(zone.value); ok = true; } catch { /* repli ci-dessous */ }
      if (!ok) { zone.select(); try { ok = document.execCommand("copy"); } catch { ok = false; } }
      retour.textContent = ok ? "Bloc copié ! Colle-le dans le logiciel Arduino." : "Copie impossible : sélectionne le texte et copie-le à la main.";
    });
  }

  /* ---------- Le catalogue : filtres ---------- */
  const catalogue = $(".lb-catalogue");
  const barre = $(".lb-filtres");
  if (catalogue && barre) {
    const cartes = $$(".lb-carte", catalogue);
    const choix = { theme: "tous", niveau: "tous" };
    const compte = $("[data-lb-compte-filtre]");
    const vide = $("[data-lb-vide]");
    barre.hidden = false;
    function appliquer() {
      let n = 0;
      cartes.forEach((carte) => {
        const ok = (choix.theme === "tous" || carte.dataset.theme === choix.theme) &&
                   (choix.niveau === "tous" || carte.dataset.niveau === choix.niveau);
        carte.hidden = !ok;
        if (ok) n++;
      });
      if (compte) compte.textContent = n + (n > 1 ? " robots affichés" : " robot affiché") + " sur " + cartes.length;
      if (vide) vide.hidden = n > 0;
    }
    $$("button[data-groupe]", barre).forEach((b) => b.addEventListener("click", () => {
      choix[b.dataset.groupe] = b.dataset.valeur;
      $$('button[data-groupe="' + b.dataset.groupe + '"]', barre).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      appliquer();
    }));
    appliquer();
  }

  /* ---------- FocusBot ---------- */
  const racineFocus = document.getElementById("focusbot");
  if (racineFocus) {
    const CLE = "robot:labo:focusbot";
    const IDEES = ["Bois un verre", "Etire-toi", "Regarde loin", "Respire 3 fois"];
    const DEFAUT = {
      focus: 25, pause: 5, rappelMin: 45, rappelTexte: "Bois un verre",
      taches: [
        { titre: "Devoirs", importante: true, etapes: ["Ouvre ton cahier", "Lis la consigne", "Fais l'exo 1"] },
        { titre: "Ma chambre", importante: false, etapes: ["Ramasse 5 objets", "Range le bureau"] },
        { titre: "Mon sac", importante: true, etapes: ["Ouvre l'agenda", "Prends ton livre", "Ferme ton sac"] }
      ]
    };
    const MAX_TACHES = 6;

    function valider(r) {
      const sortie = copie(DEFAUT);
      if (!r || typeof r !== "object") return sortie;
      sortie.focus = entier(r.focus, 1, 90, 25);
      sortie.pause = entier(r.pause, 1, 30, 5);
      sortie.rappelMin = entier(r.rappelMin, 0, 240, 45);
      sortie.rappelTexte = typeof r.rappelTexte === "string" ? r.rappelTexte.slice(0, 40) : DEFAUT.rappelTexte;
      if (Array.isArray(r.taches) && r.taches.length) {
        sortie.taches = r.taches.slice(0, MAX_TACHES).map((t) => ({
          titre: typeof t.titre === "string" ? t.titre.slice(0, 40) : "",
          importante: !!t.importante,
          etapes: (Array.isArray(t.etapes) ? t.etapes : []).slice(0, 4).map((e) => String(e).slice(0, 40))
        }));
      }
      return sortie;
    }
    let reglages = valider(stockage.lire(CLE));
    let vitesse = 60;   // secondes de robot par seconde réelle
    let e = null;

    // Les tâches telles que l'écran les montrera (sans accent, jamais vides).
    function taches() {
      const liste = reglages.taches
        .map((t) => ({ titre: propre(t.titre, 11), importante: t.importante, etapes: t.etapes.map((x) => propre(x, 16)).filter(Boolean) }))
        .filter((t) => t.titre && t.etapes.length);
      return liste.length ? liste : DEFAUT.taches.map((t) => ({ titre: t.titre, importante: t.importante, etapes: t.etapes }));
    }
    let T = taches();

    function recommencer() {
      T = taches();
      e = { mode: "choix", mem: "choix", fait: T.map(() => false), tache: 0, etape: 0, idee: 0, t: 0, reel: 0, debut: 0, debutRappel: 0, dernierRappel: 0, bravo: -1, note: "Le robot attend. Appuie sur OK, ou sur MINUTEUR pour te concentrer." };
    }
    const ms = (min) => min * 60000;
    function suivante(depart) {
      for (let i = 1; i <= T.length; i++) { const k = (depart + i) % T.length; if (!e.fait[k]) return k; }
      return -1;
    }
    function changer(n) {
      if (n < 0) { e.mode = "termine"; e.note = "Toutes les tâches sont faites. Le buzzer joue une note."; }
      else { e.tache = n; e.etape = 0; }
    }
    function etapeSuivante() {
      e.etape++;
      if (e.etape >= T[e.tache].etapes.length) {
        e.fait[e.tache] = true;
        e.bravo = e.reel + 2000;
        e.note = "Tâche terminée : bravo ! Le buzzer joue une note aiguë.";
        changer(suivante(e.tache));
      } else {
        e.note = "Étape suivante. Une seule instruction à la fois.";
      }
    }
    function presser(b) {
      if (e.mode === "rappel") {
        if (b === "ok") {
          e.debut += e.t - e.debutRappel;
          e.mode = e.mem;
          const imp = T.findIndex((t, i) => !e.fait[i] && t.importante);
          if (imp >= 0 && imp !== e.tache) { changer(imp); e.note = "Rappel vu. Le robot te montre une tâche importante."; }
          else e.note = "Rappel vu. On continue.";
        }
      } else if (e.mode === "termine") {
        if (b === "min" || b === "ok") recommencer();
      } else {
        if (b === "ok" && e.mode !== "pause") etapeSuivante();
        if (b === "autre" && e.mode !== "pause") { changer(suivante(e.tache)); if (e.mode !== "termine") e.note = "Une autre tâche. Tu peux y revenir plus tard."; }
        if (b === "min") {
          if (e.mode === "choix") { e.mode = "concentration"; e.debut = e.t; e.note = "Minuteur lancé. La lumière verte reste allumée."; }
          else { e.mode = "choix"; e.note = "Minuteur arrêté."; }
        }
      }
      rendre();
    }
    function avancer() {
      e.reel += 100;
      e.t += 100 * vitesse;
      if (e.mode === "concentration" && e.t - e.debut >= ms(reglages.focus)) {
        e.mode = "pause"; e.debut = e.t; e.idee = (e.idee + 1) % IDEES.length;
        e.note = "C'est la pause ! La lumière bleue s'allume et le buzzer joue une longue note.";
      } else if (e.mode === "pause" && e.t - e.debut >= ms(reglages.pause)) {
        e.mode = "choix"; e.note = "Pause terminée. Prêt pour une nouvelle période ?";
      }
      if (reglages.rappelMin > 0 && e.mode !== "rappel" && e.mode !== "termine" && e.t - e.dernierRappel >= ms(reglages.rappelMin)) {
        e.mem = e.mode; e.mode = "rappel"; e.debutRappel = e.t; e.dernierRappel = e.t;
        e.note = "Rappel : la lumière rouge clignote et le buzzer sonne. Appuie sur OK.";
      }
      rendre();
    }
    function lignes() {
      const t = T[e.tache];
      const total = t.etapes.length;
      if (e.mode === "termine") return ["Bravo !", "Tout est fait"];
      if (e.mode === "rappel") return ["RAPPEL !", propre(reglages.rappelTexte, 16)];
      if (e.reel < e.bravo) return ["Bravo !", "Tache terminee"];
      if (e.mode === "concentration" || e.mode === "pause") {
        const duree = ms(e.mode === "concentration" ? reglages.focus : reglages.pause);
        const reste = Math.max(0, Math.floor((duree - (e.t - e.debut)) / 1000));
        return e.mode === "concentration"
          ? ["FOCUS " + mmss(reste) + "  " + (e.etape + 1) + "/" + total, t.etapes[e.etape]]
          : ["PAUSE " + mmss(reste), IDEES[e.idee]];
      }
      return [t.titre.padEnd(11).slice(0, 11) + " " + (e.etape + 1) + "/" + total, t.etapes[e.etape]];
    }

    racineFocus.innerHTML =
      '<div class="lb-corps"><div class="lb-scene">' +
        '<div class="lb-lumieres" aria-hidden="true"><span class="lb-led lb-verte" data-led="concentration"></span><span class="lb-led lb-bleue" data-led="pause"></span><span class="lb-led lb-rouge" data-led="rappel"></span></div>' +
        '<div class="lb-ecran" role="img" aria-label="Écran du robot"><div data-l0></div><div data-l1></div></div>' +
        '<div class="lb-barre" aria-hidden="true"><span data-barre></span></div>' +
        '<div class="lb-ligne"><button type="button" class="lb-fort" data-b="ok">OK</button><button type="button" data-b="min">MINUTEUR</button><button type="button" data-b="autre">AUTRE</button></div>' +
        '<p class="lb-message" aria-live="polite" data-note></p>' +
      '</div><div>' +
        '<ul class="lb-journee" data-liste></ul>' +
        '<div class="lb-ligne"><label>Vitesse du temps <select data-vitesse><option value="60">1 seconde = 1 minute</option><option value="300">1 seconde = 5 minutes</option><option value="1">Temps réel</option></select></label></div>' +
        '<div class="lb-ligne"><button type="button" data-action="rappel">Déclencher le rappel</button><button type="button" data-action="reset">Tout recommencer</button></div>' +
      '</div></div>' +
      '<details class="lb-editeur" open><summary>Personnalise ton FocusBot</summary>' +
        '<div class="lb-reglages">' +
          '<label>Minutes de concentration<input type="number" min="1" max="90" data-r="focus"></label>' +
          '<label>Minutes de pause<input type="number" min="1" max="30" data-r="pause"></label>' +
          '<label>Rappel toutes les (minutes, 0 = aucun)<input type="number" min="0" max="240" data-r="rappelMin"></label>' +
          '<label>Texte du rappel<input type="text" maxlength="16" data-r="rappelTexte"></label>' +
        '</div><div data-taches></div>' +
        '<div class="lb-ligne"><button type="button" data-action="ajouter">Ajouter une tâche</button></div>' +
        '<h3>Ton bloc pour le programme</h3>' +
        '<p>Copie ce bloc, puis colle-le dans le logiciel Arduino, entre les lignes <code>DEBUT</code> et <code>FIN</code>.</p>' +
        '<textarea readonly aria-label="Bloc à copier dans le programme" data-code></textarea>' +
        '<div class="lb-ligne"><button type="button" class="lb-fort" data-action="copier">Copier le bloc</button><span aria-live="polite" data-copie></span></div>' +
      '</details>';

    const l0 = $("[data-l0]", racineFocus), l1 = $("[data-l1]", racineFocus);
    function rendre() {
      const [a, b] = lignes();
      texte(l0, cadrer(a)); texte(l1, cadrer(b));
      attribut($(".lb-ecran", racineFocus), "aria-label", "Écran du robot : " + a.trim() + ", " + b.trim());
      racineFocus.dataset.etat = e.mode;
      $$("[data-led]", racineFocus).forEach((d) => d.classList.toggle("lb-allume", d.dataset.led === e.mode));
      const duree = e.mode === "concentration" ? ms(reglages.focus) : e.mode === "pause" ? ms(reglages.pause) : 0;
      $("[data-barre]", racineFocus).style.width = duree ? Math.min(100, ((e.t - e.debut) / duree) * 100) + "%" : "0%";
      texte($("[data-note]", racineFocus), e.note);
      const liste = $("[data-liste]", racineFocus);
      const html = T.map((t, i) =>
        '<li class="' + (i === e.tache && e.mode !== "termine" ? "lb-active" : "") + '"><b>' + (e.fait[i] ? "✔" : i === e.tache ? "▶" : "·") + "</b> " + esc(t.titre) +
        (t.importante ? ' <span title="Importante">★</span>' : "") + "<span>" + (e.fait[i] ? "fait" : t.etapes.length + " étape" + (t.etapes.length > 1 ? "s" : "")) + "</span></li>").join("");
      if (liste.dataset.h !== html) { liste.dataset.h = html; liste.innerHTML = html; }
    }

    function dessinerTaches() {
      $("[data-taches]", racineFocus).innerHTML = reglages.taches.map((t, i) =>
        '<fieldset class="lb-activite"><legend>Tâche ' + (i + 1) + "</legend>" +
        '<div class="lb-reglages"><label>Titre (11 lettres)<input type="text" maxlength="11" data-t="' + i + '" data-champ="titre" value="' + esc(t.titre) + '"></label>' +
        '<label><input type="checkbox" data-t="' + i + '" data-champ="importante"' + (t.importante ? " checked" : "") + "> Importante : le robot te la rappelle</label></div>" +
        '<div class="lb-etapes">' + [0, 1, 2, 3].map((k) => '<label>Étape ' + (k + 1) + '<input type="text" maxlength="16" data-t="' + i + '" data-e="' + k + '" value="' + esc(t.etapes[k] || "") + '"></label>').join("") + "</div>" +
        (reglages.taches.length > 1 ? '<button type="button" data-supprimer="' + i + '">Supprimer cette tâche</button>' : "") + "</fieldset>").join("");
      $("[data-action=ajouter]", racineFocus).disabled = reglages.taches.length >= MAX_TACHES;
    }
    function ecrireCode() {
      const lst = T.map((t) => '  {"' + c(t.titre) + '", ' + (t.importante ? "true" : "false") + ", {" + t.etapes.map((x) => '"' + c(x) + '"').join(", ") + "}},").join("\n");
      $("[data-code]", racineFocus).value =
        "// ===== DEBUT : tes réglages. Remplace ce bloc par celui du site. =====\n" +
        "const int FOCUS_MINUTES = " + reglages.focus + ";       // durée d'une période de concentration\n" +
        "const int PAUSE_MINUTES = " + reglages.pause + ";        // durée d'une pause\n" +
        "const int RAPPEL_MINUTES = " + reglages.rappelMin + ";      // 0 pour ne pas avoir de rappel\n" +
        'const char RAPPEL_TEXTE[] = "' + c(propre(reglages.rappelTexte, 16)) + '";\n\n' +
        "const Tache PROGRAMME[] = {\n" + lst + "\n};\n" +
        "// ===== FIN : tes réglages =====";
    }
    function sauver() { stockage.ecrire(CLE, reglages); }
    function toutMettreAJour(redessiner) {
      sauver();
      recommencer();
      if (redessiner) dessinerTaches();
      ecrireCode();
      rendre();
    }

    racineFocus.addEventListener("click", (ev) => {
      const b = ev.target.closest("button");
      if (!b || !racineFocus.contains(b)) return;
      if (b.dataset.b) presser(b.dataset.b);
      else if (b.dataset.action === "rappel") { e.dernierRappel = e.t - ms(reglages.rappelMin || 1); avancer(); }
      else if (b.dataset.action === "reset") { recommencer(); rendre(); }
      else if (b.dataset.action === "ajouter") { reglages.taches.push({ titre: "Nouvelle", importante: false, etapes: ["Premiere etape"] }); toutMettreAJour(true); }
      else if (b.dataset.supprimer !== undefined) { reglages.taches.splice(Number(b.dataset.supprimer), 1); toutMettreAJour(true); }
    });
    racineFocus.addEventListener("input", (ev) => {
      const el = ev.target;
      if (el.dataset.r) {
        reglages[el.dataset.r] = el.type === "number" ? entier(el.value, Number(el.min), Number(el.max), DEFAUT[el.dataset.r]) : el.value;
      } else if (el.dataset.t !== undefined) {
        const t = reglages.taches[Number(el.dataset.t)];
        if (el.dataset.e !== undefined) t.etapes[Number(el.dataset.e)] = el.value;
        else if (el.dataset.champ === "importante") t.importante = el.checked;
        else t.titre = el.value;
        t.etapes = [0, 1, 2, 3].map((k) => t.etapes[k] || "");
      } else return;
      sauver(); recommencer(); ecrireCode(); rendre();
    });
    $("[data-vitesse]", racineFocus).addEventListener("change", (ev) => { vitesse = Number(ev.target.value); });
    boutonCopier($("[data-action=copier]", racineFocus), $("[data-code]", racineFocus), $("[data-copie]", racineFocus));

    recommencer();
    $$("[data-r]", racineFocus).forEach((el) => { el.value = reglages[el.dataset.r]; });
    dessinerTaches();
    ecrireCode();
    rendre();
    setInterval(avancer, 100);
  }

  /* ---------- GreenBot ---------- */
  const racineVert = document.getElementById("greenbot");
  if (racineVert) {
    const CLE = "robot:labo:greenbot";
    const PLANTES = {
      basilic: { nom: "Basilic", hMin: 40, hMax: 75, lMin: 30, lMax: 85 },
      menthe: { nom: "Menthe", hMin: 50, hMax: 80, lMin: 35, lMax: 85 },
      fougere: { nom: "Fougere", hMin: 55, hMax: 85, lMin: 15, lMax: 50 },
      cactus: { nom: "Cactus", hMin: 10, hMax: 35, lMin: 60, lMax: 100 },
      succulente: { nom: "Succulente", hMin: 15, hMax: 40, lMin: 50, lMax: 95 }
    };
    const ENTRETIEN = ["Tourne le pot", "Retire feuilles", "Un peu d'engrais", "Essuie feuilles"];
    const DEFAUT = { plante: "basilic", nom: "Basilic", hMin: 40, hMax: 75, lMin: 30, lMax: 85, heures: 24 };
    function valider(r) {
      const s = copie(DEFAUT);
      if (!r || typeof r !== "object") return s;
      s.plante = PLANTES[r.plante] ? r.plante : (r.plante === "perso" ? "perso" : "basilic");
      s.nom = typeof r.nom === "string" ? r.nom.slice(0, 16) : s.nom;
      s.hMin = entier(r.hMin, 0, 100, 40); s.hMax = entier(r.hMax, 0, 100, 75);
      s.lMin = entier(r.lMin, 0, 100, 30); s.lMax = entier(r.lMax, 0, 100, 85);
      s.heures = entier(r.heures, 1, 168, 24);
      return s;
    }
    let reglages = valider(stockage.lire(CLE));
    const e = { h: 55, l: 60, ecran: 0, rappel: false, merci: false, conseil: 0, reel: 0, merciJusqua: 0 };
    const brutH = () => Math.round(560 + (270 - 560) * e.h / 100);
    const brutL = () => Math.round(50 + (900 - 50) * e.l / 100);
    const etatH = () => e.h < reglages.hMin ? "sec" : e.h > reglages.hMax ? "humide" : "ok";
    const etatL = () => e.l < reglages.lMin ? "sombre" : e.l > reglages.lMax ? "clair" : "ok";
    const toutVaBien = () => etatH() === "ok" && etatL() === "ok";
    function conseil() {
      if (etatH() === "sec") return "Arrose un peu";
      if (etatH() === "humide") return "Laisse secher";
      if (etatL() === "sombre") return "Va pres fenetre";
      if (etatL() === "clair") return "Mets a l'ombre";
      return ENTRETIEN[e.conseil % ENTRETIEN.length];
    }
    const explication = () => {
      if (etatH() === "sec") return "La terre est trop sèche : la lumière rouge clignote et le buzzer fait un bip. Tu peux arroser un peu.";
      if (etatH() === "humide") return "La terre est très humide : la lumière jaune s'allume. Attends avant d'arroser de nouveau.";
      if (etatL() === "sombre") return "Il manque de lumière : la lumière jaune s'allume. Rapproche la plante d'une fenêtre.";
      if (etatL() === "clair") return "Il y a beaucoup de soleil : la lumière jaune s'allume. Éloigne un peu la plante.";
      return "Tout va bien : la lumière verte est allumée.";
    };
    function lignes() {
      if (e.reel < e.merciJusqua) return ["Merci !", "Plante verifiee"];
      if (e.rappel) return ["Rappel !", "Verifie plantes"];
      if (e.ecran === 0) return [propre(reglages.nom, 16), "Sol" + String(e.h).padStart(3) + "% Lum" + String(e.l).padStart(3) + "%"];
      if (e.ecran === 1) return ["Conseil :", conseil()];
      return ["Sol  A0 : " + String(brutH()).padStart(4), "Lum  A1 : " + String(brutL()).padStart(4)];
    }

    racineVert.innerHTML =
      '<div class="lb-corps"><div class="lb-scene">' +
        '<div class="lb-lumieres" aria-hidden="true"><span class="lb-led lb-verte" data-led="v"></span><span class="lb-led lb-jaune" data-led="j"></span><span class="lb-led lb-rouge" data-led="r"></span></div>' +
        '<div class="lb-ecran" role="img" aria-label="Écran du robot"><div data-l0></div><div data-l1></div></div>' +
        '<div class="lb-ligne"><button type="button" class="lb-fort" data-b="conseil">CONSEIL</button><button type="button" data-b="verifie">VÉRIFIÉ</button></div>' +
        '<p class="lb-message" aria-live="polite" data-note></p>' +
      '</div><div>' +
        '<label>Humidité de la terre : <b data-vh></b> %<input type="range" min="0" max="100" value="' + e.h + '" data-s="h"></label>' +
        '<label>Lumière reçue : <b data-vl></b> %<input type="range" min="0" max="100" value="' + e.l + '" data-s="l"></label>' +
        '<p class="lb-astuce">Déplace les curseurs : c\'est comme enfoncer le capteur dans la terre ou approcher la photorésistance d\'une lampe.</p>' +
        '<div class="lb-ligne"><button type="button" data-action="rappel">Simuler : j\'ai oublié ma plante</button></div>' +
      '</div></div>' +
      '<details class="lb-editeur" open><summary>Choisis et règle ta plante</summary>' +
        '<div class="lb-reglages">' +
          '<label>Ta plante<select data-plante>' + Object.keys(PLANTES).map((k) => '<option value="' + k + '">' + PLANTES[k].nom + "</option>").join("") + '<option value="perso">Autre (je règle moi-même)</option></select></label>' +
          '<label>Nom affiché<input type="text" maxlength="16" data-r="nom"></label>' +
          '<label>Terre trop sèche sous (%)<input type="number" min="0" max="100" data-r="hMin"></label>' +
          '<label>Terre trop humide au dessus (%)<input type="number" min="0" max="100" data-r="hMax"></label>' +
          '<label>Trop sombre sous (%)<input type="number" min="0" max="100" data-r="lMin"></label>' +
          '<label>Trop de soleil au dessus (%)<input type="number" min="0" max="100" data-r="lMax"></label>' +
          '<label>Vérifier toutes les (heures)<input type="number" min="1" max="168" data-r="heures"></label>' +
        '</div>' +
        '<p class="lb-astuce">Ce sont des repères. Chaque plante est différente : lis l\'étiquette de la tienne ou demande conseil dans une jardinerie.</p>' +
        '<h3>Ton bloc pour le programme</h3>' +
        '<p>Copie ce bloc, puis colle-le dans le logiciel Arduino, entre les lignes <code>DEBUT</code> et <code>FIN</code>.</p>' +
        '<textarea readonly aria-label="Bloc à copier dans le programme" data-code></textarea>' +
        '<div class="lb-ligne"><button type="button" class="lb-fort" data-action="copier">Copier le bloc</button><span aria-live="polite" data-copie></span></div>' +
      '</details>';

    const l0 = $("[data-l0]", racineVert), l1 = $("[data-l1]", racineVert);
    function rendre() {
      const [a, b] = lignes();
      texte(l0, cadrer(a)); texte(l1, cadrer(b));
      attribut($(".lb-ecran", racineVert), "aria-label", "Écran du robot : " + a.trim() + ", " + b.trim());
      const clignote = Math.floor(e.reel / 300) % 2 === 0;
      const rouge = !e.rappel && etatH() === "sec";
      const jaune = e.rappel ? clignote : (!toutVaBien() && etatH() !== "sec");
      $("[data-led=v]", racineVert).classList.toggle("lb-allume", !e.rappel && toutVaBien());
      $("[data-led=j]", racineVert).classList.toggle("lb-allume", jaune);
      $("[data-led=r]", racineVert).classList.toggle("lb-allume", rouge && clignote);
      texte($("[data-vh]", racineVert), String(e.h));
      texte($("[data-vl]", racineVert), String(e.l));
      texte($("[data-note]", racineVert), e.rappel ? "Rappel : la lumière jaune clignote et le buzzer sonne. Appuie sur VÉRIFIÉ." : explication());
    }
    function ecrireCode() {
      $("[data-code]", racineVert).value =
        "// ===== DEBUT : ta plante. Remplace ce bloc par celui du site. =====\n" +
        'const char PLANTE[] = "' + c(propre(reglages.nom, 16)) + '";   // 16 lettres au maximum, sans accent\n' +
        "const int HUMIDITE_MIN = " + reglages.hMin + ";       // en dessous, la terre est trop sèche (en %)\n" +
        "const int HUMIDITE_MAX = " + reglages.hMax + ";       // au dessus, la terre est trop humide (en %)\n" +
        "const int LUMIERE_MIN = " + reglages.lMin + ";        // en dessous, il manque de lumière (en %)\n" +
        "const int LUMIERE_MAX = " + reglages.lMax + ";        // au dessus, il y a trop de soleil (en %)\n" +
        "const int VERIF_HEURES = " + reglages.heures + ";       // le robot te demande de vérifier la plante toutes les " + reglages.heures + " h\n" +
        "// ===== FIN : ta plante =====";
    }
    function remplir() {
      $$("[data-r]", racineVert).forEach((el) => { el.value = reglages[el.dataset.r]; });
      $("[data-plante]", racineVert).value = reglages.plante;
    }

    racineVert.addEventListener("click", (ev) => {
      const b = ev.target.closest("button");
      if (!b || !racineVert.contains(b)) return;
      if (b.dataset.b === "conseil") {
        e.ecran = (e.ecran + 1) % 3;
        if (e.ecran === 1 && toutVaBien()) e.conseil++;
      } else if (b.dataset.b === "verifie") {
        e.rappel = false; e.merciJusqua = e.reel + 1500;
      } else if (b.dataset.action === "rappel") {
        e.rappel = true;
      }
      rendre();
    });
    racineVert.addEventListener("input", (ev) => {
      const el = ev.target;
      if (el.dataset.s) { e[el.dataset.s] = Number(el.value); rendre(); return; }
      if (el.dataset.plante !== undefined) {
        reglages.plante = el.value;
        const p = PLANTES[el.value];
        if (p) Object.assign(reglages, { nom: p.nom, hMin: p.hMin, hMax: p.hMax, lMin: p.lMin, lMax: p.lMax });
        remplir();
      } else if (el.dataset.r) {
        reglages[el.dataset.r] = el.type === "number" ? entier(el.value, Number(el.min), Number(el.max), DEFAUT[el.dataset.r]) : el.value;
        reglages.plante = "perso";
        $("[data-plante]", racineVert).value = "perso";
      } else return;
      stockage.ecrire(CLE, reglages); ecrireCode(); rendre();
    });
    boutonCopier($("[data-action=copier]", racineVert), $("[data-code]", racineVert), $("[data-copie]", racineVert));

    remplir();
    ecrireCode();
    rendre();
    setInterval(() => { e.reel += 100; rendre(); }, 100);
  }
})();
