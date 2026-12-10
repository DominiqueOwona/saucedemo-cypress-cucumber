# Saucedemo: E2E-Tests mit Cypress und Cucumber

![E2E-Tests](https://github.com/DominiqueOwona/saucedemo-cypress-cucumber/actions/workflows/e2e.yml/badge.svg)

Automatisierte End-to-End-Tests für die Demo-Webshop-Anwendung [saucedemo.com](https://www.saucedemo.com),
geschrieben in Gherkin (Cucumber) und ausgeführt mit Cypress.

Ausgangspunkt war eine Home-Task-Vorlage von Lubova Tretjakova (lutr01/home-task-fe).
Meine erste Lösung von Februar 2024 hatte einen fehlschlagenden Testfall. Im Dezember 2026 habe ich
das Projekt überarbeitet: Fehler behoben, Testfälle erweitert und die Prüfungen fachlich geschärft.

## Testfälle

| Feature | Szenario | Was geprüft wird |
|---|---|---|
| Authentication | Standard-Login und Logout | Produktseite nach Login, Startseite nach Logout |
| Authentication | Login abgelehnt (4 Fälle) | gesperrter Benutzer, falsches Passwort, leerer Benutzername, leeres Passwort: jeweils die richtige Fehlermeldung |
| Shopping cart | Zwei Produkte im Warenkorb | Zähler am Warenkorb-Symbol, Name und Preis jedes Produkts im Warenkorb |
| Shopping cart | Produkt entfernen | Warenkorb ist danach leer, Zähler verschwindet |
| Product sorting | Sortierung (4 Fälle) | Name A bis Z, Name Z bis A, Preis aufsteigend, Preis absteigend: geprüft wird die **tatsächliche Reihenfolge** der Liste |

11 Testfälle, Laufzeit rund 20 Sekunden.

## Ausführen

Voraussetzung: Node.js 18 oder neuer.

```bash
npm ci
npm test            # alle Tests headless
npm run test:open   # Cypress-Oberfläche
```

Bei jedem Push laufen die Tests automatisch in GitHub Actions (`.github/workflows/e2e.yml`).

## Aufbau

```
cypress/
  integration/
    Authentication/Login.feature     Szenarien in Gherkin
    Shop/Cart.feature
    Shop/Sorting.feature
    common/                          Step Definitions, eine Datei pro Fachbereich
  fixtures/
    pages/pages.json                 alle Selektoren an einer Stelle
    elements/                        generische Aktionen (Button, Feld, Auswahlliste)
    authorization/, shop/            fachliche Aktionen (Login, Warenkorb, Sortierung)
```

## Entscheidungen

- **Jeder Schritt ist genau einmal definiert.** Doppelte Step Definitions wurden entfernt.
- **Die Sortierung wird an den angezeigten Daten geprüft**, nicht nur an der ausgewählten Option.
  Eine Gegenprobe (aufsteigende Liste als absteigend prüfen) schlägt wie erwartet fehl.
- **Produkte werden über ihren sichtbaren Namen gefunden**, nicht über interne IDs.
- **Keine festen Wartezeiten** (`cy.wait`): Cypress wartet auf Zustände (sichtbar, aktiv, Text).
- **Szenario-Vorlagen** (`Scenario Outline`) für gleichartige Fälle, damit neue Fälle nur eine Tabellenzeile brauchen.
- **Ein Wiederholungsversuch** im Headless-Lauf (`retries.runMode: 1`), weil die Tests gegen eine öffentliche Website laufen.

## Bekannte Grenzen

- Das Plugin `cypress-cucumber-preprocessor` (v4) wird nicht mehr weiterentwickelt. Der Nachfolger ist
  `@badeball/cypress-cucumber-preprocessor`; die Umstellung ist der nächste Schritt.
- Die Tests laufen gegen die öffentliche Demo-Seite. Ändert sich deren Oberfläche, müssen Selektoren
  in `pages.json` angepasst werden.
