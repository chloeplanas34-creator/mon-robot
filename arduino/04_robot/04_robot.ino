// Étape 8 : le robot roule seul et évite les obstacles.

// ----- Réglages : tu peux changer ces nombres -----
const int VITESSE_GAUCHE = 160;   // de 0 à 255
const int VITESSE_DROITE = 160;   // de 0 à 255
const int DISTANCE_MIN = 20;      // en centimètres
const int DUREE_RECUL = 500;      // en millisecondes
const int DUREE_VIRAGE = 450;     // en millisecondes

// ----- Branchements -----
const int ENA = 10;   // moteur gauche : vitesse
const int IN1 = 9;    // moteur gauche : sens
const int IN2 = 8;    // moteur gauche : sens
const int IN3 = 7;    // moteur droit : sens
const int IN4 = 6;    // moteur droit : sens
const int ENB = 5;    // moteur droit : vitesse
const int TRIG = 12;  // capteur : envoie le son
const int ECHO = 11;  // capteur : écoute le retour

bool tournerADroite = true;

void setup() {
  pinMode(ENA, OUTPUT);
  pinMode(IN1, OUTPUT);
  pinMode(IN2, OUTPUT);
  pinMode(IN3, OUTPUT);
  pinMode(IN4, OUTPUT);
  pinMode(ENB, OUTPUT);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  Serial.begin(9600);

  arreter();
  delay(3000);  // 3 secondes pour poser le robot au sol
}

void loop() {
  float distance = mesurerDistance();
  Serial.println(distance);

  if (distance < DISTANCE_MIN) {
    // Obstacle ! On s'arrête, on recule, on tourne.
    arreter();
    delay(200);
    reculer();
    delay(DUREE_RECUL);

    if (tournerADroite) {
      pivoterDroite();
    } else {
      pivoterGauche();
    }
    delay(DUREE_VIRAGE);
    arreter();
    delay(200);

    tournerADroite = !tournerADroite;  // l'autre côté la prochaine fois
  } else {
    avancer();
  }

  delay(60);  // laisse au son le temps de disparaître
}

// Renvoie la distance en cm. Sans écho, la voie est libre : on renvoie 400.
float mesurerDistance() {
  digitalWrite(TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);

  unsigned long duree = pulseIn(ECHO, HIGH, 30000);
  if (duree == 0) {
    return 400;
  }
  return duree * 0.034 / 2;
}

// Un nombre positif fait avancer la roue, un nombre négatif la fait reculer.
void moteurGauche(int vitesse) {
  digitalWrite(IN1, vitesse > 0 ? HIGH : LOW);
  digitalWrite(IN2, vitesse < 0 ? HIGH : LOW);
  analogWrite(ENA, abs(vitesse));
}

void moteurDroit(int vitesse) {
  digitalWrite(IN3, vitesse > 0 ? HIGH : LOW);
  digitalWrite(IN4, vitesse < 0 ? HIGH : LOW);
  analogWrite(ENB, abs(vitesse));
}

void avancer() {
  moteurGauche(VITESSE_GAUCHE);
  moteurDroit(VITESSE_DROITE);
}

void reculer() {
  moteurGauche(-VITESSE_GAUCHE);
  moteurDroit(-VITESSE_DROITE);
}

void pivoterDroite() {
  moteurGauche(VITESSE_GAUCHE);
  moteurDroit(-VITESSE_DROITE);
}

void pivoterGauche() {
  moteurGauche(-VITESSE_GAUCHE);
  moteurDroit(VITESSE_DROITE);
}

void arreter() {
  moteurGauche(0);
  moteurDroit(0);
}
