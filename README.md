# BSH-DATEN

Die Daten in diesem Ordner wurden von den folgenden Endpunkten, die das BSH öffentlich zur Verfügung stellt und u.a. unter https://gdi.bsh.de/public/public_services.html und https://www.geoportal.de auflistet, abgerufen:

- https://gdi.bsh.de/mapservice/Aids-to-Navigation-for-Nautical-Products-WMS
- https://gdi.bsh.de/mapservice/Hydrographic-Data-for-Nautical-Products-WMS
- https://gdi.bsh.de/mapservice/Underwater-Obstructions-for-Nautical-Products-WMS
- https://gdi.bsh.de/mapservice/Land-and-Marine-Areas-for-Nautical-Products-WMS
- https://gdi.bsh.de/mapservice/Topography-for-Nautical-Products-WMS
- https://gdi.bsh.de/mapservice/Maritime-Boundaries-for-Nautical-Products-WMS
- https://gdi.bsh.de/mapservice_gs/Seezeichen/wms

Die Daten wurden in Layer aufgeteilt, ein Layer pro Datei.

Datum des initialen Downloads:

- 2026-04-27 alle Layer
- 2026-03-02 zusätzlich `SOUNDG.json` (zuletzt verfügbare Tiefenpunkte)

Die Lizenzangabe zum Zeitpunkt des Downloads war und ist die [GeoNutzV](http://www.gesetze-im-internet.de/geonutzv/GeoNutzV.pdf).

D.h. die Nutzung der Daten für u.a. folgenden Zwecke ist zulässig:

- alle Nutzungszwecke, kommerziell wie nicht-kommerziell
- Bearbeitung und Umwandlung der Daten sowie die Kombination mit anderen Daten
- Vervielfältigung, Verbreitung und öffentliche Zugänglichmachung

Eine Einschränkung der Nutungszwecke ist im Rahmen der GeoNutzV nicht vorgesehen, dennoch sei auf folgende Angaben des BSH hingewiesen:

- Hinweis vom BSH zum Zeitpunkt des initialen Downloads: "Nicht zur Navigation geeignet."
- Seit April 2026 geändert zu "Die Verwendung der Daten zu Navigationszwecken ist nicht gestattet."

## Updates

Einzelne Layer wurden selektiv aus den oben genannten Endpunken zu späteren Zeitpunkten aktualisiert.
Die Einzellotungen wurden mangels Verfügbarkeit nicht aktualisiert, es kann also zu Abweichungen zwischen Tiefenpunkten und Konturlinien kommen, die Konturlinien sind aktueller.

|   Datum    | Layer  | Beschreibung              |
| :--------: | :----: | :------------------------ |
| 2026-12-31 | DEPARE | Konturflächen             |
| 2026-12-31 | DEPCNT | Tiefenlinien              |
| 2026-12-31 | BCNCAR | Kardinalzeichen           |
| 2026-12-31 | BCNLAT | Laterale Seezeichen       |
| 2026-12-31 | BOYCAR | Kardinaltonnen            |
| 2026-12-31 | BOYLAT | Laterale Tonnen           |
| 2026-12-31 | BOYSPP | Sonderzeichen-Tonnen      |
| 2026-12-31 | FOGSIG | Nebelsignale              |
| 2026-12-31 | LNDMRK | Landmarken                |
| 2026-12-31 | PILPNT | Pfähle                    |
| 2026-12-31 | TOPMAR | Toppzeichen               |
| 2026-12-31 | BCNISD | Isolierte Gefahrenzeichen |
| 2026-12-31 | BCNSPP | Sonderzeichen             |
| 2026-12-31 | BOYISD | Isolierte Gefahren-Tonnen |
| 2026-12-31 | BOYSAW | Wracktonnen               |
| 2026-12-31 | DAYMAR | Tagesmarkierungen         |
| 2026-12-31 | LIGHTS | Feuer                     |
| 2026-12-31 | MORFAC | Festmacheinrichtungen     |
| 2026-12-31 | SISTAW | Signalanlagen             |
| 2026-12-31 | SBDARE | Bodenbeschaffenheit       |
| 2026-12-31 | RESARE | Sperrgebiete              |
| 2026-12-31 | RCTLPT | Verkehrszonen             |
| 2026-12-31 | STSLNE | Basisline                 |
| 2026-12-31 | TESARE | Territorialgebiete        |
| 2026-12-31 | ADMARE | Administrationsgebiete    |
| 2026-12-31 | FSHGRD | Fischgründe               |

## NfS-Korrekturen

`nfs.json` enthält Positionen und Anweisungen für Korrekturen, die soweit möglich manuell aus den [NfS](https://www.bsh.de/DE/THEMEN/Schifffahrt/Nautische_Informationen/Nachrichten_fuer_Seefahrer/Nachrichten_fuer_Seefahrer_abonnement_node.html) extrahiert wurden. Diese Korrekturen wurden manuell soweit möglich und relevant in die Daten eingearbeitet.

|    NfS     | extrahiert | eingearbeitet |
| :--------: | :--------: | :-----------: |
|  13/2026   |     ✓      |       ✓       |
|  14/2026   |     ✓      |       ✓       |
|  15/2026   |     ✓      |       ✓       |
|  17/2026   |     ✓      |       ✓       |
|  18/2026   |     ✓      |       ✓       |
|  19/2026   |     ✓      |       ✓       |
|  20/2026   |     ✓      |       ✓       |
|  21/2026   |     ✓      |       ✓       |
|  22/2026   |     ✓      |       ✓       |
|  23/2026   |     ✓      |       ✓       |
|  24/2026   |     ✓      |       ✓       |
|  25/2026   |     ✓      |       ✓       |
|  26/2026   |     ✓      |       ✓       |
|  27/2026   |     ✓      |       ✓       |
|  28/2026   |     ✓      |       ✓       |
|  29/2026   |     ✓      |       ✓       |
|  30/2026   |     ✓      |       ✓       |
|  32/2026   |     ✓      |       ✓       |
|  33/2026   |     ✓      |       ✓       |
|  34/2026   |     ✓      |       ✓       |
|  35/2026   |     ✓      |       ✓       |
|  36/2026   |     ✓      |       ✓       |
|  37/2026   |     ✓      |       ✓       |
|  38/2026   |     ✓      |       -       |
|  39/2026   |     ✓      |       ✓       |
|  40/2026   |     ✓      |       ✓       |
|  41/2026   |     ✓      |       ✓       |
|  42/2026   |     ✓      |       ✓       |
|  43/2026   |     ✓      |       -       |
|  44/2026   |     ✓      |       ✓       |
|  45/2026   |     ✓      |       ✓       |
|  46/2026   |     ✓      |       ✓       |
|  47/2026   |     ✓      |       ✓       |
|  48/2026   |     ✓      |       ✓       |
|  49/2026   |     ✓      |       ✓       |
|  50/2026   |     ✓      |       ✓       |
|  51/2026   |     ✓      |       ✓       |
| 52,53/2026 |     ✓      |       ✓       |
