# Ça ne marche pas

Une panne, c'est normal. Tous les constructeurs de robots en ont. Cherche calmement, dans l'ordre.

!!! danger "Ça fume, ça sent ou ça brûle ?"
    Coupe l'interrupteur et débranche l'USB **tout de suite**. Attends que tout refroidisse avant de chercher.

## Les 4 vérifications de base

- [ ] Les 6 piles sont neuves ou chargées, et dans le bon sens
- [ ] L'interrupteur est sur ON et la fiche ronde est bien enfoncée
- [ ] Chaque fil est au bon endroit et résiste quand on tire doucement
- [ ] Le bon programme est dans la carte

## Trouver la panne

??? question "La carte ne s'allume pas"
    1. Branche seulement le câble USB.
    2. Elle s'allume ? Le problème vient des piles ou de la fiche ronde.
    3. Elle ne s'allume pas ? Change de câble, puis de prise.

??? question "Le programme ne se téléverse pas"
    1. Ferme les autres logiciels qui utilisent la carte.
    2. Vérifie le type de carte et le port dans le menu **Outils**.
    3. Débranche la carte, attends 5 secondes, rebranche-la.
    4. Essaie un autre câble USB, marqué « données ».

??? question "Les roues ne tournent pas"
    1. Refais le test de l'[étape 6](etapes/6-tester-moteurs.md).
    2. La lumière du module est éteinte ? Vérifie les borniers 12V et GND.
    3. Elle est allumée ? Vérifie les broches 5 à 10 de la carte.

??? question "Une roue tourne à l'envers"
    Coupe le courant. Échange les deux fils de ce moteur sur le module.

??? question "Le robot ne voit pas les obstacles"
    1. Refais le test de l'[étape 7](etapes/7-capteur.md).
    2. Vérifie que TRIG va sur la broche 12, et ECHO sur la broche 11.

??? question "Le robot s'éteint quand les moteurs démarrent"
    Les piles sont trop faibles. Remplace les 6 en même temps.

## Demander de l'aide

Le [forum Arduino en français](https://forum.arduino.cc/c/international/francais/49) répond volontiers aux débutants. Donne toujours :

- ce que tu voulais faire, et ce qui se passe à la place ;
- une photo nette de ton câblage ;
- ton programme, copié en entier ;
- le message d'erreur exact, s'il y en a un.

!!! jeunes "Pour les plus jeunes"
    Demande à un adulte avant de t'inscrire sur un forum. Ne donne jamais ton nom complet, ton adresse ou ton école.

Tu as trouvé une erreur dans ce guide ? [Signale-la sur GitHub](https://github.com/chloeplanas34-creator/mon-robot/issues).
