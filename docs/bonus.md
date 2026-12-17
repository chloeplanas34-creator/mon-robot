# Défis bonus

Ton robot marche ? Voici des idées pour aller plus loin, de la plus simple à la plus difficile. Ce sont des pistes à explorer, pas des guides complets.

## Défi 1 : changer son caractère ★☆☆

Aucune pièce à acheter. Modifie les nombres en haut du programme.

- **Robot prudent :** `DISTANCE_MIN` à 40 et les deux vitesses à 140.
- **Robot hésitant :** augmente `DUREE_RECUL` à 1000.

??? tip "Un indice pour qu'il tourne au hasard"
    Remplace la ligne `tournerADroite = !tournerADroite;` par `tournerADroite = random(2) == 0;`. La fonction `random(2)` tire 0 ou 1 au hasard.

## Défi 2 : suivre une ligne noire ★★☆

Le robot suit une ligne de ruban noir collée au sol.

!!! achat "À acheter"
    Deux modules « suiveur de ligne » TCRT5000, quelques euros.

- **Le principe :** chaque module envoie une lumière invisible vers le sol. Le blanc la renvoie, le noir l'absorbe.
- **Le montage :** un module de chaque côté de la ligne, à environ 1 cm du sol.
- **La logique :** si le module gauche voit du noir, tourne à gauche. Si le droit voit du noir, tourne à droite. Sinon, avance.

??? tip "Un indice pour le branchement"
    Les broches 2 et 3 sont encore libres. Lis chaque module avec `digitalRead()`.

## Défi 3 : piloter avec un téléphone ★★★

Le téléphone envoie des lettres par Bluetooth, et le robot obéit.

!!! achat "À acheter"
    Un module Bluetooth HC-06, moins de 10 €. Il fonctionne avec un téléphone **Android**. Les iPhone ne le reconnaissent pas.

- **Le principe :** « A » pour avancer, « R » pour reculer, « S » pour s'arrêter.
- **Le programme :** la carte lit la lettre reçue, puis appelle `avancer()`, `reculer()` ou `arreter()`.

!!! danger "Attention à la broche RX du module"
    Elle accepte 3,3 volts, alors que la carte envoie 5 volts. Il faut deux résistances pour abaisser la tension. Suis un guide complet sur le HC-06 avant de brancher.
