---
etape: 4
objectif: Assembler le corps du robot
duree: 1 heure
difficulte: 2
materiel: [châssis, moteurs et roues, roue folle, boîtier de piles vide, tournevis, fer à souder si besoin]
---

# Monter le châssis

Voici comment les pièces s'empilent.

--8<-- "includes/schemas/eclate.html"

<div class="photo-vraie">
<figure><img src="../../assets/photos/robot-exemple.webp" alt="Robot à quatre roues avec une plaque en bois et des moteurs jaunes" loading="lazy"><figcaption>Un robot du même genre, avec 4 roues. Le tien en a 2, plus une roue folle. Repère les moteurs jaunes sous la plaque.</figcaption></figure>
</div>

Tu peux t'entraîner à poser les pièces dans l'[atelier virtuel](../atelier.md).

Chaque kit est un peu différent. Garde la notice du tien à côté de toi. L'ordre ci-dessous reste le même.

!!! danger "Pas de piles maintenant"
    Le boîtier de piles reste vide pendant toute l'étape. Débranche aussi le câble USB.

## 1. Préparer les fils des moteurs

Chaque moteur a deux petites languettes en métal. Il faut un fil sur chacune : un rouge et un noir.

**Tes moteurs ont déjà des fils ?** Passe à la partie 2.

1. Coupe 2 fils rouges et 2 fils noirs de 15 cm.
2. Dénude 5 mm à chaque bout. Dénuder, c'est retirer le plastique autour du métal.
3. Passe un bout du fil dans le trou de la languette et replie-le.
4. Chauffe la languette et le fil avec le fer pendant 2 secondes.
5. Touche l'endroit chaud avec l'étain. Il fond et recouvre le fil.
6. Retire l'étain, puis le fer. Attends 10 secondes sans bouger.

**Pourquoi souder ?** Le robot vibre. Un fil simplement enroulé finirait par se détacher.

!!! jeunes "Pour les plus jeunes"
    Le fer dépasse 300 °C. Fais cette partie avec un adulte. Lis d'abord les [règles de soudure](../securite.md#la-soudure).

<div class="photo-vraie">
<figure><img src="../../assets/photos/denuder.webp" alt="Fil électrique serré dans une pince à dénuder" loading="lazy"><figcaption>La pince à dénuder coupe le plastique, pas le métal.</figcaption></figure>
<figure><img src="../../assets/photos/fer-a-souder.webp" alt="Fer à souder jaune dans son support" loading="lazy"><figcaption>Le fer reste dans son support entre deux soudures.</figcaption></figure>
<figure><img src="../../assets/photos/moteur-detail.webp" alt="Gros plan sur le bout du moteur" loading="lazy"><figcaption>Le bout du moteur. Les languettes en métal sont sur les côtés.</figcaption></figure>
</div>

<div class="photo video">Dénuder un fil, puis le souder sur la languette du moteur (avec sous-titres).</div>

## 2. Fixer les moteurs

1. Place un moteur de chaque côté du châssis.
2. Tourne les languettes vers l'**intérieur**, pour protéger les fils.
3. Serre les vis doucement. Le plastique casse facilement.

<div class="photo video">Visser un moteur sur le châssis (avec sous-titres).</div>

## 3. Fixer la roue folle

1. Place-la à l'autre bout du châssis.
2. Serre ses vis.
3. Vérifie qu'elle tourne librement dans tous les sens.

**Pourquoi une roue folle ?** Elle tient l'équilibre sans gêner les virages.

Dans ce guide, la roue folle et le capteur sont à l'**avant**. Ton kit prévoit l'inverse ? Ce n'est pas grave. Place le capteur du côté que tu choisis comme avant.

## 4. Mettre les roues

<div class="photo-vraie">
<figure><img src="../../assets/photos/roue-axe.webp" alt="Intérieur d'une roue jaune, avec un trou à deux côtés plats" loading="lazy"><figcaption>Le trou a deux côtés plats, comme l'axe du moteur.</figcaption></figure>
</div>

1. Aligne le trou de la roue avec l'axe du moteur.
2. Pousse bien droit, sans forcer sur le moteur.

## 5. Poser les cartes et le boîtier

1. Fixe le boîtier de piles vide au centre, avec l'interrupteur facile à atteindre.
2. Fixe la carte Arduino Uno. Laisse la prise USB accessible.
3. Fixe le module L298N près des moteurs.

!!! danger "Pas de métal sous la carte"
    Si ton châssis est en métal, il ne doit jamais toucher le dessous des cartes. Utilise des entretoises (petits pieds en plastique) ou un support en plastique. Sinon, tu risques un court-circuit.

<div class="photo">Le châssis terminé, vu de dessus, avant câblage.</div>

## Fin de l'étape

!!! success "Vérification"
    Si le robot tient droit sur ses trois roues et que rien ne bouge quand tu le secoues doucement, c'est bon.

!!! bug "Erreurs fréquentes"
    - **Une roue frotte.** Écarte-la de quelques millimètres du châssis.
    - **Un fil de moteur se détache.** Refais la soudure. La languette doit être chaude avant d'y mettre l'étain.
    - **Le robot penche.** Rapproche le boîtier de piles du centre.

- [ ] Mon châssis est monté
