---
etape: 8
objectif: Laisser le robot rouler seul et éviter les obstacles
duree: 45 minutes
difficulte: 2
materiel: [robot complet, câble USB, ordinateur, un sol dégagé, des boîtes en carton]
---

# Le robot autonome

Tout est prêt. On réunit maintenant les moteurs et le capteur dans un seul programme.

## Ce que le robot va décider

1. Il mesure la distance devant lui.
2. Si elle est de 20 cm ou plus, il avance.
3. Si elle est de moins de 20 cm, il s'arrête, recule, puis tourne.
4. Il recommence, plusieurs fois par seconde.

## Envoyer le programme

1. Mets l'interrupteur sur **OFF**.
2. Branche le câble USB, puis téléverse ce programme.
3. Débranche le câble USB.

```cpp title="04_robot.ino"
--8<-- "arduino/04_robot/04_robot.ino"
```

## Premier essai : roues dans le vide

!!! danger "Pas encore au sol"
    Garde le robot sur un livre pour ce premier essai.

1. Passe l'interrupteur sur **ON** et attends 3 secondes.
2. Les deux roues avancent.
3. Mets ta main à 10 cm du capteur.
4. Les roues reculent, puis tournent en sens opposés.

## Deuxième essai : au sol

1. Choisis un sol plat, loin des escaliers.
2. Pose des boîtes en carton comme obstacles.
3. Éteins le robot, pose-le au sol, puis rallume-le.
4. Tu as 3 secondes pour t'écarter.

<div class="photo video">Le robot évite des boîtes en carton (avec sous-titres).</div>

## Régler ton robot

Aucun robot n'est parfait du premier coup. Change **un seul** nombre à la fois, en haut du programme.

| Ce que tu vois | Nombre à changer |
| --- | --- |
| Il dévie à gauche | Baisse un peu `VITESSE_DROITE` |
| Il dévie à droite | Baisse un peu `VITESSE_GAUCHE` |
| Il touche les obstacles | Augmente `DISTANCE_MIN` |
| Il ne tourne pas assez | Augmente `DUREE_VIRAGE` |
| Il tourne trop | Baisse `DUREE_VIRAGE` |

**Pourquoi dévie-t-il ?** Deux moteurs ne sont jamais tout à fait identiques.

??? question "Pourquoi tourne-t-il une fois à droite, une fois à gauche ?"
    Pour mieux sortir des coins. La ligne `tournerADroite = !tournerADroite;` change de côté à chaque obstacle.

## Fin de l'étape

!!! success "Vérification"
    Si le robot roule 1 minute et évite tes boîtes sans ton aide, c'est gagné. **Tu as construit un robot autonome !**

!!! bug "Erreurs fréquentes"
    - **Il recule dès le départ.** Un fil passe peut-être devant le capteur.
    - **Il fonce dans les murs.** Refais le test de l'étape 7. Sans écho, il croit que la voie est libre.
    - **Il rate les pieds de chaise.** C'est normal : ils sont trop fins pour bien renvoyer le son.
    - **Il redémarre sans arrêt.** Les piles sont faibles. Change-les toutes.

- [ ] Mon robot évite les obstacles !

Tu veux continuer ? Choisis un [défi bonus](../bonus.md).
