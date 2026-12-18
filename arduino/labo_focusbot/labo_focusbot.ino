// FocusBot : un robot compagnon de concentration et d'organisation.
// Une seule tâche à la fois, des étapes simples, un minuteur avec pauses,
// des rappels et des lumières. Ce n'est pas un appareil médical.

#include <Wire.h>
#include <LiquidCrystal_I2C.h>

struct Tache {
  const char* titre;      // 11 lettres au maximum, sans accent
  bool importante;        // true : le robot te la rappelle en priorité
  const char* etapes[4];  // de 1 à 4 étapes, 16 lettres chacune
};

// ===== DEBUT : tes réglages. Remplace ce bloc par celui du site. =====
const int FOCUS_MINUTES = 25;       // durée d'une période de concentration
const int PAUSE_MINUTES = 5;        // durée d'une pause
const int RAPPEL_MINUTES = 45;      // 0 pour ne pas avoir de rappel
const char RAPPEL_TEXTE[] = "Bois un verre";

const Tache PROGRAMME[] = {
  {"Devoirs", true, {"Ouvre ton cahier", "Lis la consigne", "Fais l'exo 1"}},
  {"Ma chambre", false, {"Ramasse 5 objets", "Range le bureau"}},
  {"Mon sac", true, {"Ouvre l'agenda", "Prends ton livre", "Ferme ton sac"}},
};
// ===== FIN : tes réglages =====

const byte ADRESSE_ECRAN = 0x27;        // certains écrans utilisent 0x3F
const int SECONDES_PAR_MINUTE = 60;     // mets 1 pour tester vite : 1 minute dure alors 1 seconde
const bool SON = true;                  // false pour un robot silencieux

const char* IDEES_PAUSE[] = {"Bois un verre", "Etire-toi", "Regarde loin", "Respire 3 fois"};
const int NB_IDEES = sizeof(IDEES_PAUSE) / sizeof(IDEES_PAUSE[0]);

const int BOUTON_OK = 2;
const int BOUTON_MINUTEUR = 3;
const int BOUTON_AUTRE = 4;
const int LED_VERTE = 5;   // concentration
const int LED_BLEUE = 6;   // pause
const int LED_ROUGE = 7;   // rappel
const int BUZZER = 8;

const int NB = sizeof(PROGRAMME) / sizeof(PROGRAMME[0]);

enum Mode { CHOIX, CONCENTRATION, PAUSE, RAPPEL, TERMINE };

LiquidCrystal_I2C lcd(ADRESSE_ECRAN, 16, 2);

Mode mode = CHOIX;
Mode modeAvantRappel = CHOIX;
bool fait[NB];
int tache = 0;
int etape = 0;
int idee = 0;
unsigned long debutPhase = 0;
unsigned long debutRappel = 0;
unsigned long dernierRappel = 0;
unsigned long dernierBip = 0;
unsigned long dernierAffichage = 0;
unsigned long bravoJusqua = 0;

const int NB_BOUTONS = 3;
const int BROCHES[NB_BOUTONS] = {BOUTON_OK, BOUTON_MINUTEUR, BOUTON_AUTRE};
bool enfonce[NB_BOUTONS];
unsigned long changement[NB_BOUTONS];

unsigned long enMillis(int minutes) {
  return (unsigned long)minutes * SECONDES_PAR_MINUTE * 1000UL;
}

int nombreEtapes(int t) {
  int n = 0;
  while (n < 4 && PROGRAMME[t].etapes[n] != nullptr && PROGRAMME[t].etapes[n][0] != 0) n++;
  return n;
}

void son(int note, int duree) {
  if (SON) tone(BUZZER, note, duree);
}

void ecrire(byte rangee, const char* texte) {
  if (texte == nullptr) texte = "";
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
bool appui(int numero) {
  bool bas = digitalRead(BROCHES[numero]) == LOW;
  unsigned long maintenant = millis();
  bool resultat = bas && !enfonce[numero] && (maintenant - changement[numero] > 50);
  if (bas != enfonce[numero]) {
    enfonce[numero] = bas;
    changement[numero] = maintenant;
  }
  return resultat;
}

int premiereTacheImportante() {
  for (int i = 0; i < NB; i++) {
    if (!fait[i] && PROGRAMME[i].importante) return i;
  }
  return -1;
}

// Cherche la tâche suivante qui n'est pas finie. Renvoie -1 s'il n'y en a plus.
int tacheSuivante(int depart) {
  for (int i = 1; i <= NB; i++) {
    int t = (depart + i) % NB;
    if (!fait[t]) return t;
  }
  return -1;
}

void toutRecommencer() {
  for (int i = 0; i < NB; i++) fait[i] = false;
  tache = 0;
  etape = 0;
  mode = CHOIX;
  dernierRappel = millis();
}

void changerTache(int nouvelle) {
  if (nouvelle < 0) {
    mode = TERMINE;
    son(784, 400);
  } else {
    tache = nouvelle;
    etape = 0;
  }
}

void etapeSuivante() {
  etape++;
  if (etape >= nombreEtapes(tache)) {
    fait[tache] = true;
    bravoJusqua = millis() + 2000;
    son(1047, 300);
    changerTache(tacheSuivante(tache));
  } else {
    son(659, 80);
  }
}

void lumieres(unsigned long maintenant) {
  bool clignote = (maintenant / 300) % 2 == 0;
  digitalWrite(LED_VERTE, mode == CONCENTRATION);
  digitalWrite(LED_BLEUE, mode == PAUSE);
  digitalWrite(LED_ROUGE, mode == RAPPEL && clignote);
}

void afficher(unsigned long maintenant) {
  char ligne[17];

  if (mode == TERMINE) {
    ecrire(0, "Bravo !");
    ecrire(1, "Tout est fait");
    return;
  }
  if (mode == RAPPEL) {
    ecrire(0, "RAPPEL !");
    ecrire(1, RAPPEL_TEXTE);
    return;
  }
  if (maintenant < bravoJusqua) {
    ecrire(0, "Bravo !");
    ecrire(1, "Tache terminee");
    return;
  }

  int total = nombreEtapes(tache);
  if (mode == CONCENTRATION || mode == PAUSE) {
    unsigned long duree = enMillis(mode == CONCENTRATION ? FOCUS_MINUTES : PAUSE_MINUTES);
    unsigned long reste = (duree - (maintenant - debutPhase)) / 1000;
    if (mode == CONCENTRATION) {
      snprintf(ligne, sizeof(ligne), "FOCUS %02d:%02d  %d/%d", (int)(reste / 60), (int)(reste % 60), etape + 1, total);
      ecrire(0, ligne);
      ecrire(1, PROGRAMME[tache].etapes[etape]);
    } else {
      snprintf(ligne, sizeof(ligne), "PAUSE %02d:%02d", (int)(reste / 60), (int)(reste % 60));
      ecrire(0, ligne);
      ecrire(1, IDEES_PAUSE[idee]);
    }
    return;
  }

  // CHOIX : une seule tâche, une seule instruction.
  snprintf(ligne, sizeof(ligne), "%-11.11s %d/%d", PROGRAMME[tache].titre, etape + 1, total);
  ecrire(0, ligne);
  ecrire(1, PROGRAMME[tache].etapes[etape]);
}

void setup() {
  pinMode(BOUTON_OK, INPUT_PULLUP);
  pinMode(BOUTON_MINUTEUR, INPUT_PULLUP);
  pinMode(BOUTON_AUTRE, INPUT_PULLUP);
  pinMode(LED_VERTE, OUTPUT);
  pinMode(LED_BLEUE, OUTPUT);
  pinMode(LED_ROUGE, OUTPUT);
  pinMode(BUZZER, OUTPUT);

  lcd.init();
  lcd.backlight();
  ecrire(0, "Bonjour !");
  ecrire(1, "Je suis FocusBot");
  son(523, 150);
  delay(1500);

  toutRecommencer();
}

void loop() {
  unsigned long maintenant = millis();

  // 1. Les boutons.
  bool ok = appui(0);
  bool minuteur = appui(1);
  bool autre = appui(2);

  if (mode == RAPPEL) {
    if (ok) {
      // Le temps du rappel ne compte pas dans la période en cours.
      debutPhase += maintenant - debutRappel;
      mode = modeAvantRappel;
      int importante = premiereTacheImportante();
      if (importante >= 0 && importante != tache) changerTache(importante);
    }
  } else if (mode == TERMINE) {
    if (minuteur || ok) toutRecommencer();
  } else {
    if (ok && mode != PAUSE) etapeSuivante();
    if (autre && mode != PAUSE) changerTache(tacheSuivante(tache));
    if (minuteur) {
      if (mode == CHOIX) {
        mode = CONCENTRATION;
        debutPhase = maintenant;
        son(523, 150);
      } else {
        mode = CHOIX;   // arrête le minuteur
        son(392, 150);
      }
    }
  }

  // 2. Le temps qui passe.
  if (mode == CONCENTRATION && maintenant - debutPhase >= enMillis(FOCUS_MINUTES)) {
    mode = PAUSE;
    debutPhase = maintenant;
    idee = (idee + 1) % NB_IDEES;
    son(880, 400);
  } else if (mode == PAUSE && maintenant - debutPhase >= enMillis(PAUSE_MINUTES)) {
    mode = CHOIX;
    son(523, 200);
  }

  if (RAPPEL_MINUTES > 0 && mode != RAPPEL && mode != TERMINE &&
      maintenant - dernierRappel >= enMillis(RAPPEL_MINUTES)) {
    modeAvantRappel = mode;
    mode = RAPPEL;
    debutRappel = maintenant;
    dernierRappel = maintenant;
  }
  if (mode == RAPPEL && maintenant - dernierBip > 1500) {
    son(880, 150);
    dernierBip = maintenant;
  }

  // 3. L'écran et les lumières.
  lumieres(maintenant);
  if (maintenant - dernierAffichage > 200) {
    afficher(maintenant);
    dernierAffichage = maintenant;
  }
}
