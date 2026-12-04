---
title: "TobiPhone"
description: "Ein Android-Handy in der Finder-Seitenleiste des Mac: durchsuchen, Fotos mit der Leertaste ansehen, Dateien hinein- und herausziehen, per USB-Kabel oder WLAN."
date: "2026-12-04"
---

**TobiPhone** bringt ein Android-Handy in die Finder-Seitenleiste des Mac, gleich neben iCloud Drive. Den Rest erledigt der Finder. Sie durchsuchen die Ordner des Handys mit Vorschaubildern, öffnen mit der Leertaste die Übersicht, ziehen Dateien auf den Schreibtisch und zurück, benennen um, verschieben, legen Ordner an und nutzen den Papierkorb samt „Zurücklegen“. Ein Foto, das Sie mit dem Handy aufnehmen, erscheint von selbst im offenen Finder-Fenster.

Einen eigenen Dateimanager gibt es nicht zu lernen, weil macOS schon einen guten hat. TobiPhone ist eine File-Provider-Erweiterung, also derselbe Mechanismus, den Cloud-Speicher nutzen, mit einem kleinen Hilfsprogramm, das mit dem Handy spricht.

## Drei Wege zum Handy

- **USB-Kabel**, ohne etwas auf dem Handy zu installieren: In der USB-Benachrichtigung „Dateiübertragung“ wählen.
- **WLAN**, mit der TobiPhone-App auf dem Handy, einmal mit einem sechsstelligen Code gekoppelt. Danach erscheint das Handy, sobald es im selben Netz ist.
- **adb**, für Entwickler mit USB-Debugging oder kabellosem Debugging.

Ein Handy behält einen Eintrag unter seinem eigenen Namen, egal wie es verbunden ist. Wird das Kabel gezogen, übernimmt das WLAN. Der Eintrag kann auch direkt in einem Ordner wie Download öffnen, sodass ein `cp` im Terminal dort landet.

## Gemessen mit einem Galaxy S25 Ultra

Über USB listet ein Kameraordner mit 1.756 Fotos in unter einer Sekunde, und ein 1,43-GB-Video kopiert mit 38 MB/s auf den Mac, mit derselben SHA-256-Prüfsumme wie auf dem Handy. Über WLAN läuft derselbe Download mit 26 MB/s. Dateien ab 4 GiB gehen in Teilen aufs Handy, weil macOS so viel nicht in einem USB-Befehl übergeben kann.

## Stand

TobiPhone läuft auf meinem eigenen Mac. Die Mac-App ist noch nicht für andere Macs signiert, und die Android-App ist auf dem Weg in den Test bei Google Play. Die Datenschutzerklärung der Android-App steht [hier](/de/projects/tobiphone/privacy).
