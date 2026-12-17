// Étape 7 : mesurer une distance et l'afficher sur l'ordinateur.

const int TRIG = 12;  // envoie le son
const int ECHO = 11;  // écoute le retour

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  Serial.begin(9600);  // ouvre la discussion avec l'ordinateur
}

void loop() {
  // Envoie un son très court.
  digitalWrite(TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);

  // Mesure le temps de l'aller-retour (0 si aucun écho ne revient).
  unsigned long duree = pulseIn(ECHO, HIGH, 30000);

  if (duree == 0) {
    Serial.println("Aucun echo");
  } else {
    // Le son parcourt 0,034 cm par microseconde.
    // On divise par 2, car il fait l'aller ET le retour.
    float distance = duree * 0.034 / 2;
    Serial.print("Distance : ");
    Serial.print(distance);
    Serial.println(" cm");
  }

  delay(300);
}
