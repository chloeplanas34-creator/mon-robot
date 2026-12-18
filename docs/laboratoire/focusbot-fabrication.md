---
title: Fabriquer FocusBot
---

# Fabriquer FocusBot

Tu vas construire le robot en 7 étapes. Après chaque branchement, tu testes. Ainsi, tu trouves tout de suite un fil mal placé.

<div class="entete" data-lb-progression>
<div class="entete__ligne"><strong>Ta progression</strong> <span data-lb-compte>Coche les cases en bas de chaque étape</span></div>
<div class="progression" role="progressbar" aria-label="Progression de la fabrication" aria-valuemin="0" aria-valuemax="7" aria-valuenow="0"><span style="width: 0%"></span></div>
</div>

!!! danger "La règle à suivre à chaque étape"
    **Débranche le câble USB** avant de toucher aux fils. Vérifie tout, puis rebranche. Si une pièce chauffe ou sent le brûlé, débranche tout de suite.

!!! warning "Un projet expérimental"
    Les programmes sont vérifiés automatiquement : ils se compilent sans erreur. Mais nous n'avons pas encore monté ce robot en vrai. Avance doucement et teste à chaque étape.

## 1. L'alimentation et l'écran { #etape-1 }

**But :** afficher un premier message. **Durée :** environ 25 minutes.

Tu vas d'abord relier la plaque à trous à la carte : elle distribue le courant à toutes les pièces. Puis tu branches l'écran.

--8<-- "includes/labo/cablage-lcd.html"

1. Rouge : 5V de la carte → ligne + de la plaque à trous.
2. Noir : GND de la carte → ligne − de la plaque.
3. Rouge : ligne + → VCC de l'écran.
4. Noir : GND de l'écran → ligne −.
5. Vert : A4 de la carte → SDA de l'écran.
6. Jaune : A5 de la carte → SCL de l'écran.

Utilise des fils mâle-femelle : le côté femelle se place sur les broches de l'écran. Les broches SDA et SCL de la carte sont près de la prise USB, juste à côté de la broche AREF. Leur nom est parfois imprimé seulement sur le côté ou au dos.

### Installer la bibliothèque

Une bibliothèque est un morceau de programme déjà écrit. Elle évite de tout refaire.

1. Ouvre le logiciel Arduino.
2. Clique sur **Outils**, puis sur **Gérer les bibliothèques**.
3. Installe **LiquidCrystal I2C**, de Frank de Brabander.

### Envoyer le programme de test

Il sert aux étapes 1, 2 et 3. Tu ne l'envoies qu'une fois.

??? example "Voir le programme de test"
    ```cpp title="labo_focusbot_test.ino"
    --8<-- "arduino/labo_focusbot_test/labo_focusbot_test.ino"
    ```

!!! success "Vérification"
    L'écran affiche « Bonjour ! » et « Test FocusBot ».

!!! bug "Erreurs fréquentes"
    - **L'écran est allumé, mais vide.** Tourne doucement la petite vis bleue au dos. Elle règle le contraste.
    - **Toujours rien ?** Ouvre le **moniteur série** sur 9600, puis appuie sur le bouton RESET de la carte. Si tu lis `0x3F` et pas `0x27`, change `ADRESSE_ECRAN` dans le programme.
    - **Rien ne s'allume du tout.** Vérifie les deux fils rouge et noir qui vont de la carte à la plaque.

- [ ] Mon écran affiche un message

## 2. Les boutons et le buzzer { #etape-2 }

**But :** répondre au robot, et l'entendre. **Durée :** environ 25 minutes.

Débranche le câble USB. Pose les 3 boutons sur la plaque, **à cheval sur la rainure centrale**. Pour chaque bouton, utilise deux pattes **en diagonale** : tu es sûr de ne pas te tromper.

--8<-- "includes/labo/cablage-focus-boutons.html"

1. Bleu : broche 2 → bouton OK.
2. Violet : broche 3 → bouton MINUTEUR.
3. Gris : broche 4 → bouton AUTRE.
4. Vert : broche 8 → patte + du buzzer.
5. Noir : bouton OK, patte en diagonale → ligne −.
6. Noir : bouton MINUTEUR, patte en diagonale → ligne −.
7. Noir : bouton AUTRE, patte en diagonale → ligne −.
8. Noir : patte − du buzzer → ligne −.

!!! success "Vérification"
    Rebranche. Chaque bouton affiche son nom et joue une note différente.

!!! bug "Erreurs fréquentes"
    - **Un bouton semble toujours appuyé.** Tourne-le d'un quart de tour.
    - **Aucun bouton ne marche.** Vérifie le fil noir entre GND et la ligne −, fait à l'étape 1.
    - **Le son est très faible.** Ton buzzer a peut-être un autocollant dessus. Retire-le.

- [ ] Mes trois boutons répondent

## 3. Les trois lumières { #etape-3 }

**But :** donner au robot ses signaux. **Durée :** environ 20 minutes.

Débranche le câble USB. Pour chaque lumière, la résistance se place entre la broche et la **patte longue** de la LED. Elle limite le courant : sans elle, la LED peut griller.

--8<-- "includes/labo/cablage-focus-lumieres.html"

1. Vert : broche 5 → résistance 220 Ω → patte longue de la LED verte.
2. Bleu : broche 6 → résistance 220 Ω → patte longue de la LED bleue.
3. Rouge : broche 7 → résistance 220 Ω → patte longue de la LED rouge.
4. Noir : patte courte de la LED verte → ligne −.
5. Noir : patte courte de la LED bleue → ligne −.
6. Noir : patte courte de la LED rouge → ligne −.

!!! success "Vérification"
    Rebranche. OK allume la LED verte, MINUTEUR la bleue et AUTRE la rouge.

!!! bug "Erreurs fréquentes"
    - **Une LED reste éteinte.** Retourne-la : la patte longue va vers la résistance.
    - **Deux LED s'allument ensemble.** Leurs pattes ou leurs résistances se touchent. Écarte-les.

- [ ] Mes trois lumières s'allument

## 4. Le corps en carton { #etape-4 }

**But :** lui donner un visage. **Durée :** environ 45 minutes.

Prends une boîte d'au moins 18 cm de large, 16 cm de haut et 10 cm de profondeur. Débranche le câble USB.

--8<-- "includes/labo/patron-focus.html"

1. Dessine les trous sur la façade.
2. Découpe la fenêtre de l'écran et perce les trois trous des lumières.
3. Découpe une ouverture à l'arrière, pour le câble et l'air.
4. Fixe l'écran derrière la façade, avec du ruban adhésif.
5. Fixe les trois LED dans leurs trous : verte, bleue, rouge, de gauche à droite. Utilise des fils mâle-femelle.
6. Laisse la plaque à trous **devant** le robot : les boutons restent faciles à toucher.
7. Écris le nom des boutons : OK, MINUTEUR, AUTRE.
8. Décore, mais **simplement** : un robot trop chargé distrait !

!!! jeunes "Pour les plus jeunes"
    Demande à un adulte de découper avec le cutter.

!!! warning "Attention aux contacts"
    Ne colle pas d'aluminium ni de peinture métallique dans la boîte. Les pattes des LED ne doivent pas se toucher.

<div class="photo">Le corps de FocusBot terminé.</div>

- [ ] Mon robot a un corps

## 5. Le programme complet { #etape-5 }

**But :** lui apprendre à t'accompagner. **Durée :** environ 15 minutes.

1. Copie le programme ci-dessous dans le logiciel Arduino.
2. Si tu as changé `ADRESSE_ECRAN` à l'étape 1, change-la ici aussi.
3. Pour un premier essai rapide, mets `SECONDES_PAR_MINUTE` à `1` : une minute dure alors une seconde.
4. Branche le câble USB et téléverse.

??? example "Voir le programme complet"
    ```cpp title="labo_focusbot.ino"
    --8<-- "arduino/labo_focusbot/labo_focusbot.ino"
    ```

!!! success "Vérification"
    Le robot dit « Bonjour ! ». Puis il montre une tâche et sa première étape. OK passe à l'étape suivante.

!!! tip "Comment ça se passe ?"
    **OK** : étape suivante. **MINUTEUR** : lance ou arrête la concentration. **AUTRE** : change de tâche. À la fin de la période, la LED bleue s'allume : c'est la pause.

- [ ] Le programme complet fonctionne

## 6. Tes réglages à toi { #etape-6 }

**But :** remplacer l'exemple par tes vraies tâches. **Durée :** environ 20 minutes.

1. Ouvre la [simulation](focusbot.md#la-simulation) et personnalise le robot : durées, tâches, étapes, rappel.
2. Clique sur **Copier le bloc**.
3. Dans le logiciel Arduino, sélectionne tout ce qui va de la ligne `DEBUT` à la ligne `FIN`, ces deux lignes comprises.
4. Colle ton bloc à la place, puis téléverse.

!!! tip "Commence petit"
    Trois tâches de trois étapes suffisent. Écris des étapes **courtes** et qui commencent par un verbe : « Ouvre ton cahier ». Évite les listes longues.

- [ ] Mon robot connaît mes tâches

## 7. Le grand test { #etape-7 }

**But :** vivre une vraie séance avec lui. **Durée :** environ 30 minutes.

1. Remets `SECONDES_PAR_MINUTE` à `60`, puis téléverse.
2. Choisis une vraie tâche. Appuie sur MINUTEUR et travaille jusqu'à la pause.
3. Essaie aussi AUTRE, puis laisse le rappel arriver et appuie sur OK.
4. Pour l'utiliser sans ordinateur, branche le câble sur un **chargeur USB de bonne qualité**.

!!! danger "La nuit et en ton absence"
    Débranche le robot.

!!! tip "Si ça ne te convient pas"
    Change les durées, supprime le rappel avec `RAPPEL_MINUTES = 0` ou coupe le son avec `SON = false`. Un bon outil est un outil réglé pour toi.

- [ ] J'ai travaillé une séance avec FocusBot

## Et après ?

- Ajoute l'horloge DS3231 de [DailyBot](dailybot-composants.md) pour des rappels à heure fixe.
- Remplace les trois LED par une seule LED de couleur changeante.
- Invente une récompense : une petite mélodie quand tu finis toutes les tâches.
