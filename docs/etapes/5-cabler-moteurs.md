---
etape: 5
objectif: Relier les moteurs, le module L298N, la carte et les piles
duree: 45 minutes
difficulte: 3
materiel: [robot monté, 6 fils mâle-femelle, fil rouge et fil noir, fiche ronde à vis, petit tournevis]
---

# Câbler les moteurs

C'est l'étape la plus longue. Prends ton temps : un fil à la fois.

!!! tip "Entraîne-toi d'abord"
    Branche ces fils dans l'[atelier virtuel](../atelier.md). Tu verras ce qui se passe si tu te trompes, sans rien abîmer.

!!! danger "Courant coupé, toujours"
    Le boîtier de piles est **vide**, son interrupteur est sur **OFF** et le câble USB est **débranché**.

## 1. Retirer deux cavaliers

Sur le module L298N, repère les broches **ENA** et **ENB**. Chacune porte un cavalier. Retire ces deux cavaliers et range-les.

**Pourquoi ?** Avec les cavaliers, les moteurs tournent toujours à fond. Sans eux, la carte peut régler leur vitesse.

!!! danger "ENA et ENB : choisis la bonne broche"
    Chaque cavalier retiré découvre **deux** broches. L'une est ENA (ou ENB), alignée avec IN1 à IN4. L'autre, en retrait, donne du 5 volts. Branche ton fil sur celle qui est **alignée avec IN1 à IN4**, jamais sur l'autre : tu pourrais abîmer la carte. En cas de doute, regarde la notice de ton module.

Il y a un troisième cavalier, près du bornier **12V**. **Laisse-le en place.** Il permet au module de fabriquer ses propres 5 volts.

<div class="photo-vraie">
<figure><img src="../../assets/photos/l298n.webp" alt="Module L298N vu de dessus : borniers bleus à gauche, à droite et en bas, rangée de broches en bas à droite" loading="lazy"><figcaption>ENA et ENB : les deux cavaliers noirs aux bouts de la rangée de broches, en bas à droite. Celui à garder est juste au-dessus du grand bornier, à gauche.</figcaption></figure>
</div>

## 2. Brancher les fils

Appuie sur « Fil suivant » pour voir les fils un par un.

--8<-- "includes/schemas/cablage-moteurs.html"

1. Rouge : moteur gauche, languette 1 → bornier OUT1 du module.
2. Noir : moteur gauche, languette 2 → bornier OUT2.
3. Rouge : moteur droit, languette 1 → bornier OUT3.
4. Noir : moteur droit, languette 2 → bornier OUT4.
5. Jaune : ENA du module → broche 10 de la carte.
6. Orange : IN1 du module → broche 9.
7. Vert : IN2 du module → broche 8.
8. Bleu : IN3 du module → broche 7.
9. Violet : IN4 du module → broche 6.
10. Gris : ENB du module → broche 5.
11. Rouge : bornier 12V du module → vis + de la fiche ronde.
12. Noir : bornier GND du module → vis − de la fiche ronde.
13. Noir : fil noir du boîtier de piles → bornier GND du module.
14. Rouge : fil rouge du boîtier de piles → bornier 12V du module.

<div class="photo-vraie">
<figure><img src="../../assets/photos/uno-dessus.webp" alt="Carte Arduino Uno vue de dessus" loading="lazy"><figcaption>Les broches 5 à 10 sont en haut de la carte. La prise ronde est en bas à gauche.</figcaption></figure>
<figure><img src="../../assets/photos/fils.webp" alt="Trois fils mâle-femelle" loading="lazy"><figcaption>La pointe va dans la carte, le trou va sur le module.</figcaption></figure>
</div>

Tu n'as pas ces couleurs ? Aucun problème. Seuls les points de départ et d'arrivée comptent. Pour les piles, garde quand même rouge = plus (+) et noir = moins (−).

!!! tip "Serrer un fil dans un bornier"
    Dévisse, glisse le bout dénudé dans le trou, revisse. Tire doucement : le fil ne doit pas bouger. Les borniers **12V** et **GND** reçoivent chacun **deux fils** : torsade leurs bouts ensemble avant de les glisser.

<div class="photo video">Serrer deux fils dans le même bornier (avec sous-titres).</div>

## 3. Comprendre ce montage

- **Le bornier s'appelle 12V, mais on y met environ 9 V.** C'est normal. Il accepte les 6 piles.
- **Les piles alimentent le module et la carte.** Le robot pourra rouler sans ordinateur.
- **La carte et le module partagent le même moins.** Ici, il passe par la fiche ronde. Sans ce « moins » commun, les ordres ne sont pas compris.

## 4. Vérifier avant de mettre les piles

- [ ] Les cavaliers ENA et ENB sont retirés
- [ ] Le rouge des piles arrive sur 12V, et pas sur 5V
- [ ] Le noir des piles arrive sur GND
- [ ] Sur la fiche ronde, le rouge est sur + et le noir sur −
- [ ] Aucun bout de métal nu ne dépasse des borniers
- [ ] Chaque fil résiste quand on tire doucement

!!! jeunes "Pour les plus jeunes"
    Fais relire ces 6 points par quelqu'un avant de mettre les piles. Deux paires d'yeux valent mieux qu'une.

Maintenant :

1. Pose le robot sur un livre, **roues dans le vide**.
2. Mets les 6 piles. L'interrupteur reste sur OFF.
3. Branche la fiche ronde dans la carte.
4. Passe l'interrupteur sur ON.

Les roues peuvent bouger si la carte contient déjà un autre programme. C'est pour cela qu'elles sont dans le vide.

## Fin de l'étape

!!! success "Vérification"
    Si une lumière s'allume sur le module **et** sur la carte, et que rien ne chauffe, c'est bon. Repasse l'interrupteur sur OFF.

!!! bug "Erreurs fréquentes"
    - **Rien ne s'allume.** Vérifie le sens de chaque pile, puis l'interrupteur.
    - **Seul le module s'allume.** Vérifie la fiche ronde : branchement, + et −.
    - **Ça chauffe ou ça sent.** Coupe tout de suite. Cherche deux fils qui se touchent ou une inversion entre + et −.

- [ ] Mon câblage est vérifié
