// GreenBot : programme de test. Il sert aux étapes 1, 2 et 3.
// Il affiche les valeurs brutes des deux capteurs et teste les lumières, le son et les boutons.

#include <Wire.h>
#include <LiquidCrystal_I2C.h>

const byte ADRESSE_ECRAN = 0x27;   // certains écrans utilisent 0x3F

const int BOUTON_CONSEIL = 2;
const int BOUTON_VERIFIE = 3;
const int LED_VERTE = 5;
const int LED_JAUNE = 6;
const int LED_ROUGE = 7;
const int BUZZER = 8;
const int CAPTEUR_HUMIDITE = A0;
const int CAPTEUR_LUMIERE = A1;

LiquidCrystal_I2C lcd(ADRESSE_ECRAN, 16, 2);

int led = 0;
unsigned long dernierBouton = 0;
unsigned long dernierAffichage = 0;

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
  lcd.print(F("Test GreenBot"));

  pinMode(BOUTON_CONSEIL, INPUT_PULLUP);
  pinMode(BOUTON_VERIFIE, INPUT_PULLUP);
  pinMode(LED_VERTE, OUTPUT);
  pinMode(LED_JAUNE, OUTPUT);
  pinMode(LED_ROUGE, OUTPUT);
  pinMode(BUZZER, OUTPUT);
  delay(1000);
}

void loop() {
  unsigned long maintenant = millis();

  // Le bouton CONSEIL allume une lumière après l'autre.
  if (digitalRead(BOUTON_CONSEIL) == LOW && maintenant - dernierBouton > 300) {
    dernierBouton = maintenant;
    led = (led + 1) % 3;
    digitalWrite(LED_VERTE, led == 0);
    digitalWrite(LED_JAUNE, led == 1);
    digitalWrite(LED_ROUGE, led == 2);
  }
  // Le bouton VERIFIE joue une note.
  if (digitalRead(BOUTON_VERIFIE) == LOW) tone(BUZZER, 659, 100);

  // Les capteurs, deux fois par seconde.
  if (maintenant - dernierAffichage > 500) {
    dernierAffichage = maintenant;
    int humidite = analogRead(CAPTEUR_HUMIDITE);
    int lumiere = analogRead(CAPTEUR_LUMIERE);

    lcd.setCursor(0, 0);
    lcd.print(F("Sol   : "));
    lcd.print(humidite);
    lcd.print(F("    "));
    lcd.setCursor(0, 1);
    lcd.print(F("Lumiere : "));
    lcd.print(lumiere);
    lcd.print(F("   "));

    Serial.print(F("humidite = "));
    Serial.print(humidite);
    Serial.print(F("   lumiere = "));
    Serial.println(lumiere);
  }
}
