---
title: GreenBot, le robot jardinier
---

# GreenBot, le robot jardinier

« Ma plante a-t-elle soif ? » GreenBot connaît la réponse. Un capteur planté dans la terre mesure l'humidité, un autre mesure la lumière, et le robot te dit quoi faire.

<div class="lb-fiche">
--8<-- "includes/labo/greenbot.html"
<div>
<span class="lb-etiquette">Nature et capteurs</span>
<p><strong>Un petit jardinier qui surveille ta plante jour et nuit.</strong></p>
<dl class="lb-chiffres">
<div><dt>Difficulté</dt><dd><span aria-hidden="true">★☆☆</span> Facile<small>1 sur 3</small></dd></div>
<div><dt>Durée</dt><dd>Environ 3 heures<small>7 étapes</small></dd></div>
<div><dt>Budget</dt><dd>Environ 41 €<small>26 € avec la carte et le câble déjà là</small></dd></div>
<div><dt>Capteurs</dt><dd>Humidité et lumière<small>2 capteurs</small></dd></div>
</dl>
</div>
</div>

[Essayer la simulation](#la-simulation){ .md-button .md-button--primary }
[Voir les composants et les prix](greenbot-composants.md){ .md-button .lb-lien }
[Le fabriquer](greenbot-fabrication.md){ .md-button .lb-lien }

## Sa mission

<p class="lb-mission"><strong>Aider une plante à rester en bonne santé : ni trop sèche, ni trop mouillée, ni dans le noir.</strong></p>

GreenBot ne remplace pas ton œil de jardinier. Il t'aide à ne rien oublier et t'apprend à lire ce dont ta plante a besoin. C'est toi qui arroses : le robot te prévient.

## Ce qu'il sait faire

<ul class="lb-fonctions">
<li><strong>Mesurer l'humidité</strong> Un capteur planté dans la terre dit si elle est sèche, bien humide ou trop mouillée.</li>
<li><strong>Mesurer la lumière</strong> Une photorésistance dit s'il y a trop peu de lumière, assez, ou trop de soleil.</li>
<li><strong>Montrer l'état d'un coup d'œil</strong> Vert : tout va bien. Jaune : à surveiller. Rouge qui clignote : la terre est trop sèche.</li>
<li><strong>Rappeler de vérifier</strong> Toutes les 24 heures, par exemple, il sonne pour te dire d'aller voir ta plante.</li>
<li><strong>Donner des conseils</strong> « Arrose un peu », « Va près de la fenêtre », « Tourne le pot »…</li>
<li><strong>S'adapter à ta plante</strong> Basilic, menthe, cactus… Tu choisis ta plante et le robot règle ses seuils.</li>
</ul>

## La simulation

Voici GreenBot devant une plante. Essaie ces trois missions :

1. Baisse le curseur **Humidité de la terre** sous 40 %. Que se passe-t-il ? Quel conseil donne-t-il ?
2. Baisse le curseur **Lumière reçue** sous 30 %. Quelle lumière s'allume ?
3. Dans « Choisis et règle ta plante », choisis le **Cactus**. Les mêmes mesures donnent-elles le même résultat ?

<div id="greenbot" class="lb-sim">
<p>La simulation a besoin de JavaScript. Active-le dans ton navigateur pour l'essayer.</p>
</div>

La simulation suit les mêmes règles que le vrai programme.

## Les composants

Les prix sont des estimations. La liste complète, avec le rôle de chaque pièce, est sur la page [Les composants de GreenBot](greenbot-composants.md).

| Pièce | Nombre | Prix |
| --- | ---: | ---: |
| Carte Arduino Uno compatible et câble USB | 1 | 15 € |
| Écran LCD 16×2 avec module I2C | 1 | 8,50 € |
| Capteur d'humidité du sol capacitif | 1 | 3 € |
| Photorésistance (LDR) | 1 | 1 € |
| LED, résistances, buzzer et 2 boutons | 1 lot | 4 € |
| Plaque à trous et fils | 1 | 9 € |
| **Total** | | **environ 41&nbsp;€** |

## Les étapes de fabrication

Sept étapes, avec un test après chacune. Le détail, les schémas et le programme sont sur la page [Fabriquer GreenBot](greenbot-fabrication.md).

<ol class="lb-parcours">
<li><strong>L'alimentation et l'écran</strong>Branche la plaque à trous et l'écran. Premier message.<small>Environ 25 min · facile</small></li>
<li><strong>Les deux capteurs</strong>Humidité et lumière, avec leurs valeurs à l'écran.<small>Environ 30 min · moyen</small></li>
<li><strong>Lumières, buzzer et boutons</strong>Les signaux du robot et ses deux boutons.<small>Environ 30 min · facile</small></li>
<li><strong>Le corps du robot</strong>Un boîtier au sec, à côté du pot.<small>Environ 40 min · avec un adulte</small></li>
<li><strong>Le programme complet</strong>Envoie le programme et règle le capteur.<small>Environ 20 min · moyen</small></li>
<li><strong>Ta plante à toi</strong>Choisis ta plante et ses seuils.<small>Environ 15 min · facile</small></li>
<li><strong>Le grand test</strong>Une semaine avec GreenBot.<small>Environ 20 min · facile</small></li>
</ol>

[Fabriquer GreenBot](greenbot-fabrication.md){ .md-button .md-button--primary }

## Comment réfléchit-il ?

GreenBot répète toujours la même boucle :

1. Il lit le **capteur d'humidité** et la **photorésistance**, plusieurs fois, et fait la moyenne.
2. Il transforme les mesures en **pourcentages**.
3. Il compare avec les **seuils** de ta plante.
4. Il allume la bonne **lumière** et choisit un **conseil**.
5. Il regarde si c'est l'heure de te **rappeler** de vérifier.

Il n'est pas « intelligent » : il compare des nombres. Mais c'est exactement comme cela que fonctionnent beaucoup de vrais systèmes d'arrosage.

??? question "Pourquoi un pourcentage ?"
    Le capteur donne un nombre entre 0 et 1023, difficile à comprendre. « 52 % d'humidité » parle mieux. Pour passer de l'un à l'autre, le robot a besoin de deux repères : la terre sèche et l'eau. C'est le **calibrage**, à l'étape 5.

??? question "Pourquoi un capteur « capacitif » ?"
    Les capteurs à deux pointes en métal rouillent dans l'humidité. Le capteur capacitif mesure sans que le métal touche l'eau : il dure beaucoup plus longtemps.

??? question "Pourquoi GreenBot n'arrose-t-il pas tout seul ?"
    Une pompe demande de l'eau près de l'électricité : c'est plus dangereux et plus compliqué. Avec GreenBot, tu gardes la main, et tu apprends à connaître ta plante.

## Ce qu'il ne sait pas faire

- Il n'arrose pas et ne parle pas.
- Il ne se connecte ni à Internet, ni à ton téléphone.
- Il ne reconnaît pas la plante : c'est toi qui choisis les seuils.
- Il ne remplace pas ton œil : regarde aussi les feuilles !

!!! warning "Électricité et eau ne font pas bon ménage"
    Seule la partie basse du capteur d'humidité va dans la terre. La carte, la plaque à trous et les fils restent **toujours au sec**. Ne les pose pas sous le pot, ni là où l'eau peut couler.

[Voir les composants](greenbot-composants.md){ .md-button .md-button--primary }
