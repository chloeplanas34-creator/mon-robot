---
title: FocusBot, le robot compagnon de concentration
---

# FocusBot, le robot compagnon de concentration

« Par quoi je commence ? » FocusBot t'aide à faire **une seule chose à la fois**. Posé sur ton bureau, il montre la tâche du moment, les étapes une par une, et il garde le temps pour toi.

<div class="lb-fiche">
--8<-- "includes/labo/focusbot.html"
<div>
<span class="lb-etiquette">Concentration et organisation</span>
<p><strong>Un petit robot calme, qui n'affiche jamais trop de choses.</strong></p>
<dl class="lb-chiffres">
<div><dt>Difficulté</dt><dd><span aria-hidden="true">★★☆</span> Intermédiaire<small>2 sur 3</small></dd></div>
<div><dt>Durée</dt><dd>Environ 3 heures<small>7 étapes</small></dd></div>
<div><dt>Budget</dt><dd>Environ 37 €<small>22 € avec la carte et le câble déjà là</small></dd></div>
<div><dt>Carte</dt><dd>Arduino Uno<small>sans Internet</small></dd></div>
</dl>
</div>
</div>

[Essayer la simulation](#la-simulation){ .md-button .md-button--primary }
[Voir les composants et les prix](focusbot-composants.md){ .md-button .lb-lien }
[Le fabriquer](focusbot-fabrication.md){ .md-button .lb-lien }

## Sa mission

<p class="lb-mission"><strong>Aider à démarrer, à rester sur une tâche, puis à faire une vraie pause, sans jamais mettre la pression.</strong></p>

FocusBot est pensé pour celles et ceux qui se laissent vite distraire ou qui se perdent dans une longue liste, par exemple les personnes avec un TDAH. Mais il peut aider tout le monde : pour réviser, ranger ou préparer son sac.

!!! info "Un outil du quotidien, pas un traitement"
    FocusBot est un petit assistant de bureau. Il ne soigne rien et ne remplace pas l'avis d'un professionnel de santé. Si tes difficultés d'attention te pèsent beaucoup, parles-en à un médecin ou à un adulte de confiance.

## Ce qu'il sait faire

<ul class="lb-fonctions">
<li><strong>Une seule tâche à la fois</strong> L'écran montre la tâche du moment. Les autres attendent.</li>
<li><strong>Des étapes simples</strong> Une seule instruction courte, par exemple « Ouvre ton cahier ». Tu appuies sur OK pour la suivante.</li>
<li><strong>Un minuteur avec pauses</strong> 25 minutes de concentration, puis 5 minutes de pause avec une idée : boire, t'étirer, regarder au loin.</li>
<li><strong>Des rappels</strong> Toutes les 45 minutes, par exemple : « Bois un verre ». Il te remet aussi sur une tâche <em>importante</em>.</li>
<li><strong>Des signaux lumineux</strong> Vert : je me concentre. Bleu : pause. Rouge qui clignote : un rappel.</li>
<li><strong>Tout se personnalise</strong> Durées, tâches, étapes, rappel et son. Tu peux même rendre le robot silencieux.</li>
</ul>

## La simulation

Voici FocusBot au travail. Ici, **1 seconde dure 1 minute**. Essaie ces trois missions :

1. Appuie sur **OK** pour avancer dans la tâche « Devoirs ». Remarque : il n'y a qu'une instruction à la fois.
2. Appuie sur **MINUTEUR**. Regarde la lumière verte et la barre. À la fin, la pause arrive toute seule.
3. Appuie sur **Déclencher le rappel**. Que montre l'écran ? Puis appuie sur **OK**.

<div id="focusbot" class="lb-sim">
<p>La simulation a besoin de JavaScript. Active-le dans ton navigateur pour l'essayer.</p>
</div>

La simulation suit les mêmes règles que le vrai programme. Seul le temps passe plus vite.

## Les composants

Les prix sont des estimations. La liste complète, avec le rôle de chaque pièce, est sur la page [Les composants de FocusBot](focusbot-composants.md).

| Pièce | Nombre | Prix |
| --- | ---: | ---: |
| Carte Arduino Uno compatible et câble USB | 1 | 15 € |
| Écran LCD 16×2 avec module I2C | 1 | 8,50 € |
| Boutons poussoirs | 3 | 1 € |
| LED 5 mm : verte, bleue, rouge | 3 | 1 € |
| Résistances 220 Ω | 3 | 1 € |
| Buzzer passif | 1 | 1 € |
| Plaque à trous et fils | 1 | 9 € |
| **Total** | | **environ 37&nbsp;€** |

## Les étapes de fabrication

Sept étapes, avec un test après chacune. Le détail, les schémas et le programme sont sur la page [Fabriquer FocusBot](focusbot-fabrication.md).

<ol class="lb-parcours">
<li><strong>L'alimentation et l'écran</strong>Branche la plaque à trous et l'écran. Premier « Bonjour ! ».<small>Environ 25 min · facile</small></li>
<li><strong>Les boutons et le buzzer</strong>Trois boutons pour répondre, un buzzer pour s'entendre.<small>Environ 25 min · facile</small></li>
<li><strong>Les trois lumières</strong>Verte, bleue et rouge, chacune avec sa résistance.<small>Environ 20 min · facile</small></li>
<li><strong>Le corps en carton</strong>Découpe la façade et installe l'écran et les lumières.<small>Environ 45 min · avec un adulte</small></li>
<li><strong>Le programme complet</strong>Envoie le programme : le robot prend vie.<small>Environ 15 min · moyen</small></li>
<li><strong>Tes réglages à toi</strong>Tes tâches, tes durées, tes rappels.<small>Environ 20 min · facile</small></li>
<li><strong>Le grand test</strong>Une vraie séance de travail avec FocusBot.<small>Environ 30 min · facile</small></li>
</ol>

[Fabriquer FocusBot](focusbot-fabrication.md){ .md-button .md-button--primary }

## Comment réfléchit-il ?

FocusBot répète toujours la même boucle, plusieurs fois par seconde :

1. Il regarde si tu **appuies sur un bouton**.
2. Il regarde si la période de concentration ou la pause est **terminée**.
3. Il regarde s'il est temps de te **rappeler** quelque chose.
4. Il met à jour son **écran**, ses **lumières** et son **son**.

Il n'est pas « intelligent » : il suit des règles. Mais des règles simples et calmes aident déjà beaucoup.

??? question "Pourquoi montrer une seule chose à la fois ?"
    Une longue liste peut décourager et disperser l'attention. Une seule petite étape est plus facile à commencer.

??? question "Pourquoi des pauses ?"
    Rester concentré longtemps fatigue. Une courte pause, bien prévue, aide à repartir. Le robot te la rappelle, donc tu n'as pas à regarder l'heure.

??? question "Et si les lumières ou les sons me gênent ?"
    Dans le programme, mets `SON` à `false` pour un robot silencieux. Les lumières clignotent lentement, mais tu peux aussi les remplacer par des lumières fixes. Chacun son confort !

## Ce qu'il ne sait pas faire

- Il n'entend pas et ne parle pas.
- Il ne se connecte ni à Internet, ni à ton téléphone. Tes tâches restent chez toi.
- Il n'a pas d'horloge : ses rappels comptent le temps depuis son démarrage.
- Il oublie les tâches faites quand on le débranche.

!!! warning "Un coup de pouce, pas une sécurité"
    Un fil peut se débrancher. N'utilise pas FocusBot pour une chose grave à ne pas oublier, comme un médicament.

[Voir les composants](focusbot-composants.md){ .md-button .md-button--primary }
