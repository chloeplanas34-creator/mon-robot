---
title: Le laboratoire robotique
hide:
  - toc
---

# Le laboratoire robotique

Ici, on invente. Le laboratoire est un **catalogue de projets** bonus, plus originaux et plus ambitieux que les 8 étapes du guide.

Chaque robot a sa fiche : sa mission, ses fonctions, ses pièces avec leurs prix, et toutes les étapes pour le fabriquer. Tu le découvres d'abord à l'écran. Ensuite, tu le fabriques pour de vrai, si tu en as envie.

<div class="lb-filtres" hidden>
<div class="lb-groupe" role="group" aria-label="Filtrer par thème"><span>Thème</span><button type="button" data-groupe="theme" data-valeur="tous" aria-pressed="true">Tous</button><button type="button" data-groupe="theme" data-valeur="organisation" aria-pressed="false">Organisation</button><button type="button" data-groupe="theme" data-valeur="concentration" aria-pressed="false">Concentration</button><button type="button" data-groupe="theme" data-valeur="nature" aria-pressed="false">Nature</button></div>
<div class="lb-groupe" role="group" aria-label="Filtrer par difficulté"><span>Difficulté</span><button type="button" data-groupe="niveau" data-valeur="tous" aria-pressed="true">Toutes</button><button type="button" data-groupe="niveau" data-valeur="1" aria-pressed="false">★☆☆ Facile</button><button type="button" data-groupe="niveau" data-valeur="2" aria-pressed="false">★★☆ Intermédiaire</button></div>
<p class="lb-compte-filtre" aria-live="polite" data-lb-compte-filtre></p>
</div>

<div class="lb-catalogue">
<article class="lb-carte" data-theme="organisation" data-niveau="2">
--8<-- "includes/labo/dailybot.html"
<div class="lb-carte-corps">
<span class="lb-etiquette">Organisation</span>
<h2>DailyBot</h2>
<p><strong>Ton robot assistant du quotidien.</strong></p>
<p>Il affiche ton programme, te rappelle tes tâches et tes habitudes, puis te guide étape par étape.</p>
<ul class="lb-puces"><li>Difficulté : <span aria-hidden="true">★★☆</span> 2 sur 3</li><li>Environ 4 heures</li><li>Environ 50 €</li></ul>
<div class="lb-carte-actions"><a class="md-button md-button--primary" href="dailybot/">Découvrir DailyBot</a><a class="md-button lb-lien" href="dailybot-composants/">Pièces et prix</a></div>
</div>
</article>
<article class="lb-carte" data-theme="concentration" data-niveau="2">
--8<-- "includes/labo/focusbot.html"
<div class="lb-carte-corps">
<span class="lb-etiquette">Concentration</span>
<h2>FocusBot</h2>
<p><strong>Ton compagnon de concentration.</strong></p>
<p>Il montre une seule tâche à la fois, donne des instructions simples, lance un minuteur avec des pauses et te prévient avec des lumières douces.</p>
<ul class="lb-puces"><li>Difficulté : <span aria-hidden="true">★★☆</span> 2 sur 3</li><li>Environ 3 heures</li><li>Environ 37 €</li></ul>
<div class="lb-carte-actions"><a class="md-button md-button--primary" href="focusbot/">Découvrir FocusBot</a><a class="md-button lb-lien" href="focusbot-composants/">Pièces et prix</a></div>
</div>
</article>
<article class="lb-carte" data-theme="nature" data-niveau="1">
--8<-- "includes/labo/greenbot.html"
<div class="lb-carte-corps">
<span class="lb-etiquette">Nature</span>
<h2>GreenBot</h2>
<p><strong>Ton robot jardinier.</strong></p>
<p>Il mesure l'humidité de la terre et la lumière, te rappelle de vérifier tes plantes et te donne des conseils d'entretien.</p>
<ul class="lb-puces"><li>Difficulté : <span aria-hidden="true">★☆☆</span> 1 sur 3</li><li>Environ 3 heures</li><li>Environ 41 €</li></ul>
<div class="lb-carte-actions"><a class="md-button md-button--primary" href="greenbot/">Découvrir GreenBot</a><a class="md-button lb-lien" href="greenbot-composants/">Pièces et prix</a></div>
</div>
</article>
</div>

<p class="lb-vide" data-lb-vide hidden>Aucun robot ne correspond à ces filtres. Choisis « Tous » pour tout revoir.</p>

## Lequel choisir ?

| | DailyBot | FocusBot | GreenBot |
| --- | --- | --- | --- |
| **Sa mission** | Organiser ta journée | Te concentrer, une chose à la fois | Aider tes plantes à pousser |
| **Il te parle avec** | Un écran, des yeux, un bras | Un écran et des lumières | Un écran et des lumières |
| **Il écoute** | 3 boutons et une horloge | 3 boutons et un minuteur | 2 capteurs et 2 boutons |
| **Difficulté** | ★★☆ | ★★☆ | ★☆☆ |
| **Durée** | environ 4 h | environ 3 h | environ 3 h |
| **Budget** | environ 50 € | environ 37 € | environ 41 € |
| **Pour commencer** | Le plus complet | Le plus personnalisable | Le plus simple à monter |

Les budgets comptent la carte Arduino et le câble USB. Si tu les as déjà, retire environ 15 € à chaque robot.

## Comment ça marche ?

1. **Découvre.** Essaie le robot dans la simulation. Aucune pièce n'est nécessaire.
2. **Imagine.** Change son nom, ses réglages et ses habitudes. La simulation écrit pour toi le bloc à copier dans le programme.
3. **Fabrique.** Suis les étapes, une par une, et teste à chaque fois.

## Es-tu prêt ?

Pour la simulation, oui ! Pour la fabrication, il vaut mieux savoir déjà :

- envoyer un programme à la carte : c'est l'[étape 3 du guide](../etapes/3-premier-programme.md) ;
- reconnaître les pièces et les broches : c'est l'[étape 1](../etapes/1-comprendre.md) ;
- travailler sans danger : c'est la page [La sécurité](../securite.md).

Tu n'as pas besoin d'avoir fini le robot qui évite les obstacles.
