---
title: Fabriquer GreenBot
---

# Fabriquer GreenBot

Tu vas construire le robot en 7 étapes. Après chaque branchement, tu testes. Ainsi, tu trouves tout de suite un fil mal placé.

<div class="entete" data-lb-progression>
<div class="entete__ligne"><strong>Ta progression</strong> <span data-lb-compte>Coche les cases en bas de chaque étape</span></div>
<div class="progression" role="progressbar" aria-label="Progression de la fabrication" aria-valuemin="0" aria-valuemax="7" aria-valuenow="0"><span style="width: 0%"></span></div>
</div>

!!! danger "La règle à suivre à chaque étape"
    **Débranche le câble USB** avant de toucher aux fils. Vérifie tout, puis rebranche. Si une pièce chauffe ou sent le brûlé, débranche tout de suite.

!!! danger "Pas d'eau près de l'électronique"
    La carte, la plaque à trous et les fils restent **toujours au sec**. Seule la partie basse du capteur d'humidité va dans la terre. Arrose ta plante **loin du robot**, ou débranche-le avant.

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
    ```cpp title="labo_greenbot_test.ino"
    --8<-- "arduino/labo_greenbot_test/labo_greenbot_test.ino"
    ```

!!! success "Vérification"
    L'écran affiche « Test GreenBot », puis les valeurs des capteurs (elles n'ont pas encore de sens : les capteurs ne sont pas branchés).

!!! bug "Erreurs fréquentes"
    - **L'écran est allumé, mais vide.** Tourne doucement la petite vis bleue au dos. Elle règle le contraste.
    - **Toujours rien ?** Ouvre le **moniteur série** sur 9600, puis appuie sur le bouton RESET de la carte. Si tu lis `0x3F` et pas `0x27`, change `ADRESSE_ECRAN` dans le programme.

- [ ] Mon écran affiche un message

## 2. Les deux capteurs { #etape-2 }

**But :** donner des sens au robot. **Durée :** environ 30 minutes.

Débranche le câble USB. Pose la photorésistance sur la plaque. Place ensuite la résistance de 10 kΩ **dans la même petite rangée** qu'une des pattes de la photorésistance : elles doivent se toucher par le métal de la plaque.

--8<-- "includes/labo/cablage-capteurs.html"

1. Rouge : ligne + → VCC du capteur d'humidité.
2. Noir : GND du capteur d'humidité → ligne −.
3. Orange : A0 de la carte → AOUT du capteur d'humidité.
4. Rouge : ligne + → patte 1 de la photorésistance.
5. Vert : A1 de la carte → patte 2 de la photorésistance, la rangée où se trouve aussi la résistance.
6. Noir : l'autre patte de la résistance de 10 kΩ → ligne −.

!!! success "Vérification"
    Rebranche. Sur l'écran, la valeur de la lumière change quand tu caches la photorésistance avec ta main ou que tu l'approches d'une lampe. La valeur de l'humidité change quand tu touches le capteur avec un doigt humide.

!!! bug "Erreurs fréquentes"
    - **La valeur de la lumière ne bouge pas.** Vérifie que la résistance et la photorésistance sont dans la même rangée, celle du fil vert.
    - **Le nombre d'humidité vaut toujours 0 ou 1023.** Un fil est débranché. Revérifie le fil orange.

### Calibrer le capteur d'humidité

Le robot a besoin de deux repères pour calculer un pourcentage. Note les nombres lus sur l'écran :

1. **Capteur sec, à l'air libre :** note la valeur. Elle vaut environ 560. C'est ta `VALEUR_SEC`.
2. **Capteur plongé dans un verre d'eau**, seulement jusqu'à la ligne blanche : note la valeur. Elle vaut environ 270. C'est ta `VALEUR_EAU`.
3. **Photorésistance cachée par la main :** c'est ta `VALEUR_NOIR`. Sous une lampe, c'est ta `VALEUR_SOLEIL`.

!!! danger "Au dessus de la ligne, il y a de l'électronique"
    Ne mouille jamais la partie haute du capteur. Essuie-le bien avant de le rebrancher.

- [ ] Mes deux capteurs réagissent
- [ ] J'ai noté mes quatre valeurs de calibrage

## 3. Les lumières, le buzzer et les boutons { #etape-3 }

**But :** donner au robot de quoi s'exprimer. **Durée :** environ 30 minutes.

Débranche le câble USB. Pour chaque lumière, la résistance de 220 Ω se place entre la broche et la **patte longue** de la LED. Elle limite le courant : sans elle, la LED peut griller. Fais attention à ne pas confondre avec la résistance de 10 kΩ.

--8<-- "includes/labo/cablage-green-signaux.html"

1. Vert : broche 5 → résistance 220 Ω → patte longue de la LED verte.
2. Jaune : broche 6 → résistance 220 Ω → patte longue de la LED jaune.
3. Rouge : broche 7 → résistance 220 Ω → patte longue de la LED rouge.
4. Orange : broche 8 → patte + du buzzer.
5. Bleu : broche 2 → bouton CONSEIL.
6. Violet : broche 3 → bouton VÉRIFIÉ.
7. Noir : patte courte de la LED verte → ligne −.
8. Noir : patte courte de la LED jaune → ligne −.
9. Noir : patte courte de la LED rouge → ligne −.
10. Noir : patte − du buzzer → ligne −.
11. Noir : bouton CONSEIL, patte en diagonale → ligne −.
12. Noir : bouton VÉRIFIÉ, patte en diagonale → ligne −.

Pose les 2 boutons **à cheval sur la rainure centrale** de la plaque. Pour chaque bouton, utilise deux pattes **en diagonale**.

!!! success "Vérification"
    Rebranche. Chaque appui sur CONSEIL allume une autre lumière. VÉRIFIÉ joue une note.

!!! bug "Erreurs fréquentes"
    - **Une LED reste éteinte.** Retourne-la : la patte longue va vers la résistance.
    - **Un bouton semble toujours appuyé.** Tourne-le d'un quart de tour.
    - **Le son est très faible.** Ton buzzer a peut-être un autocollant dessus. Retire-le.

- [ ] Mes lumières, mon buzzer et mes boutons marchent

## 4. Le corps du robot { #etape-4 }

**But :** protéger l'électronique et lui donner un visage. **Durée :** environ 40 minutes.

L'idée : le robot **ressemble à un pot de fleurs**, mais son électronique est dans un boîtier **à côté du pot**, jamais dessous. Seul le capteur d'humidité va dans la terre.

1. Prends une boîte en carton d'au moins 18 cm de large, 12 cm de haut et 10 cm de profondeur. Débranche le câble USB.
2. Découpe une fenêtre pour l'écran sur la façade, d'environ 7,2 sur 2,5 cm.
3. Perce trois petits trous au dessus de l'écran pour les LED : verte, jaune, rouge. Fixe les LED avec des fils mâle-femelle.
4. Découpe une ouverture sur le côté pour les fils du capteur d'humidité et de la photorésistance.
5. Découpe une ouverture à l'arrière, pour le câble USB et l'air.
6. Laisse la plaque à trous **devant** ou **au dessus** : les boutons restent faciles à toucher.
7. Pose le boîtier sur une étagère, à côté du pot. Le fil du capteur est assez long pour ne pas tirer.
8. Décore le boîtier : dessine un visage, des feuilles, un arrosoir. Écris le nom des boutons.
9. Plante le capteur d'humidité **droit**, à mi-chemin entre le bord du pot et la tige, jusqu'à la ligne blanche. Place la photorésistance près des feuilles, **face à la lumière**.

!!! jeunes "Pour les plus jeunes"
    Demande à un adulte de découper avec le cutter.

!!! warning "Attention à l'eau et aux contacts"
    Ne pose ni la carte, ni la plaque, ni les fils sous le pot. Ne colle pas d'aluminium dans la boîte. Les pattes des LED ne doivent pas se toucher.

<div class="photo">Le corps de GreenBot terminé.</div>

- [ ] Mon robot a un corps et son capteur est dans la terre

## 5. Le programme complet { #etape-5 }

**But :** lui apprendre à prendre soin de ta plante. **Durée :** environ 20 minutes.

1. Copie le programme ci-dessous dans le logiciel Arduino.
2. Remplace `VALEUR_SEC`, `VALEUR_EAU`, `VALEUR_NOIR` et `VALEUR_SOLEIL` par les quatre valeurs notées à l'étape 2.
3. Si tu as changé `ADRESSE_ECRAN` à l'étape 1, change-la ici aussi.
4. Branche le câble USB et téléverse.

??? example "Voir le programme complet"
    ```cpp title="labo_greenbot.ino"
    --8<-- "arduino/labo_greenbot/labo_greenbot.ino"
    ```

!!! success "Vérification"
    Le robot dit « Bonjour ! ». Puis il affiche le nom de la plante, l'humidité et la lumière en pourcentage. CONSEIL change d'écran, y compris celui des valeurs brutes pour calibrer.

!!! tip "Comment ça se passe ?"
    **CONSEIL** : écran suivant (état, conseil, valeurs brutes). **VÉRIFIÉ** : tu as regardé ta plante, le rappel s'arrête. Vert : tout va bien. Jaune : à surveiller. Rouge qui clignote : la terre est trop sèche.

- [ ] Le programme complet fonctionne

## 6. Ta plante à toi { #etape-6 }

**But :** régler le robot pour ta plante. **Durée :** environ 15 minutes.

1. Ouvre la [simulation](greenbot.md#la-simulation) et choisis ta plante. Ajuste les seuils si besoin.
2. Clique sur **Copier le bloc**.
3. Dans le logiciel Arduino, sélectionne tout ce qui va de la ligne `DEBUT` à la ligne `FIN`, ces deux lignes comprises.
4. Colle ton bloc à la place, puis téléverse.

!!! tip "Les seuils ne sont que des repères"
    Chaque plante est différente. Lis l'étiquette de la tienne ou demande conseil dans une jardinerie. Après quelques jours, ajuste : si GreenBot réclame de l'eau alors que la terre est humide, baisse `HUMIDITE_MIN`.

- [ ] Mon robot connaît ma plante

## 7. Le grand test { #etape-7 }

**But :** vivre une semaine avec lui. **Durée :** environ 20 minutes pour commencer.

1. Pour tester le rappel vite, mets `SECONDES_PAR_HEURE` à `1` : une heure dure alors une seconde. Téléverse, attends, puis remets `3600`.
2. Arrose un peu : le pourcentage monte-t-il ? La lumière passe-t-elle au vert ?
3. Cache la photorésistance : le robot dit-il qu'il manque de lumière ?
4. Pour l'utiliser sans ordinateur, branche le câble sur un **chargeur USB de bonne qualité**.

!!! danger "Arrose loin du robot"
    Quand GreenBot réclame de l'eau, débranche-le ou déplace le pot avant d'arroser. Essuie toute goutte tombée sur le boîtier.

- [ ] J'ai pris soin d'une plante avec GreenBot

## Et après ?

- Ajoute un servomoteur : un petit drapeau se lève quand la plante a soif.
- Utilise deux capteurs d'humidité pour deux plantes.
- Tiens un carnet : note chaque jour l'humidité et la lumière, puis cherche ce qui aide ta plante à pousser.
- Plus tard, avec un adulte, découvre comment une petite pompe et un relais pourraient arroser tout seuls.
