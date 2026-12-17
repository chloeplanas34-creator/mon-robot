/* Atelier virtuel : monter, câbler, allumer et faire rouler le robot.
   Les numéros de broches et les règles de conduite suivent arduino/04_robot/04_robot.ino. */
(function () {
  "use strict";
  const racine = document.getElementById("atelier");
  if (!racine) return;

  const PHOTOS = racine.dataset.photos;
  const NS = "http://www.w3.org/2000/svg";
  const CLE = "robot:atelier";

  /* ---------- Outils ---------- */
  function svg(nom, attributs = {}, parent, texte) {
    const el = document.createElementNS(NS, nom);
    for (const [k, v] of Object.entries(attributs)) el.setAttribute(k, v);
    if (texte !== undefined) el.textContent = texte;
    if (parent) parent.append(el);
    return el;
  }
  function html(nom, attributs = {}, ...enfants) {
    const el = document.createElement(nom);
    for (const [k, v] of Object.entries(attributs)) {
      if (k === "onclick") el.addEventListener("click", v);
      else if (v !== false && v !== undefined) el.setAttribute(k, v === true ? "" : v);
    }
    el.append(...enfants);
    return el;
  }

  /* ---------- Les pièces ---------- */
  const PIECES = [
    { id: "moteurG", nom: "Moteur gauche", photo: "moteur-seul", type: "moteur", zone: [190, 375, 110, 320],
      pourquoi: "Il fera tourner la roue gauche. Ses languettes regardent vers l'avant, ses fils seront faciles à atteindre." },
    { id: "moteurD", nom: "Moteur droit", photo: "moteur-seul", type: "moteur", zone: [800, 375, 110, 320],
      pourquoi: "Il doit être bien en face du moteur gauche, sinon le robot roulera de travers." },
    { id: "roueG", nom: "Roue gauche", photo: "roue-seule", type: "roue", zone: [50, 505, 105, 240], avant: "moteurG",
      pourquoi: "Elle s'emboîte sur l'axe blanc du moteur. On pousse bien droit." },
    { id: "roueD", nom: "Roue droite", photo: "roue-seule", type: "roue", zone: [945, 505, 105, 240], avant: "moteurD",
      pourquoi: "Même geste que pour la roue gauche." },
    { id: "bille", nom: "Roue folle", photo: "roue-bille", type: "bille", zone: [490, 240, 120, 90],
      pourquoi: "Elle se fixe sous la plaque, à l'avant. C'est le troisième point d'appui du robot." },
    { id: "l298n", nom: "Module L298N", photo: "l298n", type: "l298n", zone: [395, 365, 310, 345],
      pourquoi: "On le place entre les deux moteurs : les fils seront courts." },
    { id: "uno", nom: "Carte Arduino Uno", photo: "uno-dessus", type: "uno", zone: [267, 900, 500, 357],
      pourquoi: "La prise USB doit rester accessible, pour envoyer le programme." },
    { id: "piles", nom: "Boîtier de piles (vide)", photo: "boitier-seul", type: "piles", zone: [330, 1335, 240, 195],
      pourquoi: "Il est lourd : placé à l'arrière et au centre, il stabilise le robot. Il reste vide pour l'instant." },
    { id: "capteur", nom: "Capteur HC-SR04", photo: "hc-sr04-face", type: "capteur", zone: [430, 40, 240, 145],
      pourquoi: "Tout à l'avant, rien ne doit le gêner. Ce sont les « yeux » du robot." }
  ];
  const piece = (id) => PIECES.find((p) => p.id === id);

  /* ---------- Les bornes : b = point réel sur la photo, x/y = étiquette ---------- */
  const L = (x, y) => { // photo du L298N, redressée de 5,4°
    const k = 0.3125, dx = x * k - 150, dy = y * k - 166.5, c = 0.9956, s = 0.0941;
    return [400 + 150 + dx * c + dy * s, 370 + 166.5 - dx * s + dy * c];
  };
  const U = (x, y) => [267 + 0.52 * x, 900 + 0.52 * y]; // photo de l'Arduino
  const C = (x) => [430 + x * 0.25, 178];               // photo du capteur
  const BORNES = {
    VCC: { t: "VCC", x: 463, y: 215, b: C(424), v: "bas", p: "capteur", nom: "VCC du capteur" },
    TRIG: { t: "Trig", x: 521, y: 215, b: C(474), v: "bas", p: "capteur", nom: "Trig du capteur" },
    ECHO: { t: "Echo", x: 579, y: 215, b: C(521), v: "bas", p: "capteur", nom: "Echo du capteur" },
    SGND: { t: "GND", x: 637, y: 215, b: C(570), v: "bas", p: "capteur", nom: "GND du capteur" },
    G1: { t: "1", x: 215, y: 350, b: [222, 405], v: "bas", p: "moteurG", nom: "languette 1 du moteur gauche" },
    G2: { t: "2", x: 275, y: 350, b: [268, 405], v: "bas", p: "moteurG", nom: "languette 2 du moteur gauche" },
    D1: { t: "1", x: 825, y: 350, b: [832, 405], v: "bas", p: "moteurD", nom: "languette 1 du moteur droit" },
    D2: { t: "2", x: 885, y: 350, b: [878, 405], v: "bas", p: "moteurD", nom: "languette 2 du moteur droit" },
    OUT1: { t: "OUT1", x: 352, y: 545, b: L(80, 640), v: "gauche", p: "l298n", nom: "OUT1 du module" },
    OUT2: { t: "OUT2", x: 352, y: 605, b: L(75, 750), v: "gauche", p: "l298n", nom: "OUT2 du module" },
    OUT4: { t: "OUT4", x: 748, y: 545, b: L(855, 700), v: "droite", p: "l298n", nom: "OUT4 du module" },
    OUT3: { t: "OUT3", x: 748, y: 605, b: L(845, 810), v: "droite", p: "l298n", nom: "OUT3 du module" },
    L12: { t: "12V", x: 290, y: 755, b: L(165, 935), v: "bas", p: "l298n", nom: "12V du module" },
    LGND: { t: "GND", x: 350, y: 755, b: L(270, 945), v: "bas", p: "l298n", nom: "GND du module" },
    L5: { t: "5V", x: 410, y: 755, b: L(380, 960), v: "bas", p: "l298n", nom: "5V du module" },
    ENA: { t: "ENA", x: 475, y: 755, b: L(468, 985), v: "bas", p: "l298n", nom: "ENA du module" },
    IN1: { t: "IN1", x: 533, y: 755, b: L(540, 985), v: "bas", p: "l298n", nom: "IN1 du module" },
    IN2: { t: "IN2", x: 591, y: 755, b: L(590, 987), v: "bas", p: "l298n", nom: "IN2 du module" },
    IN3: { t: "IN3", x: 649, y: 755, b: L(645, 995), v: "bas", p: "l298n", nom: "IN3 du module" },
    IN4: { t: "IN4", x: 707, y: 755, b: L(700, 1000), v: "bas", p: "l298n", nom: "IN4 du module" },
    ENB: { t: "ENB", x: 765, y: 755, b: L(755, 1005), v: "bas", p: "l298n", nom: "ENB du module" },
    AGND: { t: "GND", x: 301, y: 862, b: U(433, 38), v: "haut", p: "uno", nom: "GND de la carte (en haut)" },
    A12: { t: "12", x: 359, y: 862, b: U(494, 38), v: "haut", p: "uno", nom: "broche 12 de la carte" },
    A11: { t: "11", x: 417, y: 862, b: U(525, 38), v: "haut", p: "uno", nom: "broche 11 de la carte" },
    A10: { t: "10", x: 475, y: 862, b: U(555, 38), v: "haut", p: "uno", nom: "broche 10 de la carte" },
    A9: { t: "9", x: 533, y: 862, b: U(585, 38), v: "haut", p: "uno", nom: "broche 9 de la carte" },
    A8: { t: "8", x: 591, y: 862, b: U(615, 38), v: "haut", p: "uno", nom: "broche 8 de la carte" },
    A7: { t: "7", x: 649, y: 862, b: U(663, 38), v: "haut", p: "uno", nom: "broche 7 de la carte" },
    A6: { t: "6", x: 707, y: 862, b: U(693, 38), v: "haut", p: "uno", nom: "broche 6 de la carte" },
    A5: { t: "5", x: 765, y: 862, b: U(724, 38), v: "haut", p: "uno", nom: "broche 5 de la carte" },
    A5V: { t: "5V", x: 560, y: 1300, b: U(573, 645), v: "bas", p: "uno", nom: "5V de la carte" },
    AGND2: { t: "GND", x: 620, y: 1300, b: U(605, 645), v: "bas", p: "uno", nom: "GND de la carte (en bas)" },
    JP: { t: "+", x: 215, y: 1170, b: U(90, 548), v: "gauche", p: "uno", nom: "+ de la fiche ronde" },
    JM: { t: "−", x: 215, y: 1225, b: U(90, 590), v: "gauche", p: "uno", nom: "− de la fiche ronde" },
    BP: { t: "+", x: 265, y: 1395, b: [345, 1395], v: "gauche", p: "piles", nom: "fil rouge (+) des piles" },
    BM: { t: "−", x: 265, y: 1455, b: [375, 1440], v: "gauche", p: "piles", nom: "fil noir (−) des piles" }
  };

  /* ---------- Les 18 fils du guide ---------- */
  const COULEURS = { rouge: "#d23a2e", noir: "#1d2b2a", jaune: "#d9a800", orange: "#e8722a", vert: "#2e8b45", bleu: "#2c62b8", violet: "#7a44a8", gris: "#8a9391" };
  const FILS = [
    ["G1", "OUT1", "rouge", "Le moteur gauche reçoit son courant par OUT1 et OUT2."],
    ["G2", "OUT2", "noir", "Avec deux fils, la boucle du moteur gauche est complète."],
    ["D1", "OUT3", "rouge", "Le moteur droit utilise les bornes de l'autre côté du module."],
    ["D2", "OUT4", "noir", "Si tu inverses les deux fils d'un moteur, il tourne simplement à l'envers."],
    ["ENA", "A10", "jaune", "La broche 10 règle la vitesse du moteur gauche, grâce à la PWM."],
    ["IN1", "A9", "orange", "IN1 et IN2 choisissent le sens du moteur gauche."],
    ["IN2", "A8", "vert", "Quand IN1 est allumé et IN2 éteint, la roue gauche avance."],
    ["IN3", "A7", "bleu", "IN3 et IN4 choisissent le sens du moteur droit."],
    ["IN4", "A6", "violet", "Même principe que pour le moteur gauche."],
    ["ENB", "A5", "gris", "La broche 5 règle la vitesse du moteur droit."],
    ["L12", "JP", "rouge", "Le module partage le + des piles avec la carte."],
    ["LGND", "JM", "noir", "Le − est commun à tout le robot. Sans lui, les ordres ne sont pas compris."],
    ["SGND", "AGND", "noir", "Le capteur a besoin du même − que la carte."],
    ["TRIG", "A12", "jaune", "La carte demande au capteur d'envoyer un son."],
    ["ECHO", "A11", "vert", "Le capteur prévient la carte quand l'écho revient."],
    ["VCC", "A5V", "rouge", "Le capteur fonctionne en 5 volts."],
    ["BM", "LGND", "noir", "On branche les piles en dernier, et le boîtier est encore vide."],
    ["BP", "L12", "rouge", "Le + des piles va sur 12V, jamais sur 5V."]
  ].map(([a, b, couleur, pourquoi]) => ({ a, b, couleur, pourquoi }));

  /* ---------- État ---------- */
  const etatVide = () => ({ mode: "guide", phase: 1, poses: [], cavaliers: { ENA: true, ENB: true }, fils: [] });
  let etat = etatVide();
  try {
    const lu = JSON.parse(localStorage.getItem(CLE));
    if (lu && Array.isArray(lu.poses) && Array.isArray(lu.fils) && lu.cavaliers) {
      etat = Object.assign(etatVide(), lu);
      etat.poses = etat.poses.filter(piece);
      etat.fils = etat.fils.filter((f) => BORNES[f.a] && BORNES[f.b] && COULEURS[f.couleur]);
      etat.mode = etat.mode === "libre" ? "libre" : "guide";
      etat.phase = [1, 2, 3, 4].includes(etat.phase) ? etat.phase : 1;
    }
  } catch { /* stockage bloqué ou abîmé : on repart de zéro */ }
  const sauver = () => { try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch { /* rien */ } };

  let choixPiece = null, choixBorne = null, message = null, allume = false, simulation = null;
  const dire = (genre, texte) => { message = { genre, texte }; };
  const maj = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  const fil = (a, b) => etat.fils.find((f) => (f.a === a && f.b === b) || (f.a === b && f.b === a));
  const montageFini = () => etat.poses.length === PIECES.length;
  const cavaliersFinis = () => !etat.cavaliers.ENA && !etat.cavaliers.ENB;
  const filSuivant = () => FILS.find((f) => !fil(f.a, f.b));
  const cablagePret = () => montageFini() && cavaliersFinis() && (etat.mode === "libre" ? etat.fils.length > 0 : !filSuivant());
  const ouverte = (n) => n === 1 || (n === 2 && montageFini()) || (n === 3 && cablagePret()) || (n === 4 && cablagePret() && allume);

  /* ---------- Squelette ---------- */
  racine.replaceChildren();
  const onglets = html("div", { class: "at-onglets", role: "group", "aria-label": "Les 4 phases" });
  const scene = html("div", { class: "at-scene" });
  const panneau = html("div", { class: "at-panneau" });
  const corps = html("div", { class: "at-corps" }, scene, panneau);
  racine.append(onglets, corps);
  const dessin = svg("svg", { viewBox: "0 0 1100 1560", role: "group", "aria-label": "Le robot vu de dessus, l'avant est en haut" }, scene);
  const annonce = html("p", { class: "at-annonce", role: "status", "aria-live": "polite" });

  /* ---------- Dessin des pièces ---------- */
  const image = (parent, nom, x, y, w, h, extra = {}) =>
    svg("image", Object.assign({ href: PHOTOS + nom + ".webp", x, y, width: w, height: h }, extra), parent);

  function dessinerPiece(p, parent) {
    const [x, y, w, h] = p.zone;
    const g = svg("g", { class: "at-piece" }, parent);
    svg("title", {}, g, p.nom);
    if (p.type === "moteur") image(g, "moteur-seul", x + w / 2 - 160, y, 320, 320);
    if (p.type === "roue") {
      svg("rect", { x, y, width: w, height: h, rx: 22, fill: "#232726" }, g);
      for (let i = 0; i < 11; i++) {
        const yy = y + 14 + i * 20;
        svg("path", { d: `M${x + 6} ${yy + 9}L${x + w / 2} ${yy - 3}L${x + w - 6} ${yy + 9}`, fill: "none", stroke: "#4b5250", "stroke-width": 5 }, g);
      }
      svg("path", { class: "at-fleche", "data-roue": p.id, d: "" }, g);
    }
    if (p.type === "bille") {
      image(g, "roue-bille", x - 20, y - 10, 160, 107, { opacity: 0.85, style: "clip-path: ellipse(34% 48% at 50% 50%)" });
      svg("text", { x: x + w / 2, y: y + h + 12, "text-anchor": "middle", class: "at-note" }, g, "sous la plaque");
    }
    if (p.type === "l298n") image(g, "l298n", 400, 370, 300, 333, { transform: "rotate(-5.4 550 536.5)" });
    if (p.type === "uno") image(g, "uno-dessus", 267, 900, 499, 356);
    if (p.type === "piles") image(g, "boitier-seul", x, y, w, h);
    if (p.type === "capteur") {
      svg("circle", { cx: 478, cy: 95, r: 45, fill: "#d8d8d4" }, g);
      svg("circle", { cx: 616, cy: 95, r: 43, fill: "#d8d8d4" }, g);
      image(g, "hc-sr04-face", 430, 40, 240, 145);
    }
  }

  function trace(f) {
    const a = BORNES[f.a], b = BORNES[f.b];
    const sortie = (t) => ({ bas: [t.x, t.y + 17, 0, 1], haut: [t.x, t.y - 17, 0, -1], gauche: [t.x - 27, t.y, -1, 0], droite: [t.x + 27, t.y, 1, 0] }[t.v]);
    const [x1, y1, u1, v1] = sortie(a), [x2, y2, u2, v2] = sortie(b);
    const capteur = a.p === "capteur" ? a : b.p === "capteur" ? b : null;
    const autre = capteur === a ? b : a;
    if (capteur && autre.y > 500) { // les fils du capteur contournent le module
      const cote = autre === BORNES.A5V || autre === BORNES.AGND2 || autre.x > 560 ? 722 + (capteur.x - 463) / 9 : 308 + (capteur.x - 463) / 9;
      const [xc, yc] = sortie(capteur), [xa, ya, , va] = sortie(autre);
      if (va > 0) return `M${xc} ${yc}C${xc} ${yc + 70} ${cote + 78} 250 ${cote + 78} 340V1290C${cote + 78} 1370 ${xa} 1370 ${xa} ${ya}`;
      return `M${xc} ${yc}C${xc} ${yc + 70} ${cote} 250 ${cote} 350V700C${cote} 780 ${xa} 780 ${xa} ${ya}`;
    }
    const d = Math.max(34, Math.hypot(x2 - x1, y2 - y1) * 0.42);
    return `M${x1} ${y1}C${x1 + u1 * d} ${y1 + v1 * d} ${x2 + u2 * d} ${y2 + v2 * d} ${x2} ${y2}`;
  }

  function bouton(g, nom, action) {
    g.setAttribute("role", "button");
    g.setAttribute("tabindex", "0");
    g.setAttribute("aria-label", nom);
    g.addEventListener("click", action);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); action(); } });
  }

  function dessiner() {
    dessin.replaceChildren();
    // La plaque
    svg("rect", { x: 165, y: 22, width: 770, height: 1520, rx: 46, fill: "#ead9ad", stroke: "#a98f4c", "stroke-width": 4 }, dessin);
    for (let y = 70; y < 1520; y += 120) for (const x of [185, 915]) svg("circle", { cx: x, cy: y, r: 7, fill: "#f7f5ee", stroke: "#a98f4c" }, dessin);
    svg("text", { x: 780, y: 75, class: "at-note", "text-anchor": "middle" }, dessin, "▲ AVANT");
    svg("text", { x: 780, y: 1510, class: "at-note", "text-anchor": "middle" }, dessin, "ARRIÈRE");

    // Emplacements et pièces
    const suivante = PIECES.find((p) => !etat.poses.includes(p.id));
    for (const p of PIECES) {
      if (etat.poses.includes(p.id)) { dessinerPiece(p, dessin); continue; }
      const [x, y, w, h] = p.zone;
      const aide = etat.mode === "guide" && (choixPiece ? choixPiece === p.id : suivante === p);
      const g = svg("g", { class: "at-place" + (aide ? " at-aide" : ""), "data-zone": p.id }, dessin);
      svg("rect", { x, y, width: w, height: h, rx: 12 }, g);
      svg("text", { x: x + w / 2, y: y + h / 2 + 6, "text-anchor": "middle" }, g, etat.mode === "guide" ? (w < 130 ? p.nom.split(" ")[0] : p.nom) : "?");
      bouton(g, "Emplacement : " + (etat.mode === "guide" ? p.nom : "à deviner"), () => poser(p.id));
    }
    if (etat.phase === 1) return;

    // Cavaliers ENA et ENB
    for (const [nom, x, y] of [["ENA", 473, 960], ["ENB", 755, 965]]) {
      const [cx, cy] = L(x, y);
      const g = svg("g", { class: "at-cavalier" + (etat.cavaliers[nom] ? " at-aide" : "") }, dessin);
      if (etat.cavaliers[nom]) {
        svg("rect", { x: cx - 12, y: cy - 20, width: 24, height: 40, rx: 4 }, g);
        svg("circle", { cx, cy, r: 30, class: "at-cible" }, g);
        bouton(g, "Retirer le cavalier " + nom, () => retirerCavalier(nom));
      } else {
        svg("rect", { x: cx - 10, y: cy - 18, width: 20, height: 36, rx: 2, style: "fill:#b5162a" }, g);
        svg("circle", { cx, cy: cy - 8, r: 4, fill: "#e8e8e0" }, g);
        svg("circle", { cx, cy: cy + 9, r: 4, fill: "#e8e8e0" }, g);
      }
    }
    if (!cavaliersFinis()) {
      const [cx, cy] = L(240, 790);
      const g = svg("g", { class: "at-cavalier" }, dessin);
      svg("circle", { cx, cy, r: 24, class: "at-cible" }, g);
      bouton(g, "Troisième cavalier, près du 12V", () => { dire("non", "Celui-ci reste en place ! Il permet au module de fabriquer ses propres 5 volts. Retire seulement ENA et ENB."); rendre(); });
      return;
    }

    // Fils, puis étiquettes par-dessus
    const attendu = etat.mode === "guide" && etat.phase === 2 ? filSuivant() : null;
    for (const t of Object.values(BORNES)) svg("line", { x1: t.b[0], y1: t.b[1], x2: t.x, y2: t.y, class: "at-repere" }, dessin);
    for (const f of etat.fils) {
      svg("path", { d: trace(f), class: "at-fil-fond" }, dessin);
      svg("path", { d: trace(f), class: "at-fil", stroke: COULEURS[f.couleur] }, dessin);
    }
    for (const [id, t] of Object.entries(BORNES)) {
      const relie = etat.fils.filter((f) => f.a === id || f.b === id);
      const g = svg("g", { class: "at-borne" + (choixBorne === id ? " at-choisie" : "") + (attendu && (attendu.a === id || attendu.b === id) ? " at-aide" : ""), "data-borne": id }, dessin);
      svg("title", {}, g, maj(t.nom));
      svg("rect", { x: t.x - 27, y: t.y - 17, width: 54, height: 34, rx: 6, style: relie.length ? "stroke:" + COULEURS[relie[relie.length - 1].couleur] : "" }, g);
      svg("text", { x: t.x, y: t.y + 6, "text-anchor": "middle" }, g, t.t);
      if (etat.phase === 2) bouton(g, maj(t.nom), () => toucher(id));
    }
    for (const [x, y, texte] of [[245, 320, "Moteur gauche"], [855, 320, "Moteur droit"], [215, 1135, "Fiche ronde"], [265, 1500, "Piles"]]) svg("text", { x, y, class: "at-note", "text-anchor": "middle" }, dessin, texte);
  }

  /* ---------- Actions ---------- */
  function poser(zone) {
    if (!choixPiece) { dire("info", "Choisis d'abord une pièce dans la liste."); return rendre(); }
    const p = piece(choixPiece), cible = piece(zone);
    if (p.type !== cible.type) {
      dire("non", `${p.nom} : ce n'est pas sa place. ${p.pourquoi}`);
    } else if (cible.avant && !etat.poses.includes(cible.avant)) {
      dire("non", "La roue s'emboîte sur l'axe du moteur. Pose d'abord le moteur de ce côté.");
    } else {
      etat.poses.push(cible.id); // deux pièces identiques sont interchangeables
      choixPiece = null;
      dire("oui", `${cible.nom} : en place ! ${cible.pourquoi}`);
      if (montageFini()) dire("oui", "Le montage est terminé. Passe au câblage !");
    }
    rendre();
  }

  function retirerCavalier(nom) {
    etat.cavaliers[nom] = false;
    dire("oui", `Cavalier ${nom} retiré. ` + (cavaliersFinis() ? "La carte pourra régler la vitesse des moteurs. Branche ton fil sur la broche alignée avec IN1 à IN4." : "Il en reste un."));
    rendre();
  }

  function expliquer(a, b, f) {
    const paire = [a, b], a2 = (...x) => x.some((i) => paire.includes(i));
    if (a2("BP") && a2("BM")) return "Surtout pas ! Relier le + et le − des piles crée un court-circuit : les fils brûlent.";
    if ((a2("BP") && a2("LGND")) || (a2("BM") && a2("L12"))) return "Attention, le + et le − sont inversés. En vrai, le module serait détruit.";
    if ((a2("L12") && a2("JM")) || (a2("LGND") && a2("JP"))) return "Le + et le − de la fiche ronde sont inversés. En vrai, la carte ne s'allumerait pas.";
    if (a2("L5") && a2("BP", "JP")) return "La borne 5V n'accepte pas les 9 volts des piles. En vrai, le module serait détruit. Utilise 12V.";
    if ((a2("G1", "G2") && a2("OUT1", "OUT2")) || (a2("D1", "D2") && a2("OUT3", "OUT4"))) return "Presque ! Comme ça, la roue pourrait tourner à l'envers. Suis les numéros du guide.";
    if (a2(f.a) || a2(f.b)) {
      const bon = paire.includes(f.a) ? f.b : f.a, faux = paire.find((x) => x !== f.a && x !== f.b);
      return `Une des deux bornes est juste. Mais ce n'est pas « ${BORNES[faux].nom} » : cherche « ${BORNES[bon].nom} ».`;
    }
    return "Ce n'est pas le fil demandé. Regarde les deux bornes entourées en orange.";
  }

  function toucher(id) {
    if (!choixBorne) { choixBorne = id; dire("info", `Départ : ${BORNES[id].nom}. Touche maintenant la borne d'arrivée.`); return rendre(); }
    if (choixBorne === id) { choixBorne = null; dire("info", "Choix annulé."); return rendre(); }
    const a = choixBorne, b = id;
    choixBorne = null;
    if (fil(a, b)) { dire("info", "Ce fil est déjà branché."); return rendre(); }
    const modele = FILS.find((f) => (f.a === a && f.b === b) || (f.a === b && f.b === a));
    if (etat.mode === "guide") {
      const f = filSuivant();
      if (f && modele === f) {
        etat.fils.push({ a: f.a, b: f.b, couleur: f.couleur });
        dire("oui", `Bien branché ! ${f.pourquoi}`);
        if (!filSuivant()) dire("oui", "Les 18 fils sont branchés. Passe à la vérification !");
      } else if (f) dire("non", expliquer(a, b, f));
    } else {
      const noms = Object.keys(COULEURS);
      etat.fils.push({ a, b, couleur: modele ? modele.couleur : noms[etat.fils.length % noms.length] });
      allume = false;
      dire("info", `Fil posé : ${BORNES[a].nom} → ${BORNES[b].nom}.`);
    }
    rendre();
  }

  function aider() {
    if (etat.phase === 1) {
      const p = PIECES.find((x) => !etat.poses.includes(x.id));
      if (p) { choixPiece = p.id; return poser(p.id); }
    } else if (etat.phase === 2) {
      if (etat.cavaliers.ENA) return retirerCavalier("ENA");
      if (etat.cavaliers.ENB) return retirerCavalier("ENB");
      const f = filSuivant();
      if (f) { etat.fils.push({ a: f.a, b: f.b, couleur: f.couleur }); choixBorne = null; allume = false; dire("oui", `${maj(BORNES[f.a].nom)} → ${BORNES[f.b].nom}. ${f.pourquoi}`); }
      rendre();
    }
  }

  function aller(n) {
    if (!ouverte(n)) return;
    etat.phase = n;
    choixPiece = choixBorne = message = null;
    rendre();
    racine.scrollIntoView({ block: "start" });
  }

  /* ---------- Électricité : que se passe-t-il avec ces fils ? ---------- */
  function analyser() {
    const parent = {};
    const tete = (x) => (parent[x] === undefined || parent[x] === x ? x : tete(parent[x]));
    const unir = (a, b) => { parent[tete(a)] = tete(b); };
    etat.fils.forEach((f) => unir(f.a, f.b));
    unir("AGND", "AGND2"); // reliées à l'intérieur de la carte
    unir("JM", "AGND");
    const lie = (a, b) => tete(a) === tete(b);
    const graves = [], soucis = [];

    if (lie("BP", "BM")) graves.push("Court-circuit : le + des piles rejoint directement le −. Les fils chauffent et peuvent brûler.");
    else if (lie("BP", "LGND") || lie("BM", "L12")) graves.push("Le + et le − sont inversés sur le module L298N. Il est détruit.");
    if (!graves.length && (lie("BM", "JP") || lie("BP", "JM"))) graves.push("Le + et le − sont inversés sur la fiche ronde. Débranche tout avant d'abîmer la carte.");
    const fragiles = ["L5", "A5V", "VCC", "TRIG", "ECHO", "ENA", "IN1", "IN2", "IN3", "IN4", "ENB", "A5", "A6", "A7", "A8", "A9", "A10", "A11", "A12"].filter((t) => lie(t, "BP"));
    if (!graves.length && fragiles.length) graves.push(`Les 9 volts des piles arrivent sur : ${fragiles.map((t) => BORNES[t].nom).join(", ")}. Ces bornes ne supportent que 5 volts.`);
    if (lie("A5V", "AGND") || lie("L5", "LGND")) graves.push("Une borne 5V est reliée directement au − : c'est un court-circuit.");
    if (lie("VCC", "AGND") && lie("SGND", "A5V")) graves.push("Le + et le − du capteur sont inversés. Il chauffe et il est détruit.");
    const sorties = ["A5", "A6", "A7", "A8", "A9", "A10", "A12"];
    for (let i = 0; i < sorties.length; i++) for (let j = i + 1; j < sorties.length; j++)
      if (lie(sorties[i], sorties[j])) graves.push(`La ${BORNES[sorties[i]].nom} et la ${BORNES[sorties[j]].nom} sont reliées ensemble. La carte peut être abîmée.`);
    sorties.concat("A11").forEach((s) => { if (lie(s, "AGND") || lie(s, "A5V")) graves.push(`La ${BORNES[s].nom} est reliée directement à une alimentation. La carte peut être abîmée.`); });
    ["OUT1", "OUT2", "OUT3", "OUT4"].forEach((o, i, t) => {
      if (lie(o, "LGND") || lie(o, "BP")) graves.push(`La borne ${o} du module touche l'alimentation : c'est un court-circuit.`);
      t.slice(i + 1).forEach((q) => { if (lie(o, q)) graves.push(`Les bornes ${o} et ${q} sont reliées ensemble : c'est un court-circuit.`); });
    });

    const module = lie("BP", "L12") && lie("BM", "LGND");
    const carte = lie("BP", "JP") && lie("BM", "JM");
    const masse = lie("LGND", "AGND");
    if (!module) soucis.push("Le module L298N n'a pas de courant. Vérifie les fils entre les piles, 12V et GND.");
    if (!carte) soucis.push("La carte n'a pas de courant. Vérifie les fils entre le module et la fiche ronde.");
    if (module && carte && !masse) soucis.push("La carte et le module n'ont pas le même −.");

    const valeur = (broche, sorti) => { const n = [10, 9, 8, 7, 6, 5].find((k) => lie("A" + k, broche)); return n === undefined ? 0 : sorti[n] || 0; };
    const canal = (en, x, y, sorti) => valeur(en, sorti) * (Math.sign(valeur(x, sorti)) - Math.sign(valeur(y, sorti)));
    const moteur = (m, sorti) => {
      if (graves.length || !module || !carte || !masse) return 0;
      const sur = (t) => ["OUT1", "OUT2", "OUT3", "OUT4"].find((o) => lie(t, o));
      const s = sur(m + "1") + sur(m + "2");
      const A = canal("ENA", "IN1", "IN2", sorti), B = canal("ENB", "IN3", "IN4", sorti);
      return { OUT1OUT2: A, OUT2OUT1: -A, OUT3OUT4: B, OUT4OUT3: -B }[s] || 0;
    };
    const capteur = carte && lie("VCC", "A5V") && lie("SGND", "AGND") && lie("TRIG", "A12") && lie("ECHO", "A11");
    if (carte && !capteur) soucis.push("Le capteur ne répond pas : le robot croira que la voie est toujours libre. Vérifie VCC, GND, Trig (12) et Echo (11).");

    if (moteur("D", sortie("gAvant", 160)) || moteur("G", sortie("dAvant", 160))) soucis.push("Les moteurs gauche et droit sont échangés : le robot tournera du mauvais côté. Échange leurs fils sur le module.");
    const avance = sortie("avance", 160);
    for (const [m, nom] of [["G", "gauche"], ["D", "droite"]]) {
      const v = moteur(m, avance);
      if (module && carte && !graves.length) {
        if (v === 0) soucis.push(`La roue ${nom} ne tourne pas. Vérifie ses deux fils de moteur et ses trois fils de commande.`);
        else if (v < 0) soucis.push(`La roue ${nom} tourne à l'envers. Échange les deux fils de ce moteur.`);
      }
    }
    return { graves: [...new Set(graves)], soucis, moteur, capteur };
  }

  // Ce que le programme envoie sur les broches (comme dans 04_robot.ino)
  function sortie(action, v) {
    const G = { avance: 1, recule: -1, droite: 1, gauche: -1, gAvant: 1, gArriere: -1 }[action] || 0;
    const D = { avance: 1, recule: -1, droite: -1, gauche: 1, dAvant: 1, dArriere: -1 }[action] || 0;
    return { 10: G ? v : 0, 9: G > 0 ? 255 : 0, 8: G < 0 ? 255 : 0, 7: D > 0 ? 255 : 0, 6: D < 0 ? 255 : 0, 5: D ? v : 0 };
  }

  /* ---------- Panneau ---------- */
  const encadre = () => {
    annonce.className = "at-annonce" + (message ? " at-" + message.genre : "");
    annonce.textContent = message ? message.texte : "";
    return annonce;
  };
  const b = (texte, action, options = {}) => html("button", Object.assign({ type: "button", onclick: action }, options), texte);
  const lien = (page, texte) => html("p", { class: "at-lien" }, html("a", { href: racine.dataset.etapes + page }, texte));

  function panneauMontage() {
    const reste = PIECES.filter((p) => !etat.poses.includes(p.id));
    const liste = html("div", { class: "at-tiroir" });
    for (const p of reste) {
      const carte = b("", () => { choixPiece = choixPiece === p.id ? null : p.id; dire("info", choixPiece ? `${p.nom} : touche maintenant son emplacement sur la plaque.` : "Choix annulé."); rendre(); }, { class: "at-carte", "aria-pressed": String(choixPiece === p.id), "data-piece": p.id });
      carte.append(html("img", { src: PHOTOS + p.photo + ".webp", alt: "", draggable: "false" }), html("span", {}, p.nom));
      glisser(carte, p.id);
      liste.append(carte);
    }
    panneau.append(
      html("h2", {}, "1. Monter les pièces"),
      html("p", {}, "Choisis une pièce, puis touche son emplacement. Avec une souris, tu peux aussi la faire glisser."),
      html("p", { class: "at-compte" }, `Pièces posées : ${etat.poses.length} sur ${PIECES.length}`), encadre());
    if (reste.length) panneau.append(liste, html("div", { class: "commandes" }, b("Montre-moi", aider)));
    else panneau.append(html("div", { class: "commandes" }, b("Passer au câblage", () => aller(2), { class: "at-fort" })));
    panneau.append(lien("4-chassis/", "Le faire en vrai : étape 4"));
  }

  // Glisser-déposer à la souris ou au stylet. Au doigt : toucher la pièce, puis l'emplacement.
  function glisser(carte, id) {
    carte.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "touch" || e.button !== 0) return;
      const x0 = e.clientX, y0 = e.clientY;
      let fantome = null;
      const bouger = (m) => {
        if (!fantome && Math.hypot(m.clientX - x0, m.clientY - y0) > 6) {
          fantome = carte.querySelector("img").cloneNode();
          fantome.className = "at-fantome";
          document.body.append(fantome);
        }
        if (fantome) { fantome.style.left = m.clientX + "px"; fantome.style.top = m.clientY + "px"; }
      };
      const fin = (m) => {
        removeEventListener("pointermove", bouger); removeEventListener("pointerup", fin); removeEventListener("pointercancel", fin);
        if (!fantome) return;
        fantome.remove();
        const avaler = (c) => { c.stopPropagation(); c.preventDefault(); };
        addEventListener("click", avaler, true);
        setTimeout(() => {
          removeEventListener("click", avaler, true);
          if (m.type !== "pointerup") return;
          const cible = document.elementFromPoint(m.clientX, m.clientY);
          const zone = cible && cible.closest("[data-zone]");
          choixPiece = id;
          if (zone) poser(zone.dataset.zone);
          else { dire("info", `${piece(id).nom} : dépose-la sur un emplacement en pointillés.`); rendre(); }
        }, 0);
      };
      addEventListener("pointermove", bouger); addEventListener("pointerup", fin); addEventListener("pointercancel", fin);
    });
  }

  function panneauCablage() {
    panneau.append(html("h2", {}, "2. Brancher les fils"));
    if (!cavaliersFinis()) {
      panneau.append(html("p", {}, "Avant les fils, retire les deux cavaliers ENA et ENB. Touche-les sur le module rouge."), encadre(),
        html("div", { class: "commandes" }, b("Montre-moi", aider)), lien("5-cabler-moteurs/", "Le faire en vrai : étape 5"));
      return;
    }
    const f = filSuivant();
    if (etat.mode === "guide") {
      panneau.append(html("p", { class: "at-compte" }, `Fils branchés : ${etat.fils.length} sur ${FILS.length}`));
      if (f) panneau.append(html("p", { class: "at-consigne" }, html("span", { class: "at-pastille", style: "background:" + COULEURS[f.couleur] }), `Fil ${f.couleur} : `, html("strong", {}, maj(BORNES[f.a].nom)), " → ", html("strong", {}, BORNES[f.b].nom)),
        html("p", {}, "Touche la première borne, puis la deuxième."));
    } else panneau.append(html("p", {}, "Mode libre : branche comme tu veux, personne ne te corrige. Tu verras le résultat en allumant le robot."), html("p", { class: "at-compte" }, `Fils posés : ${etat.fils.length}`));
    panneau.append(encadre());
    const actions = html("div", { class: "commandes" });
    if (f) actions.append(b("Montre-moi", aider));
    if (cablagePret()) actions.append(b("Vérifier et allumer", () => aller(3), { class: "at-fort" }));
    panneau.append(actions);
    if (etat.fils.length) {
      const liste = html("ul", { class: "at-liste" });
      etat.fils.forEach((x, i) => liste.append(html("li", {}, html("span", { class: "at-pastille", style: "background:" + COULEURS[x.couleur] }), html("span", {}, `${maj(x.couleur)} : ${BORNES[x.a].nom} → ${BORNES[x.b].nom}`),
        b("Retirer", () => { etat.fils.splice(i, 1); allume = false; dire("info", "Fil retiré."); rendre(); }, { "aria-label": `Retirer le fil ${BORNES[x.a].nom} vers ${BORNES[x.b].nom}` }))));
      panneau.append(html("details", { open: etat.mode === "libre" }, html("summary", {}, "Mes fils"), liste));
    }
    panneau.append(lien("5-cabler-moteurs/", "Le faire en vrai : étapes 5 et 7"));
  }

  function panneauAllumage() {
    panneau.append(html("h2", {}, "3. Vérifier et allumer"));
    if (!allume) {
      panneau.append(html("p", {}, "Le robot est posé sur un livre, les roues dans le vide. Les 6 piles sont dans le boîtier."), encadre(),
        html("div", { class: "commandes" }, b("Mettre l'interrupteur sur ON", () => { allume = true; message = null; rendre(); }, { class: "at-fort" }), b("Revoir mes fils", () => aller(2))));
      return;
    }
    const r = analyser();
    if (r.graves.length) {
      panneau.append(html("div", { class: "at-annonce at-non", role: "alert" }, html("strong", {}, "Stop, coupe le courant ! "), "Dans la réalité, du matériel serait abîmé. Ici, aucun risque : corrige et recommence."), html("ul", {}, ...r.graves.map((t) => html("li", {}, t))),
        html("div", { class: "commandes" }, b("Corriger mes fils", () => { allume = false; aller(2); }, { class: "at-fort" })));
      return;
    }
    panneau.append(html("div", { class: "at-annonce " + (r.soucis.length ? "at-info" : "at-oui"), role: "status" }, r.soucis.length ? "Rien ne brûle, mais tout ne marche pas encore :" : "Tout est bien branché. Les lumières s'allument et rien ne chauffe !"));
    if (r.soucis.length) panneau.append(html("ul", {}, ...r.soucis.map((t) => html("li", {}, t))));

    const corpsTable = html("tbody");
    [["gAvant", "Gauche", "avance"], ["gArriere", "Gauche", "recule"], ["dAvant", "Droite", "avance"], ["dArriere", "Droite", "recule"]].forEach(([action, roue, sens]) => {
      const s = sortie(action, 160), g = r.moteur("G", s), d = r.moteur("D", s);
      const vu = [g && `la gauche ${g > 0 ? "avance" : "recule"}`, d && `la droite ${d > 0 ? "avance" : "recule"}`].filter(Boolean).join(" et ") || "rien ne tourne";
      const juste = (roue === "Gauche" ? g : d) * (sens === "avance" ? 1 : -1) > 0 && !(roue === "Gauche" ? d : g);
      const essai = b("Essayer", () => fleches(g, d), { "aria-label": `Essayer : ${roue} ${sens}` });
      corpsTable.append(html("tr", {}, html("td", {}, `${roue} ${sens}`), html("td", {}, `${juste ? "✔" : "✘"} ${vu}`), html("td", {}, essai)));
    });
    panneau.append(html("h3", {}, "Test des moteurs, roues dans le vide"),
      html("table", { class: "at-table" }, html("thead", {}, html("tr", {}, html("th", {}, "Attendu"), html("th", {}, "Observé"), html("th", {}, ""))), corpsTable),
      html("div", { class: "commandes" }, b("Le poser au sol", () => aller(4), { class: "at-fort" }), b("Changer mes fils", () => { allume = false; aller(2); })),
      lien("6-tester-moteurs/", "Le faire en vrai : étape 6"));
  }

  function fleches(g, d) {
    for (const [id, v] of [["roueG", g], ["roueD", d]]) {
      const p = piece(id).zone, x = p[0] + p[2] / 2, y = p[1] + p[3] / 2, el = dessin.querySelector(`[data-roue="${id}"]`);
      if (el) el.setAttribute("d", !v ? "" : v > 0 ? `M${x} ${y - 85}l42 55h-24v95h-36v-95h-24z` : `M${x} ${y + 85}l42 -55h-24v-95h-36v95h-24z`);
    }
    if (scene.getBoundingClientRect().top < 0) scene.scrollIntoView({ block: "start" });
  }

  /* ---------- Phase 4 : la piste ---------- */
  function panneauPiste() {
    const r = analyser(), K = 4, LARGE = 200, HAUT = 140; // 1 cm = 4 pixels
    const toile = html("canvas", { width: LARGE * K, height: HAUT * K, role: "img", "aria-label": "Piste vue de dessus : le robot roule entre des boîtes" });
    scene.append(toile);
    const ctx = toile.getContext("2d");
    const photo = new Image(), photoModule = new Image();
    photo.src = PHOTOS + "uno-dessus.webp"; photoModule.src = PHOTOS + "l298n.webp";
    const boitesDepart = () => [{ x: 120, y: 18, w: 22, h: 30 }, { x: 68, y: 86, w: 30, h: 22 }, { x: 150, y: 92, w: 20, h: 20 }];
    let boites = boitesDepart(), robot, temps, suite, tourner, distance, marche = false, dernier = 0, reste = 0, image_ = 0, chocs, bloque;
    const reglages = { v: 160, min: 20, virage: 450 };
    const depart = () => { robot = { x: 24, y: 70, a: 0, g: 0, d: 0 }; temps = 0; suite = []; tourner = true; distance = 400; chocs = 0; bloque = false; };
    depart();

    const libre = (x, y, rayon) => x > rayon && y > rayon && x < LARGE - rayon && y < HAUT - rayon &&
      boites.every((o) => Math.hypot(x - Math.max(o.x, Math.min(x, o.x + o.w)), y - Math.max(o.y, Math.min(y, o.y + o.h))) > rayon);
    function mesurer() {
      let m = 400;
      const px = robot.x + Math.cos(robot.a) * 10, py = robot.y + Math.sin(robot.a) * 10;
      for (const e of [-0.22, -0.11, 0, 0.11, 0.22]) for (let k = 0; k < m; k += 1) if (!libre(px + Math.cos(robot.a + e) * k, py + Math.sin(robot.a + e) * k, 0.1)) { m = k; break; }
      return m;
    }
    let action = "stop", finAction = 0;
    function pas(dt) { // dt en secondes, même logique que loop()
      temps += dt * 1000;
      if (temps < 1000) { action = "stop"; finAction = 0; }
      else if (temps >= finAction) {
        if (suite.length) { const [a, duree] = suite.shift(); action = a; finAction = temps + duree; }
        else {
          distance = r.capteur ? mesurer() : 400;
          if (distance < reglages.min) { suite = [["recule", 500], [tourner ? "droite" : "gauche", reglages.virage], ["stop", 200]]; tourner = !tourner; action = "stop"; finAction = temps + 200; }
          else { action = "avance"; finAction = temps + 60; }
        }
      }
      const s = sortie(action, reglages.v), vit = (p) => Math.abs(p) < 70 ? 0 : p / 255 * 40;
      robot.g = vit(r.moteur("G", s)); robot.d = vit(r.moteur("D", s));
      const v = (robot.g + robot.d) / 2, nx = robot.x + Math.cos(robot.a) * v * dt, ny = robot.y + Math.sin(robot.a) * v * dt;
      robot.a += (robot.g - robot.d) / 13 * dt;
      if (libre(nx, ny, 9)) { robot.x = nx; robot.y = ny; bloque = false; } else if (!bloque) { chocs++; bloque = true; }
    }
    const TEXTES = { stop: "s'arrête", avance: "avance", recule: "recule", droite: "tourne à droite", gauche: "tourne à gauche" };
    const ecran = html("p", { class: "at-ecran" });
    function peindre() {
      ctx.fillStyle = "#e9e4d6"; ctx.fillRect(0, 0, toile.width, toile.height);
      ctx.strokeStyle = "#d8d1bd"; ctx.lineWidth = 1; ctx.beginPath();
      for (let x = 0; x <= LARGE; x += 20) { ctx.moveTo(x * K, 0); ctx.lineTo(x * K, toile.height); }
      for (let y = 0; y <= HAUT; y += 20) { ctx.moveTo(0, y * K); ctx.lineTo(toile.width, y * K); }
      ctx.stroke();
      ctx.strokeStyle = "#6b5a33"; ctx.lineWidth = 8; ctx.strokeRect(4, 4, toile.width - 8, toile.height - 8);
      for (const o of boites) {
        ctx.fillStyle = "#b98a52"; ctx.fillRect(o.x * K, o.y * K, o.w * K, o.h * K);
        ctx.fillStyle = "#d8b98a"; ctx.fillRect(o.x * K, (o.y + o.h / 2 - 1.5) * K, o.w * K, 3 * K);
        ctx.strokeStyle = "#7c5a30"; ctx.lineWidth = 2; ctx.strokeRect(o.x * K, o.y * K, o.w * K, o.h * K);
      }
      ctx.save(); ctx.translate(robot.x * K, robot.y * K); ctx.rotate(robot.a);
      if (r.capteur && marche) {
        const p = Math.min(distance, 60) * K;
        ctx.fillStyle = distance < reglages.min ? "rgba(200,60,40,.35)" : "rgba(15,110,106,.18)";
        ctx.beginPath(); ctx.moveTo(40, 0); ctx.arc(40, 0, p, -0.22, 0.22); ctx.fill();
      }
      ctx.fillStyle = "#232726"; ctx.fillRect(-14, -36, 36, 13); ctx.fillRect(-14, 23, 36, 13);
      ctx.fillStyle = "#ead9ad"; ctx.strokeStyle = "#a98f4c"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.rect(-40, -23, 80, 46); ctx.fill(); ctx.stroke();
      ctx.rotate(Math.PI / 2); // l'avant du robot est en haut sur les photos
      if (photoModule.complete && photoModule.naturalWidth) ctx.drawImage(photoModule, -15, -27, 30, 33);
      if (photo.complete && photo.naturalWidth) ctx.drawImage(photo, -20, 8, 42, 30);
      ctx.fillStyle = "#2c58a0"; ctx.fillRect(-18, -40, 36, 8);
      ctx.fillStyle = "#dfe5e3"; ctx.beginPath(); ctx.arc(-10, -40, 6, 0, 7); ctx.arc(10, -40, 6, 0, 7); ctx.fill();
      ctx.restore();
      const lu = !r.capteur ? "aucun écho" : distance >= 400 ? "voie libre" : `${Math.round(distance)} cm`;
      ecran.textContent = `Distance : ${lu}. Le robot ${!marche ? "attend" : temps < 1000 ? "se prépare" : TEXTES[action]}. Chocs : ${chocs}.`;
    }
    function boucle(t) {
      if (!marche || !toile.isConnected) return;
      reste += Math.min(0.1, (t - dernier) / 1000); dernier = t;
      while (reste > 0.01) { pas(0.01); reste -= 0.01; }
      peindre(); image_ = requestAnimationFrame(boucle);
    }
    const lancer = b("Démarrer", () => {
      marche = !marche; lancer.textContent = marche ? "Pause" : "Reprendre";
      if (marche) { dernier = performance.now(); image_ = requestAnimationFrame(boucle); } else { cancelAnimationFrame(image_); peindre(); }
    }, { class: "at-fort" });

    // Déplacer les boîtes
    let prise = null;
    const lieu = (e) => { const c = toile.getBoundingClientRect(); return [(e.clientX - c.left) / c.width * LARGE, (e.clientY - c.top) / c.height * HAUT]; };
    toile.addEventListener("pointerdown", (e) => { const [x, y] = lieu(e); const o = boites.find((q) => x > q.x - 2 && x < q.x + q.w + 2 && y > q.y - 2 && y < q.y + q.h + 2); if (o) { prise = { o, dx: x - o.x, dy: y - o.y }; toile.setPointerCapture(e.pointerId); } });
    toile.addEventListener("pointermove", (e) => {
      if (!prise) return;
      const [x, y] = lieu(e), o = prise.o, ax = o.x, ay = o.y;
      o.x = Math.max(2, Math.min(LARGE - o.w - 2, x - prise.dx)); o.y = Math.max(2, Math.min(HAUT - o.h - 2, y - prise.dy));
      if (!libre(robot.x, robot.y, 9)) { o.x = ax; o.y = ay; }
      if (!marche) peindre();
    });
    const lacher = () => { prise = null; };
    toile.addEventListener("pointerup", lacher); toile.addEventListener("pointercancel", lacher);

    const curseur = (nom, cle, min, max, unite) => {
      const sortieTexte = html("output", {}, String(reglages[cle])), entree = html("input", { type: "range", min, max, value: reglages[cle] });
      entree.addEventListener("input", () => { reglages[cle] = Number(entree.value); sortieTexte.textContent = entree.value; });
      return html("label", { class: "at-curseur" }, html("span", {}, html("code", {}, nom), " : ", sortieTexte, unite), entree);
    };
    panneau.append(html("h2", {}, "4. Faire rouler le robot"),
      html("p", {}, "Démarre-le, puis déplace les boîtes avec la souris ou le doigt."),
      r.soucis.length ? html("div", { class: "at-annonce at-info" }, "Ton câblage a encore un défaut. Observe ce qu'il provoque !") : "",
      ecran,
      html("div", { class: "commandes" }, lancer,
        b("Recommencer", () => { marche = false; cancelAnimationFrame(image_); boites = boitesDepart(); depart(); action = "stop"; finAction = 0; lancer.textContent = "Démarrer"; peindre(); }),
        b("Ajouter une boîte", () => {
          for (let i = 0; i < 80; i++) { const o = { x: 8 + Math.random() * 165, y: 8 + Math.random() * 105, w: 18, h: 18 }; if (Math.hypot(o.x + 9 - robot.x, o.y + 9 - robot.y) > 32) { boites.push(o); break; } }
          peindre();
        }), b("Revoir mes fils", () => aller(2))),
      html("h3", {}, "Régler le programme"),
      curseur("VITESSE", "v", 60, 255, ""), curseur("DISTANCE_MIN", "min", 5, 50, " cm"), curseur("DUREE_VIRAGE", "virage", 100, 1200, " ms"),
      html("p", { class: "at-petit" }, "Ces réglages existent dans le vrai programme. La piste est un modèle simplifié : ton robot glissera et déviera un peu, il faudra ajuster les nombres."),
      lien("8-robot-autonome/", "Le faire en vrai : étape 8"));
    photo.onload = photoModule.onload = peindre;
    peindre();
    simulation = () => { marche = false; cancelAnimationFrame(image_); toile.remove(); };
  }

  /* ---------- Affichage général ---------- */
  function rendre() {
    sauver();
    if (simulation) { simulation(); simulation = null; }
    // On garde le focus clavier après le nouveau dessin.
    const actif = document.activeElement, repere = actif && racine.contains(actif) ? actif.getAttribute("aria-label") || actif.textContent : null;
    if (!ouverte(etat.phase)) etat.phase = !montageFini() ? 1 : !cablagePret() ? 2 : 3;

    onglets.replaceChildren();
    ["Monter", "Câbler", "Allumer", "Rouler"].forEach((nom, i) => onglets.append(b(`${i + 1}. ${nom}`, () => aller(i + 1), { disabled: !ouverte(i + 1), "aria-pressed": String(etat.phase === i + 1) })));
    const mode = html("label", { class: "at-mode" }, html("input", { type: "checkbox", checked: etat.mode === "libre" }), " Mode libre (sans correction)");
    mode.firstChild.addEventListener("change", (e) => {
      etat.mode = e.target.checked ? "libre" : "guide";
      if (etat.mode === "guide") etat.fils = etat.fils.filter((f) => FILS.some((m) => (m.a === f.a && m.b === f.b) || (m.a === f.b && m.b === f.a)));
      allume = false; choixBorne = null;
      dire("info", etat.mode === "libre" ? "Mode libre : tes erreurs ne sont plus corrigées. Tu verras leurs effets en allumant." : "Mode guidé : seuls les fils justes ont été gardés.");
      rendre();
    });
    onglets.append(mode, b("Tout recommencer", () => {
      if (!confirm("Effacer ton montage et recommencer depuis le début ?")) return;
      const m = etat.mode; etat = etatVide(); etat.mode = m; allume = false; choixPiece = choixBorne = message = null; rendre();
    }));

    panneau.replaceChildren();
    dessin.style.display = etat.phase === 4 ? "none" : "";
    if (etat.phase !== 4) dessiner();
    [panneauMontage, panneauCablage, panneauAllumage, panneauPiste][etat.phase - 1]();
    if (repere) { const el = [...racine.querySelectorAll("button, [role=button]")].find((x) => (x.getAttribute("aria-label") || x.textContent) === repere); if (el) el.focus({ preventScroll: true }); }
  }
  rendre();
})();
