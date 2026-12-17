(function () {
  "use strict";
  const CLE = "robot:labo:dailybot";
  const stockage = {
    lire() { try { return JSON.parse(localStorage.getItem(CLE)); } catch { return null; } },
    ecrire(v) { try { localStorage.setItem(CLE, JSON.stringify(v)); } catch { /* stockage bloqué */ } }
  };

  // Barre de progression de la fabrication : elle compte les cases cochées de la page.
  document.querySelectorAll("[data-lb-progression]").forEach((bloc) => {
    const cases = [...document.querySelectorAll(".task-list-item input[type=checkbox]")];
    const barre = bloc.querySelector("[role=progressbar]");
    const compter = () => {
      const n = cases.filter((c) => c.checked).length;
      bloc.querySelector("[data-lb-compte]").textContent = n + " étape" + (n > 1 ? "s" : "") + " sur " + cases.length + (n === cases.length ? " : ton DailyBot est terminé !" : "");
      barre.setAttribute("aria-valuemax", cases.length);
      barre.setAttribute("aria-valuenow", n);
      barre.firstElementChild.style.width = (cases.length ? n / cases.length * 100 : 0) + "%";
    };
    cases.forEach((c) => c.addEventListener("change", compter));
    compter();
  });

  const racine = document.getElementById("dailybot");
  if (!racine) return;

  // ---------- Réglages ----------
  const MAX = 6, REPORT = 5, DEBUT = 8 * 60, FIN = 20 * 60;
  const COULEURS = [["Jaune", "#f2b134"], ["Turquoise", "#5bbdb5"], ["Corail", "#ec8a74"], ["Bleu", "#8db4ea"], ["Vert", "#a3cf7a"]];
  const defaut = () => ({
    nom: "DailyBot", couleur: "#f2b134", habitude: "Boire de l'eau", minutes: 120,
    activites: [
      { heure: "07:30", titre: "Petit-déj", etapes: ["Mange un fruit", "Range ton bol", "Brosse tes dents", ""] },
      { heure: "08:00", titre: "Départ", etapes: ["Prends ton sac", "Prends tes clés", "Ferme la porte", ""] },
      { heure: "17:00", titre: "Devoirs", etapes: ["Ouvre ton agenda", "Fais le + dur", "Prépare ton sac", ""] },
      { heure: "18:30", titre: "Sport", etapes: ["Mets ta tenue", "Bouge 20 minutes", "Étire-toi", ""] },
      { heure: "21:00", titre: "Coucher", etapes: ["Pose l'écran", "Lis un peu", "Éteins la lampe", ""] }
    ]
  });
  const texteOk = (t) => typeof t === "string";
  function valide(r) {
    return r && texteOk(r.nom) && texteOk(r.habitude) && Number.isInteger(r.minutes) && COULEURS.some((c) => c[1] === r.couleur) &&
      Array.isArray(r.activites) && r.activites.length > 0 && r.activites.length <= MAX &&
      r.activites.every((a) => a && /^([01]\d|2[0-3]):[0-5]\d$/.test(a.heure) && texteOk(a.titre) && Array.isArray(a.etapes) && a.etapes.length === 4 && a.etapes.every(texteOk));
  }
  let reglages = stockage.lire();
  if (!valide(reglages)) reglages = defaut();

  // L'écran du robot ne connaît que les lettres simples, 16 par ligne.
  const simple = (t, n = 16) => t.replace(/œ/g, "oe").replace(/Œ/g, "Oe").replace(/æ/g, "ae").replace(/[’‘]/g, "'").replace(/["«»]/g, "'")
    .normalize("NFD").replace(/[^\x20-\x7d]|\\/g, "").trim().slice(0, n);
  const minutes = (h) => Number(h.slice(0, 2)) * 60 + Number(h.slice(3));
  const deux = (n) => String(n).padStart(2, "0");
  const heure = (m) => deux(Math.floor(m / 60) % 24) + ":" + deux(m % 60);

  // ---------- Construction de la page ----------
  function el(nom, attributs = {}, ...enfants) {
    const e = document.createElement(nom);
    for (const [k, v] of Object.entries(attributs)) {
      if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else if (v !== false && v !== null) e.setAttribute(k, v === true ? "" : v);
    }
    e.append(...enfants);
    return e;
  }
  const bouton = (texte, action, classe) => el("button", { type: "button", class: classe || null, onclick: action }, texte);

  const robot = racine.querySelector(".lb-robot");
  const lignes = [...robot.querySelectorAll("[data-ligne]")];
  const bras = robot.querySelector("[data-bras]");
  const bOk = bouton("OK", () => presser("ok"), "lb-fort");
  const bTard = bouton("PLUS TARD", () => presser("tard"));
  const bProg = bouton("PROG", () => presser("prog"));
  const horloge = el("p", { class: "lb-heure" });
  const message = el("p", { class: "lb-message", "aria-live": "polite" });
  const journee = el("ul", { class: "lb-journee", "aria-label": "Le programme de la journée" });
  const bSaut = bouton("Aller au prochain rappel", sauter, "lb-fort");
  const bTemps = bouton("Faire défiler le temps", () => defiler(!minuterie));
  const bSon = bouton("Son : non", () => {
    son = !son;
    bSon.textContent = "Son : " + (son ? "oui" : "non");
    bSon.setAttribute("aria-pressed", String(son));
    if (son) jouer([880]);
  });
  bSon.setAttribute("aria-pressed", "false");
  bTemps.setAttribute("aria-pressed", "false");
  const editeur = el("div");
  const code = el("textarea", { readonly: true, spellcheck: "false", "aria-label": "Le bloc de code Arduino de ta journée" });
  const copie = el("span", { role: "status" });

  const scene = el("div", { class: "lb-scene" }, robot, el("div", { class: "lb-ligne" }, bOk, bTard, bProg));
  racine.replaceChildren(
    el("div", { class: "lb-corps" }, scene,
      el("div", {}, horloge, message,
        el("div", { class: "lb-ligne" }, bSaut, bTemps, bouton("Recommencer la journée", () => nouveauJour()), bSon), journee)),
    el("h3", {}, "Imagine ton DailyBot"),
    el("p", {}, "Change ce que tu veux : le robot s'adapte aussitôt. Son écran affiche 16 lettres par ligne, sans accent. Tes réglages restent dans ton navigateur."),
    editeur,
    el("h3", {}, "Emporte ta journée dans le vrai robot"),
    el("p", {}, "Ce bloc remplace celui du programme Arduino. La page « Le fabriquer » t'explique où le coller."),
    code,
    el("div", { class: "lb-ligne" }, bouton("Copier le bloc", copier, "lb-fort"), copie)
  );
  robot.querySelectorAll("[data-bouton]").forEach((b) => b.addEventListener("click", () => presser(b.dataset.bouton)));

  // ---------- Le cerveau : mêmes règles que le programme Arduino ----------
  let programme, fait, rappelA, prochaineHabitude, maintenant, ecran, courante, etape, choisie;
  let minuterie = null, attente = null, retour = null, son = false, audio = null;

  function nouveauJour() {
    clearTimeout(attente); clearTimeout(retour);
    attente = null;
    defiler(false);
    programme = reglages.activites.map((a) => ({ a: minutes(a.heure), titre: simple(a.titre) || "Sans titre", etapes: a.etapes.map((e) => simple(e)).filter(Boolean) }));
    fait = programme.map(() => false);
    rappelA = programme.map((p) => p.a);
    maintenant = Math.max(0, Math.min(...rappelA) - 5);
    prochaineHabitude = Math.max(maintenant, DEBUT) + reglages.minutes;
    ecran = "accueil"; courante = 0; etape = 0; choisie = -1;
    dire("La journée commence. Appuie sur « Aller au prochain rappel » pour voir DailyBot au travail.");
    verifier();
    dessiner();
  }

  function verifier() {
    if (ecran === "rappel" && maintenant >= rappelA[courante] + 60) {
      ecran = "accueil";
      dire("Personne n'a répondu pendant une heure. DailyBot passe à la suite.");
    }
    if (ecran !== "accueil") return;
    const i = programme.findIndex((p, n) => !fait[n] && maintenant >= rappelA[n] && maintenant < rappelA[n] + 60);
    if (i >= 0) {
      courante = i; ecran = "rappel"; choisie = -1;
      dire("Rappel ! Les yeux clignotent, le buzzer sonne et le bras te salue. Appuie sur OK pour commencer, ou sur PLUS TARD pour gagner 5 minutes.");
      alerter();
    } else if (reglages.minutes > 0 && maintenant >= prochaineHabitude && maintenant < FIN) {
      ecran = "habitude"; choisie = -1;
      dire("DailyBot te rappelle ta petite habitude. Appuie sur OK quand c'est fait.");
      alerter();
    }
  }

  function suivante() {
    let t = -1;
    programme.forEach((p, i) => { if (!fait[i] && maintenant < rappelA[i] + 60 && (t < 0 || rappelA[i] < rappelA[t])) t = i; });
    return t;
  }

  function prochain() {
    const temps = rappelA.filter((r, i) => !fait[i] && r > maintenant && r < 1440);
    if (reglages.minutes > 0 && prochaineHabitude > maintenant && prochaineHabitude < FIN) temps.push(prochaineHabitude);
    return temps.length ? Math.min(...temps) : null;
  }

  function presser(b) {
    if (attente) return; // le robot est en train de parler
    if (b === "ok") {
      if (ecran === "accueil") {
        const i = choisie >= 0 ? choisie : suivante();
        if (i >= 0 && !fait[i]) { courante = i; commencer(); }
        else dire(i >= 0 ? "Cette activité est déjà faite." : "Il n'y a plus rien à faire aujourd'hui.");
      } else if (ecran === "rappel") commencer();
      else if (ecran === "guide") {
        etape++;
        jouer([880]);
        if (etape >= programme[courante].etapes.length) terminer();
        else dire("Étape suivante. DailyBot n'en montre qu'une à la fois, pour t'aider à rester concentré.");
      } else {
        prochaineHabitude = maintenant + reglages.minutes;
        feliciter("Bonne habitude", "Bravo ! Le prochain rappel de cette habitude est dans " + reglages.minutes + " minutes.");
      }
    } else if (b === "tard") {
      if (ecran === "accueil") { dire("Le bouton PLUS TARD sert pendant un rappel ou une activité."); return; }
      if (ecran === "habitude") prochaineHabitude = maintenant + REPORT;
      else rappelA[courante] = maintenant + REPORT;
      annoncer("D'accord !", "A tout a l'heure", "C'est noté. DailyBot te le rappellera dans 5 minutes.");
    } else if (ecran === "accueil") {
      choisie = (choisie + 1) % programme.length;
      dire("Chaque appui sur PROG montre une autre activité. Avec OK, tu peux la commencer tout de suite.");
      clearTimeout(retour);
      retour = setTimeout(() => { choisie = -1; dessiner(); }, 6000);
    } else dire("Le bouton PROG marche depuis l'écran d'accueil. Termine d'abord avec OK ou PLUS TARD.");
    dessiner();
  }

  function commencer() {
    etape = 0; ecran = "guide"; choisie = -1;
    dire("DailyBot te guide. Fais ce qui est écrit, puis appuie sur OK.");
    if (!programme[courante].etapes.length) terminer();
  }
  function terminer() {
    fait[courante] = true;
    feliciter(programme[courante].titre, "Activité terminée ! DailyBot joue une petite musique et te salue.");
  }
  function feliciter(bas, explication) {
    annoncer("Bravo !", bas, explication);
    jouer([523, 659, 784, 1047]);
    saluer();
  }
  function annoncer(haut, bas, explication) {
    dire(explication);
    ecran = "message";
    ecrire(haut, bas);
    attente = setTimeout(() => { attente = null; ecran = "accueil"; verifier(); dessiner(); }, 1800);
  }

  // ---------- Le temps ----------
  function sauter() {
    if (attente) return;
    const p = prochain();
    if (p === null) { nouveauJour(); return; }
    maintenant = p;
    if (ecran === "guide") ecran = "accueil";
    verifier();
    dessiner();
  }
  function defiler(oui) {
    clearInterval(minuterie);
    minuterie = oui ? setInterval(() => {
      if (attente || ecran !== "accueil") return; // le temps attend ta réponse
      if (maintenant >= 1439) { defiler(false); dire("La journée est finie. Demain, tout recommence."); return; }
      maintenant++;
      verifier();
      dessiner();
    }, 100) : null;
    bTemps.textContent = oui ? "Arrêter le temps" : "Faire défiler le temps";
    bTemps.setAttribute("aria-pressed", String(Boolean(oui)));
  }

  // ---------- Écran, son, bras ----------
  const dire = (t) => { message.textContent = t; };
  const ecrire = (...textes) => lignes.forEach((l, i) => { l.textContent = textes[i].slice(0, 16).padEnd(16).replace(/ /g, "\u00a0"); });
  function saluer() {
    bras.classList.remove("lb-salue");
    void bras.getBoundingClientRect();
    bras.classList.add("lb-salue");
  }
  function alerter() { jouer([660, 880]); saluer(); }
  function jouer(notes) {
    if (!son) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      notes.forEach((f, i) => {
        const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * 0.16;
        o.type = "square"; o.frequency.value = f; g.gain.value = 0.04;
        o.connect(g).connect(audio.destination); o.start(t); o.stop(t + 0.13);
      });
    } catch { /* pas de son sur cet appareil */ }
  }

  function dessiner() {
    racine.dataset.etat = ecran;
    robot.querySelector("[data-corps]").setAttribute("fill", reglages.couleur);
    horloge.textContent = heure(maintenant);
    const n = programme.length;
    if (ecran === "rappel") ecrire("C'est l'heure !", programme[courante].titre);
    else if (ecran === "guide") ecrire("Etape " + (etape + 1) + "/" + programme[courante].etapes.length, programme[courante].etapes[etape]);
    else if (ecran === "habitude") ecrire("Petite habitude", simple(reglages.habitude));
    else if (ecran === "accueil" && choisie >= 0) ecrire(heure(programme[choisie].a) + " " + (choisie + 1) + "/" + n + (fait[choisie] ? " fait" : ""), programme[choisie].titre);
    else if (ecran === "accueil") {
      const i = suivante();
      ecrire(heure(maintenant) + "  " + fait.filter(Boolean).length + "/" + n + " faits", i >= 0 ? heure(rappelA[i]) + " " + programme[i].titre : "Journee finie !");
    }
    const active = ecran === "rappel" || ecran === "guide" ? courante : choisie;
    journee.replaceChildren(...programme.map((p, i) => {
      const etat = fait[i] ? "✔ Fait" : i === active ? "En cours" : maintenant >= rappelA[i] + 60 ? "Passé" : rappelA[i] !== p.a ? "Reporté à " + heure(rappelA[i]) : "À venir";
      return el("li", { class: i === active ? "lb-active" : null }, el("b", {}, heure(p.a)), p.titre, el("span", {}, etat));
    }));
    bSaut.textContent = prochain() === null ? "Passer au lendemain" : "Aller au prochain rappel";
  }

  // ---------- Éditeur ----------
  function champ(nom, attributs, valeur, changer) {
    const i = el("input", { type: "text", ...attributs });
    i.value = valeur;
    i.addEventListener("change", () => { if (changer(i.value) === false) return; enregistrer(); });
    return el("label", {}, nom, i);
  }
  function liste(nom, choix, valeur, changer) {
    const s = el("select", {}, ...choix.map(([t, v]) => el("option", { value: v }, t)));
    s.value = String(valeur);
    s.addEventListener("change", () => { changer(s.value); enregistrer(); });
    return el("label", {}, nom, s);
  }
  function dessinerEditeur() {
    const r = reglages;
    const durees = [["Jamais", 0], ["Toutes les 30 min", 30], ["Toutes les heures", 60], ["Toutes les 2 heures", 120], ["Toutes les 3 heures", 180]];
    if (!durees.some((d) => d[1] === r.minutes)) r.minutes = 120;
    const ajouter = bouton("Ajouter une activité", () => {
      r.activites.push({ heure: "12:00", titre: "Nouvelle", etapes: ["", "", "", ""] });
      enregistrer(); dessinerEditeur();
      const tous = editeur.querySelectorAll(".lb-activite");
      tous[tous.length - 1].querySelector("input").focus();
    });
    ajouter.disabled = r.activites.length >= MAX;
    editeur.replaceChildren(
      el("div", { class: "lb-reglages" },
        champ("Son nom (8 lettres)", { maxlength: 8 }, r.nom, (v) => { r.nom = v; }),
        liste("Sa couleur", COULEURS, r.couleur, (v) => { r.couleur = v; }),
        champ("Une petite habitude", { maxlength: 16 }, r.habitude, (v) => { r.habitude = v; }),
        liste("La rappeler", durees, r.minutes, (v) => { r.minutes = Number(v); })),
      ...r.activites.map((a, i) => {
        const retirer = bouton("Retirer cette activité", () => { r.activites.splice(i, 1); enregistrer(); dessinerEditeur(); ajouterFocus(); });
        retirer.disabled = r.activites.length === 1;
        return el("fieldset", { class: "lb-activite" }, el("legend", {}, "Activité " + (i + 1)),
          el("div", { class: "lb-reglages" },
            champ("Heure", { type: "time", required: true }, a.heure, (v) => { if (!/^\d\d:\d\d$/.test(v)) return false; a.heure = v; }),
            // 10 lettres : à l'accueil, l'heure occupe le début de la ligne
            champ("Nom (10 lettres)", { maxlength: 10 }, a.titre, (v) => { a.titre = v; })),
          el("div", { class: "lb-etapes" }, ...a.etapes.map((e, n) => champ("Étape " + (n + 1), { maxlength: 16 }, e, (v) => { a.etapes[n] = v; }))),
          retirer);
      }),
      el("div", { class: "lb-ligne" }, ajouter, bouton("Revenir à l'exemple", () => {
        if (!window.confirm("Effacer tes réglages et revenir à l'exemple ?")) return;
        reglages = defaut(); enregistrer(); dessinerEditeur();
      })));
    function ajouterFocus() { editeur.querySelector(".lb-activite input").focus(); }
  }
  function enregistrer() {
    stockage.ecrire(reglages);
    nouveauJour();
    ecrireCode();
  }

  // ---------- Code Arduino ----------
  function ecrireCode() {
    const c = (t) => '"' + t + '"';
    code.value = [
      "// ===== DEBUT : ta journée. Remplace ce bloc par celui du site. =====",
      "const char NOM[] = " + c(simple(reglages.nom, 8) || "DailyBot") + ";",
      "const char HABITUDE[] = " + c(simple(reglages.habitude)) + ";",
      "const int HABITUDE_MINUTES = " + reglages.minutes + ";  // 0 pour ne pas avoir d'habitude",
      "",
      "const Activite PROGRAMME[] = {",
      ...programme.map((p) => "  {" + Math.floor(p.a / 60) + ", " + p.a % 60 + ", " + c(p.titre) + ", {" + p.etapes.map(c).join(", ") + "}},"),
      "};",
      "// ===== FIN : ta journée ====="
    ].join("\n");
  }
  async function copier() {
    try { await navigator.clipboard.writeText(code.value); copie.textContent = "Copié !"; }
    catch { code.focus(); code.select(); copie.textContent = "Le bloc est sélectionné : copie-le avec Ctrl + C."; }
  }

  nouveauJour();
  dessinerEditeur();
  ecrireCode();
})();
