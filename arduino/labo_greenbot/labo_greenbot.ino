// GreenBot : un robot jardinier qui t'aide à prendre soin d'une plante.
// Il mesure l'humidité de la terre et la lumière, puis donne des conseils.
// Il n'arrose pas : c'est toi qui décides.

#include <Wire.h>
#include <LiquidCrystal_I2C.h>

// ===== DEBUT : ta plante. Remplace ce bloc par celui du site. =====
const char PLANTE[] = "Basilic";   // 16 lettres au maximum, sans accent
const int HUMIDITE_MIN = 40;       // en dessous, la terre est trop sèche (en %)
const int HUMIDITE_MAX = 75;       // au dessus, la terre est trop humide (en %)
const int LUMIERE_MIN = 30;        // en dessous, il manque de lumière (en %)
const int LUMIERE_MAX = 85;        // au dessus, il y a trop de soleil (en %)
const int VERIF_HEURES = 24;       // le robot te demande de vérifier la plante toutes les 24 h
// ===== FIN : ta plante =====

// Calibrage : les valeurs lues par le capteur, terre sèche puis plante dans l'eau.
const int VALEUR_SEC = 560;        // capteur à l'air libre
const int VALEUR_EAU = 270;        // capteur plongé dans l'eau, jusqu'à la ligne
const int VALEUR_NOIR = 50;        // photorésistance dans le noir
const int VALEUR_SOLEIL = 900;     // photorésistance en pleine lumière

const byte ADRESSE_ECRAN = 0x27;        // certains écrans utilisent 0x3F
const long SECONDES_PAR_HEURE = 3600;   // mets 1 pour tester vite : 1 heure dure alors 1 seconde
const bool SON = true;                  // false pour un robot silencieux

const char* ENTRETIEN[] = {"Tourne le pot", "Retire feuilles", "Un peu d'engrais", "Essuie feuilles"};
const int NB_ENTRETIEN = sizeof(ENTRETIEN) / sizeof(ENTRETIEN[0]);

const int BOUTON_CONSEIL = 2;
const int BOUTON_VERIFIE = 3;
const int LED_VERTE = 5;
const int LED_JAUNE = 6;
const int LED_ROUGE = 7;
const int BUZZER = 8;
const int CAPTEUR_HUMIDITE = A0;
const int CAPTEUR_LUMIERE = A1;

enum Ecran { ETAT, CONSEIL, VALEURS };
enum Humidite { TROP_SEC, HUMIDITE_OK, TROP_HUMIDE };
enum Lumiere { TROP_SOMBRE, LUMIERE_OK, TROP_CLAIR };

LiquidCrystal_I2C lcd(ADRESSE_ECRAN, 16, 2);

Ecran ecran = ETAT;
int brutHumidite = 0;
int brutLumiere = 0;
int pourcentHumidite = 0;
int pourcentLumiere = 0;
Humidite humidite = HUMIDITE_OK;
Lumiere lumiere = LUMIERE_OK;
int conseilNumero = 0;
bool rappel = false;
bool dejaPrevenu = false;
unsigned long dernierRappel = 0;
unsigned long dernierMesure = 0;
unsigned long dernierBip = 0;
unsigned long dernierAffichage = 0;
unsigned long merciJusqua = 0;

bool enfonce[2];
unsigned long changement[2];

void son(int note, int duree) {
  if (SON) tone(BUZZER, note, duree);
}

void ecrire(byte rangee, const char* texte) {
  lcd.setCursor(0, rangee);
  byte i = 0;
  while (texte[i] != 0 && i < 16) {
    lcd.print(texte[i]);
    i++;
  }
  while (i < 16) {
    lcd.print(' ');
    i++;
  }
}

// Vrai une seule fois à chaque appui sur le bouton.
bool appui(int numero, int broche) {
  bool bas = digitalRead(broche) == LOW;
  unsigned long maintenant = millis();
  bool resultat = bas && !enfonce[numero] && (maintenant - changement[numero] > 50);
  if (bas != enfonce[numero]) {
    enfonce[numero] = bas;
    changement[numero] = maintenant;
  }
  return resultat;
}

// Moyenne de 10 mesures : elle évite les valeurs qui sautent.
int lireMoyenne(int broche) {
  long total = 0;
  for (int i = 0; i < 10; i++) {
    total += analogRead(broche);
    delay(2);
  }
  return total / 10;
}

// map() marche aussi quand le premier nombre est plus grand que le second.
int enPourcent(int valeur, int zero, int cent) {
  return constrain(map(valeur, zero, cent, 0, 100), 0, 100);
}

void mesurer() {
  brutHumidite = lireMoyenne(CAPTEUR_HUMIDITE);
  brutLumiere = lireMoyenne(CAPTEUR_LUMIERE);
  pourcentHumidite = enPourcent(brutHumidite, VALEUR_SEC, VALEUR_EAU);
  pourcentLumiere = enPourcent(brutLumiere, VALEUR_NOIR, VALEUR_SOLEIL);

  humidite = pourcentHumidite < HUMIDITE_MIN ? TROP_SEC : (pourcentHumidite > HUMIDITE_MAX ? TROP_HUMIDE : HUMIDITE_OK);
  lumiere = pourcentLumiere < LUMIERE_MIN ? TROP_SOMBRE : (pourcentLumiere > LUMIERE_MAX ? TROP_CLAIR : LUMIERE_OK);
}

const char* conseil() {
  if (humidite == TROP_SEC) return "Arrose un peu";
  if (humidite == TROP_HUMIDE) return "Laisse secher";
  if (lumiere == TROP_SOMBRE) return "Va pres fenetre";
  if (lumiere == TROP_CLAIR) return "Mets a l'ombre";
  return ENTRETIEN[conseilNumero % NB_ENTRETIEN];
}

bool toutVaBien() {
  return humidite == HUMIDITE_OK && lumiere == LUMIERE_OK;
}

void lumieres(unsigned long maintenant) {
  bool clignote = (maintenant / 300) % 2 == 0;
  if (rappel) {
    digitalWrite(LED_VERTE, LOW);
    digitalWrite(LED_JAUNE, clignote);
    digitalWrite(LED_ROUGE, LOW);
  } else {
    digitalWrite(LED_VERTE, toutVaBien());
    digitalWrite(LED_JAUNE, !toutVaBien() && humidite != TROP_SEC);
    digitalWrite(LED_ROUGE, humidite == TROP_SEC && clignote);
  }
}

void afficher(unsigned long maintenant) {
  char ligne[17];

  if (maintenant < merciJusqua) {
    ecrire(0, "Merci !");
    ecrire(1, "Plante verifiee");
    return;
  }
  if (rappel) {
    ecrire(0, "Rappel !");
    ecrire(1, "Verifie plantes");
    return;
  }

  if (ecran == ETAT) {
    ecrire(0, PLANTE);
    snprintf(ligne, sizeof(ligne), "Sol%3d%% Lum%3d%%", pourcentHumidite, pourcentLumiere);
    ecrire(1, ligne);
  } else if (ecran == CONSEIL) {
    ecrire(0, "Conseil :");
    ecrire(1, conseil());
  } else {
    snprintf(ligne, sizeof(ligne), "Sol  A0 : %4d", brutHumidite);
    ecrire(0, ligne);
    snprintf(ligne, sizeof(ligne), "Lum  A1 : %4d", brutLumiere);
    ecrire(1, ligne);
  }
}

void setup() {
  pinMode(BOUTON_CONSEIL, INPUT_PULLUP);
  pinMode(BOUTON_VERIFIE, INPUT_PULLUP);
  pinMode(LED_VERTE, OUTPUT);
  pinMode(LED_JAUNE, OUTPUT);
  pinMode(LED_ROUGE, OUTPUT);
  pinMode(BUZZER, OUTPUT);

  lcd.init();
  lcd.backlight();
  ecrire(0, "Bonjour !");
  ecrire(1, "Je suis GreenBot");
  son(523, 150);
  delay(1500);

  mesurer();
  dernierRappel = millis();
}

void loop() {
  unsigned long maintenant = millis();

  // 1. Les boutons.
  if (appui(0, BOUTON_CONSEIL)) {
    ecran = (Ecran)((ecran + 1) % 3);
    if (ecran == CONSEIL && toutVaBien()) conseilNumero++;
    son(659, 60);
  }
  if (appui(1, BOUTON_VERIFIE)) {
    rappel = false;
    dernierRappel = maintenant;
    merciJusqua = maintenant + 1500;
    son(1047, 200);
  }

  // 2. Les mesures, deux fois par seconde.
  if (maintenant - dernierMesure > 500) {
    dernierMesure = maintenant;
    mesurer();
    // Un seul bip quand la terre devient trop sèche.
    if (humidite == TROP_SEC && !dejaPrevenu) {
      son(440, 400);
      dejaPrevenu = true;
    }
    if (humidite != TROP_SEC) dejaPrevenu = false;
  }

  // 3. Le rappel pour vérifier la plante.
  if (!rappel && maintenant - dernierRappel >= (unsigned long)VERIF_HEURES * SECONDES_PAR_HEURE * 1000UL) {
    rappel = true;
  }
  if (rappel && maintenant - dernierBip > 2000) {
    son(880, 150);
    dernierBip = maintenant;
  }

  // 4. L'écran et les lumières.
  lumieres(maintenant);
  if (maintenant - dernierAffichage > 200) {
    afficher(maintenant);
    dernierAffichage = maintenant;
  }
}
