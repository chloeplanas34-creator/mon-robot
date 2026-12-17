# Les pièces à acheter

Le robot et le guide sont les mêmes avec les trois formules. Seuls le prix, le délai et la qualité des pièces changent.

## Choisir ta formule

| | Économique | Confort | Tout-en-un |
| --- | --- | --- | --- |
| **Budget visé** | 25 à 35 € | 45 à 60 € | 70 à 100 € |
| **Où acheter** | AliExpress, Amazon | Surtout chez un revendeur français | Surtout chez un revendeur français |
| **Carte** | Compatible | Compatible | Arduino officielle |
| **Énergie** | Piles AA | Piles AA | Accus AA et chargeur |
| **Pour qui** | Tu n'es pas pressé | Tu veux commencer vite | Tu veux réutiliser le matériel |

## Le budget, pièce par pièce

Les prix marqués ✔ ont été relevés chez Gotronic le 17 décembre 2026. Les autres sont des **estimations**. Les frais de port ne sont pas comptés.

| Pièce | Économique | Confort | Tout-en-un |
| --- | ---: | ---: | ---: |
| Carte Arduino Uno | 9 € | 12 € | 23,90 € ✔ |
| Châssis, 2 moteurs, roues | 10 € | 17,95 € ✔ | 17,95 € ✔ |
| Module L298N | 3 € | 5,90 € ✔ | 5,90 € ✔ |
| Capteur HC-SR04 | 2 € | 3,90 € ✔ | 3,90 € ✔ |
| Boîtier 6 piles AA avec interrupteur | 2 € | 5,90 € ✔ | 5,90 € ✔ |
| Fiche ronde à vis | 1 € | 2 € | 2 € |
| Fils de connexion | 2 € | 4 € | 4 € |
| Câble USB | souvent fourni | 3 € | 3 € |
| 6 piles, ou 6 accus et chargeur | 3 € | 5 € | 25 € |
| **Total** | **environ 32 €** | **environ 60 €** | **environ 92 €** |

Vérifie toujours le prix avant de commander : il change souvent.

## Les pièces, une par une

### Carte Arduino Uno

C'est le cerveau du robot. Elle lit ton programme et donne les ordres.

- Officielle : [Arduino Uno R3 chez Gotronic](https://www.gotronic.fr/art-arduino-uno-a000066-12420.htm)
- Alternative : [cartes compatibles sur Amazon](https://www.amazon.fr/s?k=carte+compatible+arduino+uno+r3)

<div class="photo-vraie">
<figure><img src="../assets/photos/uno.webp" alt="Carte Arduino Uno bleue, avec sa prise USB carrée et sa prise ronde noire" loading="lazy"><figcaption>La carte en biais : prise USB en métal, prise ronde noire à côté.</figcaption></figure>
<figure><img src="../assets/photos/uno-dessus.webp" alt="Carte Arduino Uno vue de dessus, avec les numéros des broches imprimés" loading="lazy"><figcaption>Vue de dessus : les numéros des broches sont imprimés.</figcaption></figure>
</div>

### Châssis avec deux motoréducteurs et une roue folle

C'est le corps du robot. Choisis un kit « 2WD », c'est-à-dire à deux roues motrices.

- En France : [châssis 2WD ADA3216 chez Gotronic](https://www.gotronic.fr/art-chassis-2wd-ada3216-25360.htm). Ses plaques sont en métal : prévois de petits pieds en plastique (« entretoises nylon M3 ») pour les cartes.
- Alternative : [kits 2WD sur AliExpress](https://fr.aliexpress.com/w/wholesale-chassis-robot-2wd-arduino.html)

<div class="photo-vraie">
<figure><img src="../assets/photos/moteurs.webp" alt="Deux motoréducteurs jaunes avec leur moteur en métal" loading="lazy"><figcaption>Les deux motoréducteurs : la partie jaune contient les engrenages.</figcaption></figure>
<figure><img src="../assets/photos/roues.webp" alt="Deux roues jaunes avec des pneus noirs" loading="lazy"><figcaption>Les deux roues.</figcaption></figure>
<figure><img src="../assets/photos/roue-bille.webp" alt="Petite roue à bille en plastique blanc" loading="lazy"><figcaption>Une roue folle à bille. D'autres modèles ressemblent à une roulette de meuble.</figcaption></figure>
<figure><img src="../assets/photos/entretoise.webp" alt="Petit tube à six côtés en plastique blanc" loading="lazy"><figcaption>Une entretoise en nylon, pour surélever les cartes.</figcaption></figure>
</div>

<div class="photo">La plaque du châssis et ses vis.</div>

### Module L298N

C'est le muscle entre la carte et les moteurs. Il fournit la puissance que la carte ne peut pas donner.

- En France : [commande de 2 moteurs à base de L298N chez Gotronic](https://www.gotronic.fr/art-commande-de-2-moteurs-sbc-motodriver2-27418.htm)
- Alternative : [modules L298N sur Amazon](https://www.amazon.fr/s?k=module+L298N)

<div class="photo-vraie">
<figure><img src="../assets/photos/l298n.webp" alt="Module L298N rouge avec un radiateur noir et trois borniers bleus" loading="lazy"><figcaption>Le radiateur noir est en haut. Les borniers à vis sont bleus.</figcaption></figure>
</div>

### Capteur HC-SR04

Ce sont les « yeux » du robot. Il mesure la distance grâce à des ultrasons.

- En France : [HC-SR04 chez Gotronic](https://www.gotronic.fr/art-module-de-detection-us-hc-sr04-20912.htm)
- Alternative : [HC-SR04 sur Amazon](https://www.amazon.fr/s?k=HC-SR04)

<div class="photo-vraie">
<figure><img src="../assets/photos/hc-sr04-face.webp" alt="Capteur HC-SR04 bleu vu de face, avec deux cylindres en métal et quatre broches" loading="lazy"><figcaption>De face : T envoie le son, R reçoit l'écho.</figcaption></figure>
<figure><img src="../assets/photos/hc-sr04.webp" alt="Capteur HC-SR04 rouge vu en biais" loading="lazy"><figcaption>Il existe aussi en rouge.</figcaption></figure>
</div>

### Boîtier de 6 piles AA, avec interrupteur

Il alimente tout le robot. L'interrupteur permet de couper le courant d'un geste.

- En France : [boîtier BF6XAA chez Gotronic](https://www.gotronic.fr/art-coupleur-6-piles-lr6-aa-bf6xaa-31561.htm)
- Alternative : [boîtiers 6 AA sur Amazon](https://www.amazon.fr/s?k=boitier+6+piles+AA+interrupteur)

<div class="photo-vraie">
<figure><img src="../assets/photos/boitier-piles.webp" alt="Boîtier noir pour 6 piles AA, avec un câble terminé par une fiche ronde" loading="lazy"><figcaption>Un boîtier de 6 piles AA. Ce modèle a déjà une fiche et pas d'interrupteur visible : préfère un boîtier à deux fils nus, avec interrupteur.</figcaption></figure>
<figure><img src="../assets/photos/accus.webp" alt="Quatre accus AA dans un chargeur blanc" loading="lazy"><figcaption>Des accus AA dans leur chargeur.</figcaption></figure>
</div>

### Fiche ronde à vis (jack 5,5 × 2,1 mm)

Elle relie les piles à la prise ronde de la carte. Prends le modèle **mâle**, avec deux vis marquées + et −.

- [Fiches à vis sur Amazon](https://www.amazon.fr/s?k=fiche+jack+5.5+2.1+male+bornier)
- Alternative : [fiches à vis sur AliExpress](https://fr.aliexpress.com/w/wholesale-dc-jack-5.5x2.1-male-terminal.html)

<div class="photo-vraie">
<figure><img src="../assets/photos/fiche-ronde.webp" alt="Fiche ronde noire avec un bout en métal" loading="lazy"><figcaption>Le bout en métal entre dans la carte. Ce modèle-ci se soude : choisis plutôt celui avec deux vis.</figcaption></figure>
</div>

<div class="photo">La fiche ronde, modèle à vis.</div>

### Fils de connexion

Ils relient les modules à la carte. Il te faut 10 fils « mâle-femelle » et environ 1 mètre de fil souple, rouge et noir.

- [Fils mâle-femelle sur Amazon](https://www.amazon.fr/s?k=fils+dupont+male+femelle+arduino)
- Alternative : [fils sur AliExpress](https://fr.aliexpress.com/w/wholesale-dupont-male-femelle.html)

<div class="photo-vraie">
<figure><img src="../assets/photos/fils.webp" alt="Trois fils rouge, vert et noir, avec une pointe à gauche et un trou à droite" loading="lazy"><figcaption>Des fils mâle-femelle : une pointe d'un côté, un trou de l'autre.</figcaption></figure>
</div>

### Câble USB

Il relie la carte à l'ordinateur, pour envoyer le programme.

- [Câbles USB-A vers USB-B sur Amazon](https://www.amazon.fr/s?k=cable+usb+a+vers+usb+b+imprimante)
- Alternative : celui d'une vieille imprimante convient souvent.

<div class="photo-vraie">
<figure><img src="../assets/photos/cable-usb.webp" alt="Câble USB gris avec une prise plate et une prise carrée" loading="lazy"><figcaption>Prise plate pour l'ordinateur, prise carrée pour la carte.</figcaption></figure>
</div>

## Kit complet ou pièces séparées ?

**Les pièces séparées** sont le choix conseillé ici. Tu es sûr d'avoir exactement le robot du guide.

**Un kit complet** évite d'oublier une pièce. Mais beaucoup de kits utilisent un autre capteur ou un autre module. Le guide ne correspondra alors pas toujours.

Avant d'acheter un kit, vérifie qu'il contient bien : une carte Uno, un module L298N et un capteur HC-SR04.

## Reconnaître la bonne pièce

!!! warning "Les pièges courants"
    - **Le câble USB.** La carte Uno classique utilise une prise USB-B, carrée, comme celle d'une imprimante. Certaines cartes compatibles ont une prise USB-C ou micro-USB. Regarde la photo de ta carte.
    - **Le câble « charge seulement ».** Il alimente la carte mais ne transmet pas le programme. Prends un câble « données ».
    - **Le boîtier de 4 piles.** Il est souvent fourni avec les kits châssis. Il est trop faible pour ce montage : il faut **6** piles AA.
    - **La pile carrée de 9 V.** Elle est trop faible pour des moteurs. Ne la prends pas.
    - **Les fils.** Pour le capteur et le module, il faut des fils mâle-femelle.

**Piles ou accus ?** Les piles alcalines coûtent moins cher au départ. Les accus NiMH coûtent plus cher, mais se rechargent des centaines de fois. Les deux conviennent. Ne mélange jamais les deux.

## Les outils

- [ ] Un petit tournevis cruciforme et un petit tournevis plat
- [ ] Une pince coupante, ou une pince à dénuder
- [ ] Du ruban adhésif double face ou des colliers en plastique
- [ ] Un fer à souder et de l'étain, si tes moteurs n'ont pas de fils
- [ ] Un ordinateur avec une prise USB

!!! tip "Pas de fer à souder ?"
    Cherche un châssis dont les moteurs ont des « fils déjà soudés ». Tu peux aussi aller dans un fablab : c'est un atelier ouvert à tous, avec du matériel et des gens pour t'aider.
