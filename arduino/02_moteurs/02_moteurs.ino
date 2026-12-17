// Étape 6 : tester les deux moteurs, l'un après l'autre.
// Attention : les roues doivent être dans le vide !

// Moteur gauche
const int ENA = 10;  // vitesse
const int IN1 = 9;   // sens
const int IN2 = 8;   // sens

// Moteur droit
const int IN3 = 7;   // sens
const int IN4 = 6;   // sens
const int ENB = 5;   // vitesse

const int VITESSE = 160;  // de 0 (arrêt) à 255 (maximum)

void setup() {
  pinMode(ENA, OUTPUT);
  pinMode(IN1, OUTPUT);
  pinMode(IN2, OUTPUT);
  pinMode(IN3, OUTPUT);
  pinMode(IN4, OUTPUT);
  pinMode(ENB, OUTPUT);

  analogWrite(ENA, VITESSE);
  analogWrite(ENB, VITESSE);
  delay(3000);  // 3 secondes pour retirer tes mains
}

void loop() {
  // 1. La roue gauche avance pendant 2 secondes.
  digitalWrite(IN1, HIGH);
  digitalWrite(IN2, LOW);
  delay(2000);
  arreter();

  // 2. La roue gauche recule.
  digitalWrite(IN1, LOW);
  digitalWrite(IN2, HIGH);
  delay(2000);
  arreter();

  // 3. La roue droite avance.
  digitalWrite(IN3, HIGH);
  digitalWrite(IN4, LOW);
  delay(2000);
  arreter();

  // 4. La roue droite recule.
  digitalWrite(IN3, LOW);
  digitalWrite(IN4, HIGH);
  delay(2000);
  arreter();
}

// Arrête les deux moteurs pendant 1 seconde.
void arreter() {
  digitalWrite(IN1, LOW);
  digitalWrite(IN2, LOW);
  digitalWrite(IN3, LOW);
  digitalWrite(IN4, LOW);
  delay(1000);
}
