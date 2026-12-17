# Tester en simulation

Tu peux essayer le programme du robot sans aucune pièce. Wokwi est un simulateur gratuit, dans ton navigateur.

**À quoi ça sert ?** Tu vérifies que le programme est bon. Si le vrai robot ne marche pas ensuite, tu sais que l'erreur est dans le câblage.

Wokwi ne propose pas le module L298N dans ses pièces de base. Ici, **4 lumières remplacent les moteurs**.

| Lumière | Couleur | Signification |
| --- | --- | --- |
| G avance | Verte | La roue gauche avance |
| G recule | Rouge | La roue gauche recule |
| D avance | Verte | La roue droite avance |
| D recule | Rouge | La roue droite recule |

## Lancer la simulation

1. Ouvre un [nouveau projet Arduino Uno sur Wokwi](https://wokwi.com/projects/new/arduino-uno).
2. Dans l'onglet `sketch.ino`, efface tout. Colle le programme du robot ci-dessous.
3. Dans l'onglet `diagram.json`, efface tout. Colle le schéma ci-dessous.
4. Clique sur le bouton de lecture vert.
5. Attends 3 secondes : les deux lumières « avance » s'allument.
6. Clique sur le capteur et baisse la distance sous 20 cm.

!!! success "Vérification"
    Si les deux lumières « recule » s'allument quand la distance passe sous 20 cm, c'est bon.

??? example "Le programme (sketch.ino)"
    ```cpp
    --8<-- "arduino/04_robot/04_robot.ino"
    ```

??? example "Le schéma (diagram.json)"
    ```json
    --8<-- "wokwi/diagram.json"
    ```

!!! bug "Erreurs fréquentes"
    - **Le schéma reste vide.** Il manque sûrement une accolade `{` ou `}`. Recopie tout avec le bouton de copie.
    - **Rien ne s'allume.** Attends 3 secondes : c'est le délai de départ du programme.
