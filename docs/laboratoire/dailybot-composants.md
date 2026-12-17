---
title: Les composants de DailyBot
---

# Les composants de DailyBot

Chaque pièce a un rôle simple. Si tu as déjà construit le robot du guide, tu peux réutiliser la carte et le câble USB.

## Le budget

Les prix marqués ✔ ont été relevés chez Gotronic le 17 décembre 2026. Les autres sont des **estimations**. Les frais de port ne sont pas comptés.

| Pièce | Nombre | Son rôle | Prix |
| --- | ---: | --- | ---: |
| Carte Arduino Uno compatible | 1 | Le cerveau | 12 € |
| Câble USB | 1 | Le programme et le courant | 3 € |
| Écran LCD 16×2 avec module I2C | 1 | Le visage qui écrit | 8,50 € ✔ |
| Module horloge DS3231 | 1 | L'heure exacte | 7,90 € ✔ |
| Pile bouton CR2032 | 1 | La mémoire de l'horloge | 2 € |
| Petit servomoteur (SG90 ou FS90) | 1 | Le bras | 4,90 € ✔ |
| Boutons poussoirs | 3 | Tes réponses | 1 € |
| Buzzer passif | 1 | La voix | 1 € |
| LED 5 mm | 2 | Les yeux | 1 € |
| Résistances 220 Ω | 2 | La protection des LED | 1 € |
| Plaque à trous (breadboard) | 1 | Les branchements, sans souder | 4 € |
| Fils mâle-mâle et mâle-femelle | 20 de chaque | Les liaisons | 5 € |
| Boîte en carton | 1 | Le corps | récupération |
| **Total** | | | **environ 51&nbsp;€** |

Sans la carte ni le câble, compte **environ 36 €**. Vérifie toujours le prix avant de commander.

## Les pièces, une par une

### L'écran LCD avec module I2C

Il affiche 2 lignes de 16 lettres. « I2C » est une façon de communiquer avec seulement 2 fils : **SDA** et **SCL**.

- En France : [afficheur LCD16X2I2C chez Gotronic](https://www.gotronic.fr/art-afficheur-lcd-2x16-caracteres-lcd16x2i2c-25650.htm)
- **Vérifie bien :** au dos, il faut une petite carte avec 4 broches. Sans elle, l'écran demande beaucoup plus de fils.

<div class="photo">Un écran LCD 16×2 et le module I2C à son dos.</div>

### L'horloge DS3231

Elle donne l'heure à la carte. Sa pile lui permet de continuer quand le robot est débranché.

- En France : [module DS3231 GT584 chez Gotronic](https://www.gotronic.fr/art-module-rtc-i2c-ds3231-gt584-36063.htm)
- **Vérifie bien :** regarde quelle pile va dans ton modèle.

<div class="photo-vraie">
<figure><img src="../../assets/photos/labo-horloge.webp" alt="Module horloge DS3231 bleu, avec les broches SCL, SDA, VCC et GND" loading="lazy"><figcaption>Un module DS3231. Repère les noms SCL, SDA, VCC et GND. D'autres modèles ont une forme différente.</figcaption></figure>
</div>

!!! danger "Les piles boutons sont très dangereuses si on les avale"
    Range-les hors de portée des jeunes enfants. Si un enfant en avale une, appelle tout de suite le **15** ou le **112**.

### Le servomoteur

C'est un petit moteur qui se place à un angle précis. Il fait bouger le bras.

- En France : [servomoteur FS90 chez Gotronic](https://www.gotronic.fr/art-servomoteur-analogique-miniature-fs90-25826.htm)
- **Vérifie bien :** ne prends pas un modèle « à rotation continue ». Il tournerait sans s'arrêter.

<div class="photo-vraie">
<figure><img src="../../assets/photos/labo-servo.webp" alt="Petit servomoteur bleu SG90 avec ses trois fils marron, rouge et orange" loading="lazy"><figcaption>Un servomoteur SG90 : fil marron (moins), rouge (plus), orange (ordres).</figcaption></figure>
</div>

### Les boutons, les LED et la plaque à trous

<div class="photo-vraie">
<figure><img src="../../assets/photos/labo-bouton.webp" alt="Bouton poussoir noir à quatre pattes" loading="lazy"><figcaption>Un bouton poussoir. Ses 4 pattes sont reliées deux par deux.</figcaption></figure>
<figure><img src="../../assets/photos/labo-led.webp" alt="LED verte avec une patte longue et une patte courte" loading="lazy"><figcaption>Une LED. La patte longue est le plus, la patte courte est le moins.</figcaption></figure>
<figure><img src="../../assets/photos/labo-breadboard.webp" alt="Plaque à trous vue de dessus, et la même plaque ouverte montrant ses lamelles de métal" loading="lazy"><figcaption>La plaque à trous, et l'intérieur : des lamelles de métal relient les trous.</figcaption></figure>
</div>

- **Les longues rangées** sur les bords sont les lignes **+** (rouge) et **−** (bleue).
- **Les petites rangées** de 5 trous, au milieu, sont reliées entre elles.

### Le buzzer passif

Il transforme le courant en son. Choisis bien un modèle **passif** : il peut jouer plusieurs notes. Un modèle « actif » ne fait qu'un seul bip.

<div class="photo">Un buzzer passif.</div>

## Les outils

- un ordinateur avec le logiciel Arduino
- une règle, un crayon, des ciseaux et un cutter
- du ruban adhésif ou de la pâte à fixer

!!! jeunes "Pour les plus jeunes"
    Demande à un adulte d'utiliser le cutter et de mettre la pile bouton.

[Fabriquer DailyBot](dailybot-fabrication.md){ .md-button .md-button--primary }

??? info "Crédits des photos de cette page"
    Les photos ont été réduites et converties. Les versions modifiées des photos « BY-SA » restent sous la même licence.

    - [Module DS3231](https://commons.wikimedia.org/wiki/File:HW-084_front.jpg) : Goga504, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)
    - [Servomoteur SG90](https://commons.wikimedia.org/wiki/File:Tower_Pro_SG90_micro_servo_motor.jpg) : Suyash Dwivedi, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)
    - [Bouton poussoir](https://commons.wikimedia.org/wiki/File:Tactile_switch_micro_button.png) : Mattia Luigi Nappi, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)
    - [LED verte](https://commons.wikimedia.org/wiki/File:5mm_Green_LED_2.jpg) : oomlout, [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0)
    - [Plaque à trous](https://commons.wikimedia.org/wiki/File:Breadboard.png) : Guhuru, [CC0](https://creativecommons.org/publicdomain/zero/1.0/deed.fr)
