---
title: DailyBot, le robot du quotidien
---

# DailyBot, le robot du quotidien

« Qu'est-ce que je dois faire, maintenant ? » DailyBot connaît la réponse. Posé sur ton bureau, il t'aide à organiser ta journée.

[Essayer la simulation](#la-simulation){ .md-button .md-button--primary }
[Voir les composants](dailybot-composants.md){ .md-button .lb-lien }
[Le fabriquer](dailybot-fabrication.md){ .md-button .lb-lien }

## Ce qu'il sait faire

<ul class="lb-fonctions">
<li><strong>Afficher ton programme</strong> L'écran montre l'heure et la prochaine activité.</li>
<li><strong>Te rappeler tes tâches</strong> À l'heure prévue, ses yeux clignotent, il sonne et il te salue.</li>
<li><strong>Soutenir tes habitudes</strong> Par exemple : boire de l'eau toutes les 2 heures.</li>
<li><strong>Te guider pas à pas</strong> Il montre une seule instruction à la fois. Tu appuies sur OK pour passer à la suivante.</li>
<li><strong>Attendre un peu</strong> Pas prêt ? Le bouton PLUS TARD te donne 5 minutes.</li>
<li><strong>T'encourager</strong> Quand tu as fini, il joue une petite musique.</li>
</ul>

## La simulation

Voici une journée avec DailyBot. Essaie ces trois missions :

1. Appuie sur **Aller au prochain rappel**, puis sur **OK** jusqu'à la fin de l'activité.
2. Au rappel suivant, appuie sur **PLUS TARD**. Que se passe-t-il 5 minutes après ?
3. Appuie sur **PROG** pour voir toute la journée.

<div id="dailybot">
--8<-- "includes/labo/dailybot.html"
<p>La simulation a besoin de JavaScript. Active-le dans ton navigateur pour l'essayer.</p>
</div>

La simulation suit les mêmes règles que le vrai programme. Seul le temps passe plus vite.

## Comment réfléchit-il ?

DailyBot répète toujours la même boucle, plusieurs fois par seconde :

1. Il lit l'heure sur son **horloge**.
2. Il regarde si une activité doit commencer.
3. Il regarde si tu appuies sur un **bouton**.
4. Il met à jour son **écran**, ses **yeux**, son **son** et son **bras**.

Il n'est pas « intelligent » : il suit des règles. Mais des règles bien choisies rendent déjà un robot très utile.

??? question "Pourquoi montrer une seule instruction à la fois ?"
    Une longue liste peut décourager. Une petite étape est plus facile à commencer.

??? question "Pourquoi ajouter une horloge ? La carte ne connaît pas l'heure ?"
    Non. La carte sait compter le temps, mais elle oublie tout quand on la débranche. Le module horloge a sa propre pile : il garde l'heure.

## Ce qu'il ne sait pas faire

- Il n'entend pas et ne parle pas.
- Il ne se connecte ni à Internet, ni à ton téléphone. Ton programme reste chez toi.
- Il oublie les activités cochées quand on le débranche.

!!! warning "Un coup de pouce, pas une sécurité"
    Un fil peut se débrancher. N'utilise pas DailyBot pour une chose grave à oublier, comme un médicament.

[Voir les composants](dailybot-composants.md){ .md-button .md-button--primary }
