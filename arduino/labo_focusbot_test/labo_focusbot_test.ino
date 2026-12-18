// FocusBot : programme de test. Il sert aux étapes 1, 2 et 3.
// Écran, trois boutons, trois lumières et buzzer.

#include <Wire.h>
#include <LiquidCrystal_I2C.h>

const byte ADRESSE_ECRAN = 0x27;   // certains écrans utilisent 0x3F

const int BOUTON_OK = 2;
const int BOUTON_MINUTEUR = 3;
const int BOUTON_AUTRE = 4;
const int LED_VERTE = 5;
const int LED_BLEUE = 6;
const int LED_ROUGE = 7;
const int BUZZER = 8;

LiquidCrystal_I2C lcd(ADRESSE_ECRAN, 16, 2);

void setup() {
  Serial.begin(9600);
  Wire.begin();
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
  lcd.setCursor(0, 1);
  lcd.print(F("Test FocusBot"));

  pinMode(BOUTON_OK, INPUT_PULLUP);
  pinMode(BOUTON_MINUTEUR, INPUT_PULLUP);
  pinMode(BOUTON_AUTRE, INPUT_PULLUP);
  pinMode(LED_VERTE, OUTPUT);
  pinMode(LED_BLEUE, OUTPUT);
  pinMode(LED_ROUGE, OUTPUT);
  pinMode(BUZZER, OUTPUT);
}

void montrer(const char* nom, int led, int note) {
  lcd.clear();
  lcd.print(nom);
  digitalWrite(led, HIGH);
  tone(BUZZER, note, 200);
  delay(250);
  digitalWrite(led, LOW);
}

void loop() {
  if (digitalRead(BOUTON_OK) == LOW) montrer("OK", LED_VERTE, 523);
  if (digitalRead(BOUTON_MINUTEUR) == LOW) montrer("MINUTEUR", LED_BLEUE, 659);
  if (digitalRead(BOUTON_AUTRE) == LOW) montrer("AUTRE", LED_ROUGE, 784);
}
