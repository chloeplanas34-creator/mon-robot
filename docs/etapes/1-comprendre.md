---
etape: 1
objectif: Savoir à quoi sert chaque pièce du robot
duree: 20 minutes
difficulte: 1
materiel: [rien du tout]
---

# Comprendre le robot

Un robot fait trois choses, encore et encore : il **observe**, il **décide**, il **agit**.

| Action | Pièce | Comparaison |
| --- | --- | --- |
| Observer | Capteur HC-SR04 | Les yeux |
| Décider | Arduino Uno | Le cerveau |
| Agir | Module L298N et moteurs | Les muscles |
| Donner l'énergie | Piles | Le repas |

## Le courant fait une boucle

Le courant électrique part du plus (+) de la pile. Il traverse les composants. Puis il revient au moins (−). Sans boucle complète, rien ne marche.

--8<-- "includes/schemas/courant.html"

**Pourquoi c'est important ?** Beaucoup de pannes viennent d'une boucle coupée : un fil mal serré ou oublié.

## Le capteur écoute un écho

Le capteur envoie des ultrasons. Ils rebondissent sur l'obstacle et reviennent. La carte mesure le temps de l'aller-retour et calcule la distance.

--8<-- "includes/schemas/ultrasons.html"

## Le L298N choisit le sens du moteur

Pour inverser un moteur, il faut inverser le sens du courant. Le L298N le fait avec un pont en H : quatre interrupteurs, commandés par la carte.

--8<-- "includes/schemas/pont-h.html"

**Pourquoi ne pas brancher le moteur directement sur la carte ?** Un moteur demande beaucoup de courant. La carte ne peut pas le fournir et serait abîmée.

## La PWM règle la vitesse

La carte allume et coupe le moteur des centaines de fois par seconde. C'est trop rapide pour que tu le voies. Plus le temps « allumé » est long, plus la roue tourne vite.

--8<-- "includes/schemas/pwm.html"

## Mini-quiz

??? question "Quelle pièce décide de tourner quand un mur approche ?"
    L'Arduino Uno. Le capteur mesure la distance, mais c'est la carte qui décide.

??? question "Un fil est débranché. Pourquoi le moteur s'arrête-t-il ?"
    La boucle est ouverte. Le courant ne peut plus faire le tour.

## Fin de l'étape

!!! success "Vérification"
    Si tu peux expliquer à quelqu'un « le robot observe, décide, agit », avec une pièce pour chaque mot, c'est bon.

!!! bug "Erreurs fréquentes"
    - **Vouloir tout retenir.** Inutile : chaque mot sera expliqué de nouveau au bon moment.
    - **Croire que le capteur est une caméra.** Il ne voit pas d'image. Il mesure seulement une distance.

- [ ] J'ai compris le rôle de chaque pièce
