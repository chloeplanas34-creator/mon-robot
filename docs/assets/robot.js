(function () {
  "use strict";
  const tous = (selecteur, racine = document) => [...racine.querySelectorAll(selecteur)];

  // Le stockage peut être bloqué (navigation privée) : le site doit marcher quand même.
  const memoire = {
    lire(cle) { try { return localStorage.getItem(cle); } catch { return null; } },
    ecrire(cle, valeur) { try { localStorage.setItem(cle, valeur); } catch { /* rien */ } }
  };

  // Cases à cocher : l'état est gardé dans le navigateur.
  tous(".task-list-item input[type=checkbox]").forEach((caseACocher) => {
    const texte = caseACocher.closest("li").textContent.trim().replace(/\s+/g, " ");
    const cle = "robot:" + location.pathname + ":" + texte;
    const etat = memoire.lire(cle);
    if (etat !== null) caseACocher.checked = etat === "1";
    caseACocher.addEventListener("change", () => memoire.ecrire(cle, caseACocher.checked ? "1" : "0"));
  });

  tous("[data-imprimer]").forEach((bouton) => bouton.addEventListener("click", () => window.print()));

  // Câblage : un fil à la fois. Les légendes viennent de la liste numérotée qui suit le schéma.
  tous("[data-cablage]").forEach((figure) => {
    const fils = tous(".fil", figure);
    const legende = figure.querySelector(".legende-fil");
    let liste = figure.nextElementSibling;
    while (liste && liste.tagName !== "OL") liste = liste.nextElementSibling;
    const textes = liste ? tous(":scope > li", liste).map((li) => li.textContent.trim()) : [];
    let position = fils.length;

    function afficher(complet) {
      fils.forEach((fil, i) => {
        fil.classList.toggle("cache", i >= position);
        fil.classList.toggle("actif", !complet && i === position - 1);
      });
      legende.textContent = complet
        ? "Tous les fils sont affichés."
        : "Fil " + position + " sur " + fils.length + " : " + (textes[position - 1] || "");
      figure.querySelector('[data-fil="-1"]').disabled = !complet && position <= 1;
      figure.querySelector('[data-fil="1"]').disabled = !complet && position >= fils.length;
    }

    let complet = true;
    tous("[data-fil]", figure).forEach((bouton) => bouton.addEventListener("click", () => {
      const action = bouton.dataset.fil;
      if (action === "tout") {
        position = fils.length;
        complet = true;
      } else if (complet) {
        position = action === "1" ? 1 : fils.length;
        complet = false;
      } else {
        position = Math.min(fils.length, Math.max(1, position + Number(action)));
      }
      afficher(complet);
    }));
  });

  // Circuit simple
  tous("[data-circuit-bouton]").forEach((bouton) => bouton.addEventListener("click", () => {
    const figure = bouton.closest("figure");
    const ouvert = figure.dataset.circuit === "ouvert";
    figure.dataset.circuit = ouvert ? "ferme" : "ouvert";
    bouton.textContent = ouvert ? "Ouvrir l'interrupteur" : "Fermer l'interrupteur";
  }));

  // Pont en H
  tous("[data-sens]").forEach((bouton) => bouton.addEventListener("click", () => {
    const figure = bouton.closest("figure");
    figure.dataset.pont = bouton.dataset.sens;
    tous("[data-sens]", figure).forEach((b) => b.setAttribute("aria-pressed", String(b === bouton)));
  }));

  // PWM
  tous("[data-pwm]").forEach((figure) => {
    const curseur = figure.querySelector("input");
    const dessiner = () => {
      const valeur = Number(curseur.value);
      const large = valeur / 255 * 100;
      let trace = "M40 180";
      for (let i = 0; i < 4; i++) {
        const x = 40 + i * 100;
        if (valeur > 0) trace += "H" + x + "V60H" + (x + large) + (valeur < 255 ? "V180" : "");
      }
      figure.querySelector("[data-onde]").setAttribute("d", trace + "H440");
      figure.querySelector("output").textContent = valeur;
      const roue = figure.querySelector("[data-roue]");
      roue.style.animationPlayState = valeur === 0 ? "paused" : "running";
      if (valeur > 0) roue.style.setProperty("--duree", (0.75 * 255 / valeur).toFixed(2) + "s");
    };
    curseur.addEventListener("input", dessiner);
    dessiner();
  });

  // Vue éclatée
  tous("[data-eclate]").forEach((figure) => {
    const curseur = figure.querySelector("input");
    const placer = () => figure.style.setProperty("--e", 1 - Number(curseur.value) / 100);
    curseur.addEventListener("input", placer);
    placer();
  });
})();
