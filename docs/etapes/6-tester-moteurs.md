---
etape: 6
objectif: Faire tourner chaque roue dans le bon sens
duree: 30 minutes
difficulte: 2
materiel: [robot câblé, câble USB, ordinateur, un livre ou une boîte]
---

# Faire tourner les roues

On teste un moteur à la fois.

**Pourquoi ?** Si quelque chose ne va pas, tu sais tout de suite de quel côté chercher.

!!! danger "Roues dans le vide"
    Pose le robot sur un livre ou une boîte. Les roues ne doivent rien toucher. Éloigne tes cheveux, tes manches et les fils.

## Envoyer le programme de test

1. Mets l'interrupteur des piles sur **OFF**.
2. Branche le câble USB.
3. Copie ce programme et téléverse-le, comme à l'étape 3.

```cpp title="02_moteurs.ino"
--8<-- "arduino/02_moteurs/02_moteurs.ino"
```

## Lancer le test

1. Débranche le câble USB.
2. Vérifie que les roues sont dans le vide.
3. Passe l'interrupteur sur **ON**.
4. Attends 3 secondes et observe.

Voici ce que tu dois voir, en boucle :

| Ordre | Roue | Sens |
| --- | --- | --- |
| 1 | Gauche | Avance |
| 2 | Gauche | Recule |
| 3 | Droite | Avance |
| 4 | Droite | Recule |

« Gauche » et « droite » se disent comme si tu étais assis sur le robot et que tu regardais vers l'avant.

<div class="photo video">Le test des roues dans le vide (avec sous-titres).</div>

## Corriger le sens

**Une roue recule au lieu d'avancer ?** C'est très courant, et facile à régler.

1. Coupe l'interrupteur.
2. Échange les deux fils de **ce moteur** sur le module : OUT1 avec OUT2, ou OUT3 avec OUT4.
3. Relance le test.

**Pourquoi ça marche ?** Échanger les fils inverse le sens du courant, donc le sens du moteur.

## Comprendre le programme

- `digitalWrite(IN1, HIGH)` et `digitalWrite(IN2, LOW)` choisissent le **sens**.
- `analogWrite(ENA, VITESSE)` règle la **vitesse** par PWM.
- `VITESSE` vaut 160 sur 255. Tes moteurs sont prévus pour 3 à 6 volts : on évite d'aller à fond avec des piles neuves.

??? question "Que faut-il changer pour que les roues tournent moins vite ?"
    La valeur de `VITESSE`. Essaie 130. Si elle est trop basse, le moteur siffle mais ne démarre pas.

## Fin de l'étape

!!! success "Vérification"
    Si les roues suivent exactement les 4 lignes du tableau, c'est bon.

!!! bug "Erreurs fréquentes"
    - **Aucune roue ne tourne.** Vérifie les piles, l'interrupteur et la fiche ronde.
    - **Une seule roue tourne.** Resserre les fils de l'autre moteur, puis vérifie ses trois fils de commande.
    - **C'est la roue droite qui commence.** Les deux moteurs sont échangés. Inverse OUT1 et OUT2 avec OUT3 et OUT4.
    - **Le moteur siffle sans tourner.** Monte `VITESSE` à 190 ou change les piles.

- [ ] Mes deux roues tournent dans le bon sens
