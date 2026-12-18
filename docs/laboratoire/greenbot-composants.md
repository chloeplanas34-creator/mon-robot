---
title: Les composants de GreenBot
---

# Les composants de GreenBot

Chaque pièce a un rôle simple. GreenBot utilise deux **capteurs** : ce sont ses sens. Si tu as déjà construit un autre robot, tu peux réutiliser la carte, le câble, l'écran, la plaque à trous et les fils.

## Le budget

Le prix de l'écran a été relevé chez Gotronic le 17 décembre 2026, marqué ✔. Tous les autres sont des **estimations**. Les frais de port ne sont pas comptés.

| Pièce | Nombre | Son rôle | Prix |
| --- | ---: | --- | ---: |
| Carte Arduino Uno compatible | 1 | Le cerveau | 12 € |
| Câble USB | 1 | Le programme et le courant | 3 € |
| Écran LCD 16×2 avec module I2C | 1 | Le visage : mesures et conseils | 8,50 € ✔ |
| Capteur d'humidité du sol capacitif | 1 | Le toucher : la terre est-elle humide ? | 3 € |
| Photorésistance (LDR) | 1 | L'œil : y a-t-il assez de lumière ? | 1 € |
| Résistance 10 kΩ | 1 | L'aide de la photorésistance | 0,50 € |
| Résistances 220 Ω | 3 | La protection des LED | 0,50 € |
| LED 5 mm : verte, jaune et rouge | 3 | Les signaux lumineux | 1 € |
| Buzzer passif | 1 | Le rappel sonore | 1 € |
| Boutons poussoirs | 2 | Tes réponses : CONSEIL et VÉRIFIÉ | 1 € |
| Plaque à trous (breadboard) | 1 | Les branchements, sans souder | 4 € |
| Fils mâle-mâle et mâle-femelle | 20 de chaque | Les liaisons | 5 € |
| Boîte en carton | 1 | Le corps et le boîtier | récupération |
| Plante en pot, avec un trou au fond | 1 | Ta cliente | récupération |
| **Total** | | | **environ 41&nbsp;€** |

Sans la carte ni le câble, compte **environ 26 €**. La plante et le pot ne sont pas comptés. Vérifie toujours le prix avant de commander.

## Les pièces, une par une

### Le capteur d'humidité du sol

Il mesure la quantité d'eau dans la terre et envoie un nombre à la carte : plus la terre est mouillée, plus le nombre est petit.

--8<-- "includes/labo/piece-humidite.html"

- Où le trouver : en magasin d'électronique ou en ligne, cherche « capteur d'humidité du sol capacitif v1.2 ».
- **Vérifie bien :** prends un modèle **capacitif** (une plaque lisse, sans pointes en métal). Il doit avoir 3 fils ou 3 broches : VCC, GND et AOUT.
- **Vérifie bien aussi :** regarde s'il est marqué pour 3,3 V ou 5 V. Le programme est prévu pour 5 V, comme la carte.

### La photorésistance

Sa résistance baisse quand la lumière augmente. Avec une résistance de 10 kΩ, elle forme un petit « pont » que la carte sait lire.

--8<-- "includes/labo/piece-photoresistance.html"

- Où la trouver : cherche « photorésistance LDR GL5528 ».
- **Vérifie bien :** une photorésistance n'a pas de sens de branchement. En revanche, la résistance de 10 kΩ est indispensable.

### Les résistances

La résistance de **10 kΩ** est rayée marron, noir, orange. Les trois de **220 Ω** sont rayées rouge, rouge, marron. Ne les mélange pas : mets-les dans deux petits tas.

### L'écran LCD avec module I2C

Il affiche 2 lignes de 16 lettres. « I2C » est une façon de communiquer avec seulement 2 fils : **SDA** et **SCL**.

- En France : [afficheur LCD16X2I2C chez Gotronic](https://www.gotronic.fr/art-afficheur-lcd-2x16-caracteres-lcd16x2i2c-25650.htm)
- **Vérifie bien :** au dos, il faut une petite carte avec 4 broches.

<div class="photo">Un écran LCD 16×2 et le module I2C à son dos.</div>

### Les boutons, les LED et la plaque à trous

<div class="photo-vraie">
<figure><img src="../../assets/photos/labo-bouton.webp" alt="Bouton poussoir noir à quatre pattes" loading="lazy"><figcaption>Un bouton poussoir. Ses 4 pattes sont reliées deux par deux.</figcaption></figure>
<figure><img src="../../assets/photos/labo-led.webp" alt="LED verte avec une patte longue et une patte courte" loading="lazy"><figcaption>Une LED. La patte longue est le plus, la patte courte est le moins.</figcaption></figure>
<figure><img src="../../assets/photos/labo-breadboard.webp" alt="Plaque à trous vue de dessus, et la même plaque ouverte montrant ses lamelles de métal" loading="lazy"><figcaption>La plaque à trous, et l'intérieur : des lamelles de métal relient les trous.</figcaption></figure>
</div>

- **Les longues rangées** sur les bords sont les lignes **+** (rouge) et **−** (bleue).
- **Les petites rangées** de 5 trous, au milieu, sont reliées entre elles.

### Le buzzer passif

Il transforme le courant en son. Choisis bien un modèle **passif** : il peut jouer plusieurs notes.

<div class="photo">Un buzzer passif.</div>

## Les outils

- un ordinateur avec le logiciel Arduino
- une règle, un crayon, des ciseaux et un cutter
- du ruban adhésif ou de la pâte à fixer
- un verre d'eau, pour régler le capteur d'humidité

!!! jeunes "Pour les plus jeunes"
    Demande à un adulte d'utiliser le cutter.

!!! warning "Garde l'électronique au sec"
    Seule la partie basse du capteur d'humidité va dans la terre. Tout le reste reste loin de l'eau.

[Fabriquer GreenBot](greenbot-fabrication.md){ .md-button .md-button--primary }

??? info "Crédits des photos de cette page"
    Les photos ont été réduites et converties. Les versions modifiées des photos « BY-SA » restent sous la même licence. Les dessins du capteur et de la photorésistance sont originaux.

    - [Bouton poussoir](https://commons.wikimedia.org/wiki/File:Tactile_switch_micro_button.png) : Mattia Luigi Nappi, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)
    - [LED verte](https://commons.wikimedia.org/wiki/File:5mm_Green_LED_2.jpg) : oomlout, [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0)
    - [Plaque à trous](https://commons.wikimedia.org/wiki/File:Breadboard.png) : Guhuru, [CC0](https://creativecommons.org/publicdomain/zero/1.0/deed.fr)
