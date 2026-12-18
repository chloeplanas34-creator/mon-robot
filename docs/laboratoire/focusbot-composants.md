---
title: Les composants de FocusBot
---

# Les composants de FocusBot

Chaque pièce a un rôle simple. FocusBot n'a besoin ni d'horloge ni de servomoteur : il y a donc moins de pièces que pour DailyBot. Si tu as déjà construit un autre robot, tu peux réutiliser la carte, le câble, la plaque à trous et les fils.

## Le budget

Le prix de l'écran a été relevé chez Gotronic le 17 décembre 2026, marqué ✔. Tous les autres sont des **estimations**. Les frais de port ne sont pas comptés.

| Pièce | Nombre | Son rôle | Prix |
| --- | ---: | --- | ---: |
| Carte Arduino Uno compatible | 1 | Le cerveau | 12 € |
| Câble USB | 1 | Le programme et le courant | 3 € |
| Écran LCD 16×2 avec module I2C | 1 | Le visage : une tâche, une instruction | 8,50 € ✔ |
| Boutons poussoirs | 3 | Tes réponses : OK, MINUTEUR, AUTRE | 1 € |
| LED 5 mm : verte, bleue et rouge | 3 | Les signaux lumineux | 1 € |
| Résistances 220 Ω | 3 | La protection des LED | 1 € |
| Buzzer passif | 1 | Les bips de début, de pause et de rappel | 1 € |
| Plaque à trous (breadboard) | 1 | Les branchements, sans souder | 4 € |
| Fils mâle-mâle et mâle-femelle | 20 de chaque | Les liaisons | 5 € |
| Boîte en carton | 1 | Le corps | récupération |
| **Total** | | | **environ 37&nbsp;€** |

Sans la carte ni le câble, compte **environ 22 €**. Vérifie toujours le prix avant de commander.

## Les pièces, une par une

### L'écran LCD avec module I2C

Il affiche 2 lignes de 16 lettres : la première pour la tâche et l'état, la seconde pour l'instruction. « I2C » est une façon de communiquer avec seulement 2 fils : **SDA** et **SCL**.

- En France : [afficheur LCD16X2I2C chez Gotronic](https://www.gotronic.fr/art-afficheur-lcd-2x16-caracteres-lcd16x2i2c-25650.htm)
- **Vérifie bien :** au dos, il faut une petite carte avec 4 broches. Sans elle, l'écran demande beaucoup plus de fils.

<div class="photo">Un écran LCD 16×2 et le module I2C à son dos.</div>

### Les boutons, les LED et la plaque à trous

<div class="photo-vraie">
<figure><img src="../../assets/photos/labo-bouton.webp" alt="Bouton poussoir noir à quatre pattes" loading="lazy"><figcaption>Un bouton poussoir. Ses 4 pattes sont reliées deux par deux.</figcaption></figure>
<figure><img src="../../assets/photos/labo-led.webp" alt="LED verte avec une patte longue et une patte courte" loading="lazy"><figcaption>Une LED. La patte longue est le plus, la patte courte est le moins.</figcaption></figure>
<figure><img src="../../assets/photos/labo-breadboard.webp" alt="Plaque à trous vue de dessus, et la même plaque ouverte montrant ses lamelles de métal" loading="lazy"><figcaption>La plaque à trous, et l'intérieur : des lamelles de métal relient les trous.</figcaption></figure>
</div>

- **Les LED :** prends une verte, une bleue et une rouge. Les couleurs aident à comprendre d'un coup d'œil, sans lire.
- **Les longues rangées** sur les bords de la plaque sont les lignes **+** (rouge) et **−** (bleue).
- **Les petites rangées** de 5 trous, au milieu, sont reliées entre elles.

### Les résistances 220 Ω

Chaque LED a besoin de la sienne : elle limite le courant. Sans elle, la LED peut griller. Elle est rayée rouge, rouge, marron.

### Le buzzer passif

Il transforme le courant en son. Choisis bien un modèle **passif** : il peut jouer plusieurs notes. Un modèle « actif » ne fait qu'un seul bip.

<div class="photo">Un buzzer passif.</div>

## Les outils

- un ordinateur avec le logiciel Arduino
- une règle, un crayon, des ciseaux et un cutter
- du ruban adhésif ou de la pâte à fixer

!!! jeunes "Pour les plus jeunes"
    Demande à un adulte d'utiliser le cutter.

[Fabriquer FocusBot](focusbot-fabrication.md){ .md-button .md-button--primary }

??? info "Crédits des photos de cette page"
    Les photos ont été réduites et converties. Les versions modifiées des photos « BY-SA » restent sous la même licence.

    - [Bouton poussoir](https://commons.wikimedia.org/wiki/File:Tactile_switch_micro_button.png) : Mattia Luigi Nappi, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)
    - [LED verte](https://commons.wikimedia.org/wiki/File:5mm_Green_LED_2.jpg) : oomlout, [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0)
    - [Plaque à trous](https://commons.wikimedia.org/wiki/File:Breadboard.png) : Guhuru, [CC0](https://creativecommons.org/publicdomain/zero/1.0/deed.fr)
