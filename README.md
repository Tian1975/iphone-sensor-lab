# iPhone Sensor Lab v0.1

Laboratori personal de sensors per a iPhone. Interfície en català, tema fosc i dades emmagatzemades localment.

## Inclòs a v0.1
- Moviment: `devicemotion` (acceleració incloent gravetat i taxa de rotació si el navegador les proporciona).
- Orientació: `deviceorientation` i rumb de brúixola quan estigui disponible.
- GPS: geolocalització amb precisió estimada.
- Àudio: micròfon i espectre de freqüències mitjançant Web Audio.
- Enregistrament manual de sessions i dades en directe.
- Persistència amb IndexedDB.
- Exportació CSV per sessió.
- PWA instal·lable i app shell cachejat.

## Limitacions conegudes
- Safari/iOS pot restringir o no exposar determinats esdeveniments i camps. Un valor `—` vol dir que el navegador no l'ha proporcionat.
- Els permisos de moviment poden requerir una acció explícita i consentiment.
- GPS i micròfon requereixen permisos; els sensors web necessiten HTTPS (excepte localhost).
- La captura no està garantida si es bloqueja el telèfon, se surt de Safari o iOS suspèn la PWA.
- El nivell d'àudio és un indicador relatiu calculat sobre les dades de freqüència, no dB SPL calibrats.
- L'acceleració incloent gravetat no és el mateix que acceleració lineal.
- L'històric s'emmagatzema al navegador de l'iPhone. Esborrar dades del lloc pot eliminar sessions.
- No hi ha en aquesta versió LIDAR, NFC, UWB ni baròmetre natiu.

## Provar en local
Cal servir la carpeta amb un servidor local. Per exemple, amb Node instal·lat:

```bash
npx serve .
```

Obre l'adreça HTTPS o `http://localhost` al navegador. No obris `index.html` directament com a fitxer (`file://`), perquè els mòduls i permisos poden fallar.

## Publicar a Netlify
1. Puja aquesta carpeta a un repositori GitHub.
2. A Netlify, selecciona **Add new site → Import an existing project**.
3. Connecta GitHub i selecciona el repositori.
4. Build command: deixa'l buit.
5. Publish directory: `.` (arrel del repositori).
6. Desplega. Netlify servirà el lloc amb HTTPS.

També pots arrossegar la carpeta descomprimida a Netlify Drop per fer una prova ràpida, però GitHub + Netlify és millor per mantenir versions.

## Instal·lar a l'iPhone
1. Desplega el projecte a Netlify i copia l'URL HTTPS.
2. Obre l'URL amb Safari a l'iPhone.
3. Prem el botó Compartir.
4. Selecciona **Afegir a la pantalla d'inici**.
5. Activa **Obrir com a app web** si apareix l'opció i prem Afegir.
6. Obre Sensor Lab des de la nova icona.
7. Activa cada sensor manualment i concedeix els permisos quan iOS els demani.

Recomanació: prova primer Moviment i Orientació amb el telèfon desbloquejat. Després prova GPS i finalment Àudio.

## Proves
Des de la carpeta `tests`:

```bash
cd tests
npm test
```

Les proves incloses són proves unitàries bàsiques de normalització de dades. No substitueixen les proves físiques a Safari en un iPhone real.

## Privacitat
No s'envien dades a cap servidor. Les sessions queden a IndexedDB al dispositiu. El micròfon només s'activa quan prems el botó corresponent; la captura d'àudio no es desa, només s'enregistren valors relatius i mostres de l'espectre resumides.
