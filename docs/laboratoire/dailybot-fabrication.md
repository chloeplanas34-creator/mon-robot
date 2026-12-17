---
title: Fabriquer DailyBot
---

# Fabriquer DailyBot

Tu vas construire le robot en 7 étapes. Après chaque branchement, tu testes. Ainsi, tu trouves tout de suite un fil mal placé.

<div class="entete" data-lb-progression>
<div class="entete__ligne"><strong>Ta progression</strong> <span data-lb-compte>Coche les cases en bas de chaque étape</span></div>
<div class="progression" role="progressbar" aria-label="Progression de la fabrication" aria-valuemin="0" aria-valuemax="7" aria-valuenow="0"><span style="width: 0%"></span></div>
</div>

!!! danger "La règle à suivre à chaque étape"
    **Débranche le câble USB** avant de toucher aux fils. Vérifie tout, puis rebranche. Si une pièce chauffe ou sent le brûlé, débranche tout de suite.

!!! warning "Un projet expérimental"
    Les deux programmes sont vérifiés automatiquement : ils se compilent sans erreur. Mais nous n'avons pas encore monté ce robot en vrai. Avance doucement et teste à chaque étape.

## 1. L'écran et l'horloge

**But :** afficher l'heure.

Mets d'abord la pile dans l'horloge, le **+** visible vers le haut. Puis branche les fils.

--8<-- "includes/labo/cablage-ecran.html"

1. Noir : GND de la carte → GND de l'écran.
2. Vert : A4 de la carte → SDA de l'écran.
3. Jaune : A5 de la carte → SCL de l'écran.
4. Noir : un autre GND de la carte → GND de l'horloge.
5. Jaune : SCL de la carte → SCL de l'horloge.
6. Vert : SDA de la carte → SDA de l'horloge.
7. Rouge : 5V de la carte → ligne + de la plaque à trous.
8. Rouge : ligne + de la plaque → VCC de l'écran.
9. Orange : 3.3V de la carte → VCC de l'horloge.

Les broches SDA et SCL de la carte sont près de la prise USB, juste à côté de la broche AREF. Leur nom est parfois imprimé seulement sur le côté ou au dos.

!!! danger "L'horloge va sur 3.3V, pas sur 5V"
    Certains modules essaient de recharger leur pile. Une CR2032 n'est **pas** rechargeable : elle pourrait chauffer ou fuir. Avec 3.3V, on évite ce problème.

### Installer les bibliothèques

Une bibliothèque est un morceau de programme déjà écrit. Elle évite de tout refaire.

1. Ouvre le logiciel Arduino.
2. Clique sur **Outils**, puis sur **Gérer les bibliothèques**.
3. Installe **LiquidCrystal I2C**, de Frank de Brabander.
4. Installe **RTClib**, d'Adafruit. Si on te propose d'installer aussi ses dépendances, accepte.
5. Vérifie que **Servo**, d'Arduino, est installée.

### Envoyer le programme de test

Il sert aux étapes 1, 2 et 3. Tu ne l'envoies qu'une fois.

??? example "Voir le programme de test"
    ```cpp title="labo_dailybot_test.ino"
    --8<-- "arduino/labo_dailybot_test/labo_dailybot_test.ino"
    ```

!!! success "Vérification"
    L'écran affiche « Bonjour ! » et l'heure. Les secondes avancent.

!!! bug "Erreurs fréquentes"
    - **L'écran est allumé, mais vide.** Tourne doucement la petite vis bleue au dos. Elle règle le contraste.
    - **Toujours rien ?** Ouvre le **moniteur série** sur 9600, puis appuie sur le bouton RESET de la carte. Si tu lis `0x3F` et pas `0x27`, change `ADRESSE_ECRAN` dans le programme.
    - **« Horloge absente » s'affiche.** Vérifie SDA et SCL : ils sont peut-être échangés.

- [ ] Mon écran affiche l'heure

## 2. Les boutons et le buzzer

**But :** répondre au robot, et l'entendre.

Débranche le câble USB. Pose les 3 boutons sur la plaque, **à cheval sur la rainure centrale**. Pour chaque bouton, utilise deux pattes **en diagonale** : tu es sûr de ne pas te tromper.

--8<-- "includes/labo/cablage-boutons.html"

1. Bleu : broche 2 → bouton OK.
2. Violet : broche 3 → bouton PLUS TARD.
3. Gris : broche 4 → bouton PROG.
4. Vert : broche 8 → patte + du buzzer.
5. Noir : bouton OK, patte en diagonale → ligne −.
6. Noir : bouton PLUS TARD, patte en diagonale → ligne −.
7. Noir : bouton PROG, patte en diagonale → ligne −.
8. Noir : patte − du buzzer → ligne −.
9. Noir : GND de la carte → ligne −.

Il te manque un GND ? La carte en a trois : deux à côté de 5V, et un près de la broche 13.

!!! success "Vérification"
    Rebranche. Chaque bouton affiche son nom et joue une note différente.

!!! bug "Erreurs fréquentes"
    - **Un bouton semble toujours appuyé.** Tourne-le d'un quart de tour.
    - **Aucun bouton ne marche.** Vérifie le fil noir entre GND et la ligne −.
    - **Le son est très faible.** Ton buzzer a peut-être un autocollant dessus. Retire-le.

- [ ] Mes trois boutons répondent

## 3. Les yeux et le bras

**But :** rendre le robot vivant.

Débranche le câble USB. Pour chaque œil, la résistance se place entre la broche et la **patte longue** de la LED. Elle limite le courant : sans elle, la LED peut griller.

--8<-- "includes/labo/cablage-yeux.html"

1. Jaune : broche 5 → résistance 220 Ω → patte longue de la LED gauche.
2. Vert : broche 6 → résistance 220 Ω → patte longue de la LED droite.
3. Noir : patte courte de la LED gauche → ligne −.
4. Noir : patte courte de la LED droite → ligne −.
5. Orange : broche 9 → fil orange du servomoteur.
6. Marron : fil marron du servomoteur → ligne −.
7. Rouge : ligne + → fil rouge du servomoteur.

!!! success "Vérification"
    Rebranche, puis appuie sur OK. Les yeux s'allument et le servomoteur bouge.

!!! bug "Erreurs fréquentes"
    - **Un œil reste éteint.** Retourne la LED : la patte longue va vers la résistance.
    - **L'écran s'éteint quand le bras bouge.** Le moteur prend trop de courant. Débranche, puis vérifie que rien ne bloque le bras. Essaie aussi une autre prise USB.

- [ ] Les yeux s'allument et le bras bouge

## 4. Le corps en carton

**But :** lui donner une tête.

Prends une boîte d'au moins 18 cm de large, 16 cm de haut et 10 cm de profondeur. Débranche le câble USB.

--8<-- "includes/labo/patron.html"

1. Dessine les trous sur la façade.
2. Découpe la fenêtre de l'écran et perce les yeux.
3. Découpe une ouverture à l'arrière, pour le câble et l'air.
4. Fixe l'écran et les LED derrière la façade. Utilise des fils mâle-femelle pour les LED.
5. Fixe le servomoteur sur le côté, son axe vers l'extérieur.
6. Découpe un bras léger en carton. Fixe-le sur la petite hélice du servomoteur.
7. Laisse la plaque à trous **devant** le robot : les boutons restent faciles à toucher.
8. Décore ! Dessine une bouche, ajoute une antenne, écris le nom des boutons.

!!! jeunes "Pour les plus jeunes"
    Demande à un adulte de découper avec le cutter.

!!! warning "Attention aux contacts"
    Ne colle pas d'aluminium ni de peinture métallique dans la boîte. Les pattes des deux LED ne doivent pas se toucher.

<div class="photo">Le corps de DailyBot terminé.</div>

- [ ] Mon robot a un corps

## 5. Le programme complet

**But :** lui apprendre à suivre une journée.

1. Copie le programme ci-dessous dans le logiciel Arduino.
2. Si tu as changé `ADRESSE_ECRAN` à l'étape 1, change-la ici aussi.
3. Branche le câble USB et téléverse.

??? example "Voir le programme complet"
    ```cpp title="labo_dailybot.ino"
    --8<-- "arduino/labo_dailybot/labo_dailybot.ino"
    ```

!!! success "Vérification"
    Le robot dit « Bonjour ! ». Puis il affiche l'heure et la prochaine activité.

!!! tip "L'heure est fausse ?"
    Mets `REGLER_HEURE` à `true` et téléverse. Remets ensuite `false` et téléverse encore. Sinon, l'heure reviendrait en arrière à chaque démarrage. Fais la même chose au changement d'heure, en mars et en octobre.

- [ ] Le programme complet fonctionne

## 6. Ta journée à toi

**But :** remplacer l'exemple par ton vrai programme.

1. Ouvre la [simulation](dailybot.md#la-simulation) et règle ta journée.
2. Clique sur **Copier le bloc**.
3. Dans le logiciel Arduino, sélectionne tout ce qui va de la ligne `DEBUT` à la ligne `FIN`, ces deux lignes comprises.
4. Colle ton bloc à la place, puis téléverse.

!!! tip "Commence petit"
    Trois activités suffisent pour la première semaine. Un robot qui sonne tout le temps finit débranché !

- [ ] Mon robot connaît ma journée

## 7. Le grand test

**But :** vivre une vraie journée avec lui.

1. Pour un test rapide, prévois une activité dans 5 minutes.
2. Attends le rappel, puis suis les étapes avec OK.
3. Essaie aussi PLUS TARD.
4. Pour l'utiliser sans ordinateur, branche le câble sur un **chargeur USB de bonne qualité**.

!!! danger "La nuit et en ton absence"
    Débranche le robot. Il garde l'heure grâce à sa pile.

- [ ] J'ai passé une journée avec DailyBot

## Et après ?

- Change les notes de la musique dans la fonction `feliciter()`.
- Fais faire au bras un geste différent pour les habitudes.
- Invente un deuxième visage en carton, pour les vacances.
