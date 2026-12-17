// DailyBot : le robot assistant du quotidien.

#include <Wire.h>
#include <RTClib.h>
#include <LiquidCrystal_I2C.h>
#include <Servo.h>

struct Activite {
  byte heure;
  byte minute;
  const char* titre;      // 16 lettres au maximum, sans accent
  const char* etapes[4];  // 4 étapes au maximum
};

// ===== DEBUT : ta journée. Remplace ce bloc par celui du site. =====
const char NOM[] = "DailyBot";
const char HABITUDE[] = "Boire de l'eau";
const int HABITUDE_MINUTES = 120;  // 0 pour ne pas avoir d'habitude

const Activite PROGRAMME[] = {
  {7, 30, "Petit-dej", {"Mange un fruit", "Range ton bol", "Brosse tes dents"}},
  {8, 0, "Depart", {"Prends ton sac", "Prends tes cles", "Ferme la porte"}},
  {17, 0, "Devoirs", {"Ouvre ton agenda", "Fais le + dur", "Prepare ton sac"}},
  {18, 30, "Sport", {"Mets ta tenue", "Bouge 20 minutes", "Etire-toi"}},
  {21, 0, "Coucher", {"Pose l'ecran", "Lis un peu", "Eteins la lampe"}},
};
// ===== FIN : ta journée =====

const byte ADRESSE_ECRAN = 0x27;   // certains écrans utilisent 0x3F
const bool REGLER_HEURE = false;   // true une seule fois, pour remettre à l'heure
const int REPORT = 5;              // minutes ajoutées par le bouton PLUS TARD
const int HABITUDE_DEBUT = 8 * 60;
const int HABITUDE_FIN = 20 * 60;

const int OK = 2;
const int PLUS_TARD = 3;
const int PROG = 4;
const int OEIL_GAUCHE = 5;
const int OEIL_DROIT = 6;
const int BUZZER = 8;
const int BRAS = 9;

const int NB = sizeof(PROGRAMME) / sizeof(PROGRAMME[0]);

enum Ecran { ACCUEIL, RAPPEL, GUIDE, HABITUDE_ECRAN };

LiquidCrystal_I2C lcd(ADRESSE_ECRAN, 16, 2);
RTC_DS3231 horloge;
Servo bras;

Ecran ecran = ACCUEIL;
bool fait[NB];
int rappelA[NB];          // minute du prochain rappel de chaque activité
int prochaineHabitude;
int courante = 0;         // activité en cours
int etape = 0;
int choisie = -1;         // activité regardée avec le bouton PROGRAMME
int maintenant = 0;       // en minutes depuis minuit
int jour = -1;
int dernierSignal = -1;
unsigned long finChoix = 0;
char affiche[2][17];

void setup() {
  pinMode(OK, INPUT_PULLUP);
  pinMode(PLUS_TARD, INPUT_PULLUP);
  pinMode(PROG, INPUT_PULLUP);
  pinMode(OEIL_GAUCHE, OUTPUT);
  pinMode(OEIL_DROIT, OUTPUT);

  lcd.init();
  lcd.backlight();
  if (!horloge.begin()) {
    ecrire("Horloge absente", "Verifie les fils");
    while (true) {
      delay(1000);
    }
  }
  if (REGLER_HEURE || horloge.lostPower()) {
    horloge.adjust(DateTime(F(__DATE__), F(__TIME__)));
  }

  char ligne[17];
  snprintf(ligne, sizeof(ligne), "Je suis %s", NOM);
  ecrire("Bonjour !", ligne);
  yeux(255);
  delay(2500);
}

void loop() {
  lireHeure();
  if (ecran == ACCUEIL) {
    chercherRappel();
  }
  signaler();

  if (appui(OK)) {
    boutonOk();
  } else if (appui(PLUS_TARD)) {
    boutonPlusTard();
  } else if (appui(PROG)) {
    boutonProgramme();
  }

  if (choisie >= 0 && millis() > finChoix) {
    choisie = -1;  // retour à l'accueil après 6 secondes
  }
  afficher();
  delay(20);
}

// ---------- Le temps ----------

void lireHeure() {
  DateTime t = horloge.now();
  maintenant = t.hour() * 60 + t.minute();
  if (t.day() != jour) {  // nouveau jour : tout recommence
    jour = t.day();
    for (int i = 0; i < NB; i++) {
      fait[i] = false;
      rappelA[i] = PROGRAMME[i].heure * 60 + PROGRAMME[i].minute;
    }
    prochaineHabitude = max(maintenant, HABITUDE_DEBUT) + HABITUDE_MINUTES;
    ecran = ACCUEIL;
  }
}

// Un rappel reste valable pendant une heure.
void chercherRappel() {
  for (int i = 0; i < NB; i++) {
    if (!fait[i] && maintenant >= rappelA[i] && maintenant < rappelA[i] + 60) {
      courante = i;
      changer(RAPPEL);
      return;
    }
  }
  if (HABITUDE_MINUTES > 0 && maintenant >= prochaineHabitude && maintenant < HABITUDE_FIN) {
    changer(HABITUDE_ECRAN);
  }
}

// La première activité qui n'est ni faite, ni dépassée.
int suivante() {
  int trouvee = -1;
  for (int i = 0; i < NB; i++) {
    if (!fait[i] && maintenant < rappelA[i] + 60 && (trouvee < 0 || rappelA[i] < rappelA[trouvee])) {
      trouvee = i;
    }
  }
  return trouvee;
}

// ---------- Les boutons ----------

bool appui(int bouton) {
  if (digitalRead(bouton) == HIGH) {
    return false;
  }
  delay(30);  // ignore les petits rebonds du bouton
  if (digitalRead(bouton) == HIGH) {
    return false;
  }
  while (digitalRead(bouton) == LOW) {
    delay(5);  // attend que le doigt se lève
  }
  delay(30);
  return true;
}

void boutonOk() {
  if (ecran == ACCUEIL) {
    int i = choisie >= 0 ? choisie : suivante();
    if (i >= 0 && !fait[i]) {
      courante = i;
      commencer();
    }
  } else if (ecran == RAPPEL) {
    commencer();
  } else if (ecran == GUIDE) {
    etape++;
    tone(BUZZER, 880, 80);
    if (etape >= nombreEtapes(courante)) {
      terminer();
    }
  } else {
    prochaineHabitude = maintenant + HABITUDE_MINUTES;
    feliciter("Bravo !", "Bonne habitude");
  }
}

void boutonPlusTard() {
  if (ecran == HABITUDE_ECRAN) {
    prochaineHabitude = maintenant + REPORT;
  } else if (ecran == RAPPEL || ecran == GUIDE) {
    rappelA[courante] = maintenant + REPORT;
  } else {
    return;
  }
  ecrire("D'accord !", "A tout a l'heure");
  delay(1500);
  changer(ACCUEIL);
}

void boutonProgramme() {
  if (ecran == ACCUEIL) {
    choisie = (choisie + 1) % NB;
    finChoix = millis() + 6000;
  }
}

void commencer() {
  etape = 0;
  changer(GUIDE);
  if (nombreEtapes(courante) == 0) {
    terminer();
  }
}

void terminer() {
  fait[courante] = true;
  feliciter("Bravo !", PROGRAMME[courante].titre);
}

int nombreEtapes(int i) {
  int n = 0;
  while (n < 4 && PROGRAMME[i].etapes[n] != nullptr) {
    n++;
  }
  return n;
}

// ---------- L'écran, les yeux, le son et le bras ----------

void changer(Ecran nouveau) {
  ecran = nouveau;
  choisie = -1;
  dernierSignal = -1;
}

// Pendant un rappel : un signal tout de suite, puis un par minute.
void signaler() {
  if (ecran == RAPPEL || ecran == HABITUDE_ECRAN) {
    yeux((millis() / 400) % 2 ? 255 : 20);
    if (maintenant != dernierSignal) {
      dernierSignal = maintenant;
      afficher();
      tone(BUZZER, 660, 150);
      delay(200);
      tone(BUZZER, 880, 250);
      saluer();
    }
    if (ecran == RAPPEL && maintenant >= rappelA[courante] + 60) {
      changer(ACCUEIL);  // personne n'a répondu pendant une heure
    }
  } else {
    yeux(ecran == GUIDE ? 255 : 60);
  }
}

void saluer() {
  bras.attach(BRAS);
  for (int i = 0; i < 2; i++) {
    bras.write(120);
    delay(300);
    bras.write(60);
    delay(300);
  }
  bras.write(20);
  delay(300);
  bras.detach();  // le moteur se repose
}

void feliciter(const char* haut, const char* bas) {
  ecrire(haut, bas);
  yeux(255);
  const int notes[] = {523, 659, 784, 1047};
  for (int i = 0; i < 4; i++) {
    tone(BUZZER, notes[i], 120);
    delay(150);
  }
  saluer();
  changer(ACCUEIL);
}

void yeux(int force) {
  analogWrite(OEIL_GAUCHE, force);
  analogWrite(OEIL_DROIT, force);
}

void afficher() {
  char haut[17];
  char bas[17];
  if (ecran == RAPPEL) {
    ecrire("C'est l'heure !", PROGRAMME[courante].titre);
  } else if (ecran == GUIDE) {
    snprintf(haut, sizeof(haut), "Etape %d/%d", etape + 1, nombreEtapes(courante));
    ecrire(haut, PROGRAMME[courante].etapes[etape]);
  } else if (ecran == HABITUDE_ECRAN) {
    ecrire("Petite habitude", HABITUDE);
  } else if (choisie >= 0) {
    snprintf(haut, sizeof(haut), "%02d:%02d %d/%d %s", PROGRAMME[choisie].heure, PROGRAMME[choisie].minute,
             choisie + 1, NB, fait[choisie] ? "fait" : "");
    ecrire(haut, PROGRAMME[choisie].titre);
  } else {
    int faits = 0;
    for (int i = 0; i < NB; i++) {
      faits += fait[i];
    }
    snprintf(haut, sizeof(haut), "%02d:%02d  %d/%d faits", maintenant / 60, maintenant % 60, faits, NB);
    int i = suivante();
    if (i >= 0) {
      snprintf(bas, sizeof(bas), "%02d:%02d %s", rappelA[i] / 60 % 24, rappelA[i] % 60, PROGRAMME[i].titre);
      ecrire(haut, bas);
    } else {
      ecrire(haut, "Journee finie !");
    }
  }
}

// Écrit seulement si le texte a changé, pour éviter que l'écran clignote.
void ecrire(const char* haut, const char* bas) {
  const char* textes[] = {haut, bas};
  for (int ligne = 0; ligne < 2; ligne++) {
    char complet[17];
    snprintf(complet, sizeof(complet), "%-16s", textes[ligne]);
    if (strcmp(complet, affiche[ligne]) != 0) {
      strcpy(affiche[ligne], complet);
      lcd.setCursor(0, ligne);
      lcd.print(complet);
    }
  }
}
