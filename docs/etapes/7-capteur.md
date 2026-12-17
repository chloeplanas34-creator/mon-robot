---
etape: 7
objectif: Mesurer une distance avec le capteur
duree: 30 minutes
difficulte: 2
materiel: [capteur HC-SR04, 4 fils mâle-femelle, câble USB, ordinateur, une règle]
---

# Ajouter le capteur

Ton robot va pouvoir « voir » ce qui est devant lui.

!!! danger "Courant coupé"
    Interrupteur sur **OFF** et câble USB **débranché** avant de toucher aux fils.

## 1. Fixer le capteur

1. Place-le à l'**avant** du robot, les deux cylindres vers l'extérieur.
2. Fixe-le avec son support, un collier ou du ruban double face.
3. Vérifie qu'il regarde droit devant, et pas vers le sol.

**Pourquoi pas vers le sol ?** Il prendrait le sol pour un obstacle.

<div class="photo">Le capteur fixé à l'avant du robot.</div>

## 2. Brancher les 4 fils

<div class="photo-vraie">
<figure><img src="../../assets/photos/hc-sr04-face.webp" alt="Capteur HC-SR04 vu de face, avec les broches Vcc, Trig, Echo et GND" loading="lazy"><figcaption>Les noms Vcc, Trig, Echo et GND sont imprimés au-dessus des broches.</figcaption></figure>
</div>

--8<-- "includes/schemas/cablage-capteur.html"

1. Noir : GND du capteur → GND de la carte.
2. Jaune : TRIG du capteur → broche 12.
3. Vert : ECHO du capteur → broche 11.
4. Rouge : VCC du capteur → 5V de la carte.

La carte a plusieurs broches GND. Elles sont toutes reliées : prends celle que tu veux.

## 3. Lire la distance

1. Laisse l'interrupteur sur **OFF**. L'USB suffit pour ce test.
2. Branche le câble USB et téléverse ce programme.
3. Ouvre **Outils**, puis **Moniteur série**. Choisis la vitesse **9600**.

```cpp title="03_capteur.ino"
--8<-- "arduino/03_capteur/03_capteur.ino"
```

Place ta main devant le capteur et rapproche-la. Le nombre doit diminuer.

## 4. Comprendre le calcul

Le son parcourt environ 340 mètres par seconde. Cela fait 0,034 cm par microseconde (un millionième de seconde).

On **divise par 2**, car le son fait l'aller et le retour.

??? question "Le son met 1000 microsecondes pour revenir. À quelle distance est l'obstacle ?"
    1000 × 0,034 ÷ 2 = **17 cm**. Le robot devra donc tourner.

!!! tip "Tu veux tester sans le capteur ?"
    La page [Tester en simulation](../simulation.md) montre comment faire dans ton navigateur.

## Fin de l'étape

!!! success "Vérification"
    Pose un livre à 20 cm, mesuré avec une règle. Si l'écran affiche entre 18 et 22 cm, c'est bon.

!!! bug "Erreurs fréquentes"
    - **Toujours « Aucun echo ».** TRIG et ECHO sont peut-être échangés. Vérifie aussi VCC et GND.
    - **Des signes bizarres s'affichent.** Mets la vitesse du moniteur série sur 9600.
    - **Les nombres sautent.** Vise un objet plat et dur. Un rideau ou un pull absorbe le son.

- [ ] Mon capteur mesure la bonne distance
