<!-- claude -->
# LernSax Wiki Export

Lädt das komplette **Wiki einer LernSax-Gruppe oder -Klasse** als **eine einzige HTML-Datei** herunter, mit Inhaltsverzeichnis, eingebetteten Bildern und funktionierenden Links zwischen den Seiten.

Es gibt zwei Varianten:

- **Konsolen-Script**: ohne Installation, einfach in die Browser-Konsole einfügen
- **Browser-Erweiterung** für Firefox und Safari: fügt im Wiki einen Button **„⬇ Wiki herunterladen“** hinzu

> Inoffizielles Projekt. Es hat nichts mit LernSax oder dem Landesamt für Schule und Bildung Sachsen zu tun.

---

## Funktionen

- Folgt ausgehend von der geöffneten Seite automatisch allen verlinkten Wiki-Seiten
- Speichert alles in **einer** HTML-Datei, die du offline lesen und drucken kannst
- Bilder werden direkt in die Datei eingebettet
- Links zwischen den Wiki-Seiten führen innerhalb der Datei an die richtige Stelle
- Umlaute werden korrekt übernommen (LernSax nutzt ISO-8859-1)
- Arbeitet mit deinem bestehenden Login, du gibst nirgends ein Passwort ein
- Kurze Pause zwischen den Anfragen, damit der Server nicht überlastet wird

## Dateien

| Datei / Ordner | Inhalt |
|---|---|
| `lernsax_wiki_download_claude.js` | Konsolen-Script |
| `lernsax_wiki_export_claude.user.js` | Userscript für Safari (App „Userscripts“), Tampermonkey und Violentmonkey |
| `lernsax_wiki_extension_claude/` | Quellcode der Erweiterung (`manifest.json`, `content.js`) |
| `lernsax_wiki_export_firefox_claude.zip` | Fertiges Paket der Erweiterung für Firefox |

---

## Variante 1: Konsolen-Script

1. Bei [LernSax](https://www.lernsax.de) einloggen und das **Wiki** der Gruppe öffnen, am besten die Seite „Index“.
2. Die Entwickler-Konsole öffnen:
   - **Firefox:** `Cmd + Option + K` (Windows/Linux: `Strg + Umschalt + K`)
   - **Safari:** zuerst unter *Einstellungen → Erweitert* „Funktionen für Webentwickler anzeigen“ einschalten, dann `Cmd + Option + C`
   - **Chrome/Edge:** `F12` → Tab *Konsole*
3. Den Inhalt von `lernsax_wiki_download_claude.js` einfügen und **Enter** drücken. Wenn Firefox das Einfügen blockiert, zuerst `allow pasting` eintippen.
4. Rechts oben siehst du den Fortschritt. Am Ende landet die HTML-Datei im Download-Ordner.

## Variante 2: Browser-Erweiterung

### Firefox

**Zum Ausprobieren (gilt bis zum Neustart von Firefox):**
1. `about:debugging#/runtime/this-firefox` öffnen
2. **„Temporäres Add-on laden…“** anklicken und die `manifest.json` im Ordner `lernsax_wiki_extension_claude/` auswählen

**Dauerhaft installieren:**
Firefox installiert dauerhaft nur signierte Erweiterungen. Lade `lernsax_wiki_export_firefox_claude.zip` auf [addons.mozilla.org](https://addons.mozilla.org/developers/) als **„nicht gelistet“** hoch. Mozilla signiert sie dann kostenlos, und du kannst die signierte `.xpi`-Datei normal installieren.

### Safari ohne Xcode (empfohlen): Userscript

1. Die kostenlose App [**Userscripts**](https://apps.apple.com/app/userscripts/id1463298887) aus dem App Store installieren
2. In Safari unter *Einstellungen → Erweiterungen* **Userscripts** einschalten und für `lernsax.de` erlauben
3. `lernsax_wiki_export_claude.user.js` in Safari öffnen (auf GitHub: **Raw**), dann in der Userscripts-Leiste auf **Installieren** klicken. Alternativ legst du die Datei in den Script-Ordner der App.

Das Userscript funktioniert genauso mit **Tampermonkey** oder **Violentmonkey** in Firefox und Chrome.

### Safari mit Xcode: echte Erweiterung

Dafür brauchst du **Xcode** aus dem App Store.

```bash
xcrun safari-web-extension-converter lernsax_wiki_extension_claude --macos-only --app-name "LernSax Wiki Export"
```

1. Xcode öffnet das erzeugte Projekt. Auf **▶ Run** klicken.
2. In Safari unter *Einstellungen → Erweitert* „Funktionen für Webentwickler anzeigen“ einschalten
3. Im Menü *Entwickler* die Option **„Nicht signierte Erweiterungen erlauben“** aktivieren. Safari setzt diese Option nach jedem Neustart zurück.
4. Unter *Einstellungen → Erweiterungen* **LernSax Wiki Export** einschalten und für `lernsax.de` erlauben

### Benutzung

Öffne eine beliebige Wiki-Seite in LernSax. Unten rechts erscheint der Button **„⬇ Wiki herunterladen“**. Ein Klick genügt.

---

## Grenzen

- **Dateianhänge** wie PDFs werden **nicht** heruntergeladen. Sie bleiben als Links in der Datei und funktionieren nur, solange du bei LernSax eingeloggt bist.
- Exportiert werden nur Seiten, die von der Startseite aus über Links erreichbar sind. Am vollständigsten wird der Export, wenn du auf der Seite **„Index“** startest.
- Höchstens 500 Seiten pro Durchlauf. Die Grenze lässt sich über `MAX_PAGES` im Code ändern.
- Wenn LernSax den Aufbau seiner Seiten ändert, kann der Export nicht mehr funktionieren.

## Datenschutz

Alles läuft lokal in deinem Browser. Das Script schickt keine Daten an fremde Server, es ruft nur Seiten von `lernsax.de` mit deiner bestehenden Sitzung ab.

## Hinweis zur Nutzung

Lade nur Inhalte herunter, auf die du ohnehin Zugriff hast, und halte dich an die Regeln deiner Schule und an die Nutzungsbedingungen von LernSax. Die Inhalte im Wiki stammen von deinen Mitschülerinnen, Mitschülern und Lehrkräften. Gib sie nicht ohne Erlaubnis weiter.

## Lizenz

MIT
