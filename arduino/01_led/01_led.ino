// Étape 3 : faire clignoter la petite lumière de la carte.

void setup() {
  // Ce bloc est lu une seule fois, au démarrage.
  pinMode(LED_BUILTIN, OUTPUT);     // La lumière est une sortie.
}

void loop() {
  // Ce bloc recommence sans fin.
  digitalWrite(LED_BUILTIN, HIGH);  // Allume la lumière.
  delay(1000);                      // Attend 1000 millisecondes = 1 seconde.
  digitalWrite(LED_BUILTIN, LOW);   // Éteint la lumière.
  delay(1000);                      // Attend encore 1 seconde.
}
