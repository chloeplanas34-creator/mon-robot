---
etape: 3
objectif: Envoyer ton premier programme à la carte
duree: 40 minutes
difficulte: 1
materiel: [carte Arduino Uno, câble USB, ordinateur]
---

# Premier programme

Tu vas faire clignoter une petite lumière déjà présente sur la carte. Rien à câbler.

**Pourquoi commencer par là ?** On vérifie que la carte, le câble et l'ordinateur se parlent. Si un problème arrive plus tard, on saura que cette partie marche.

## Installer le logiciel

Un programme Arduino s'écrit dans un logiciel gratuit : l'IDE Arduino.

1. Va sur [arduino.cc/en/software](https://www.arduino.cc/en/software).
2. Télécharge la version pour ton ordinateur.
3. Installe-la, puis ouvre-la.
4. Si le logiciel propose d'installer des pilotes, accepte. Un pilote aide l'ordinateur à reconnaître la carte.

## Relier la carte

1. Branche le câble USB sur la carte, puis sur l'ordinateur.
2. Une lumière s'allume sur la carte. Elle est alimentée.
3. Dans le logiciel, ouvre **Outils**, puis **Type de carte**, et choisis **Arduino Uno**.
4. Ouvre **Outils**, puis **Port**. Choisis celui qui apparaît quand la carte est branchée.

<div class="photo-vraie">
<figure><img src="../../assets/photos/cable-usb.webp" alt="Câble USB avec une prise plate et une prise carrée" loading="lazy"><figcaption>La prise carrée va dans la carte, la plate dans l'ordinateur.</figcaption></figure>
<figure><img src="../../assets/photos/uno.webp" alt="Carte Arduino Uno vue en biais" loading="lazy"><figcaption>La prise USB de la carte est le bloc en métal.</figcaption></figure>
</div>

<div class="photo">La carte branchée à l'ordinateur, lumière allumée.</div>

## Envoyer le programme

1. Efface tout ce qui est écrit dans la fenêtre.
2. Copie le programme ci-dessous, avec le bouton en haut à droite du cadre.
3. Colle-le dans le logiciel.
4. Clique sur la **flèche vers la droite** pour téléverser.
5. Attends le message de fin.

```cpp title="01_led.ino"
--8<-- "arduino/01_led/01_led.ino"
```

## Comprendre le programme

- `setup()` est lu **une seule fois**, au démarrage.
- `loop()` recommence **sans fin**. C'est là que le robot vivra.
- `delay(1000)` attend 1000 millisecondes, donc 1 seconde.
- Le texte après `//` est un commentaire. Il aide l'humain, la carte l'ignore.

??? question "Défi : comment faire clignoter deux fois plus vite ?"
    Remplace les deux `1000` par `500`, puis téléverse de nouveau.

## Fin de l'étape

!!! success "Vérification"
    Si la petite lumière marquée **L** s'allume 1 seconde puis s'éteint 1 seconde, c'est bon. Tu viens de programmer une carte !

!!! bug "Erreurs fréquentes"
    - **Aucun port n'apparaît.** Essaie un autre câble USB. Le tien sert peut-être seulement à charger.
    - **Le port n'apparaît toujours pas, avec une carte compatible.** Elle a peut-être besoin du pilote « CH340 ». Cherche-le sur le site du vendeur de la carte.
    - **Message d'erreur au téléversement.** Vérifie le type de carte et le port.
    - **Message avec « expected ';' ».** Il manque un point-virgule. Recopie tout le programme.

- [ ] Ma lumière clignote
