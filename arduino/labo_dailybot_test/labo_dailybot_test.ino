// DailyBot : programme de test. Il essaie chaque pièce, une par une.
// Tu peux l'utiliser même si toutes les pièces ne sont pas encore branchées.

#include <Wire.h>
#include <RTClib.h>
#include <LiquidCrystal_I2C.h>
#include <Servo.h>

const int OK = 2;
const int PLUS_TARD = 3;
const int PROG = 4;
const int OEIL_GAUCHE = 5;
const int OEIL_DROIT = 6;
const int BUZZER = 8;
const int BRAS = 9;

const byte ADRESSE_ECRAN = 0x27;  // certains écrans utilisent 0x3F

LiquidCrystal_I2C lcd(ADRESSE_ECRAN, 16, 2);
RTC_DS3231 horloge;
Servo bras;
bool horlogePresente = false;

void setup() {
  pinMode(OK, INPUT_PULLUP);
  pinMode(PLUS_TARD, INPUT_PULLUP);
  pinMode(PROG, INPUT_PULLUP);
  pinMode(OEIL_GAUCHE, OUTPUT);
  pinMode(OEIL_DROIT, OUTPUT);
  Serial.begin(9600);
  Wire.begin();

  // Cherche l'écran et l'horloge.
  Serial.println(F("Modules trouves :"));
  for (byte adresse = 1; adresse < 127; adresse++) {
    Wire.beginTransmission(adresse);
    if (Wire.endTransmission() == 0) {
      Serial.print(F("  0x"));
      Serial.println(adresse, HEX);
    }
  }

  lcd.init();
  lcd.backlight();
  lcd.print(F("Bonjour !"));

  horlogePresente = horloge.begin();
  if (horlogePresente && horloge.lostPower()) {
    // Première utilisation : on prend l'heure de l'ordinateur.
    horloge.adjust(DateTime(F(__DATE__), F(__TIME__)));
  }
}

void loop() {
  // L'heure s'affiche sur la deuxième ligne.
  lcd.setCursor(0, 1);
  if (horlogePresente) {
    DateTime t = horloge.now();
    char texte[17];
    snprintf(texte, sizeof(texte), "Heure : %02d:%02d:%02d", t.hour(), t.minute(), t.second());
    lcd.print(texte);
  } else {
    lcd.print(F("Horloge absente "));
  }

  tester(OK, "Bouton OK       ", 880);
  tester(PLUS_TARD, "Bouton + TARD   ", 660);
  tester(PROG, "Bouton PROG     ", 520);
  delay(100);
}

// Si le bouton est appuyé : un son, les yeux s'allument, le bras bouge.
void tester(int bouton, const char* nom, int note) {
  if (digitalRead(bouton) == HIGH) {
    return;  // pas appuyé
  }
  lcd.setCursor(0, 0);
  lcd.print(nom);
  tone(BUZZER, note, 200);
  digitalWrite(OEIL_GAUCHE, HIGH);
  digitalWrite(OEIL_DROIT, HIGH);
  if (bouton == OK) {
    bras.attach(BRAS);
    bras.write(120);
    delay(400);
    bras.write(30);
    delay(400);
    bras.detach();
  }
  delay(200);
  digitalWrite(OEIL_GAUCHE, LOW);
  digitalWrite(OEIL_DROIT, LOW);
}
