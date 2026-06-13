# SMDB Shopify Theme

Ein vollständig anpassbares Shopify Theme für Streetwear mit modernem Design.

## Installation

### 1. Voraussetzungen

```bash
npm install -g @shopify/cli
```

### 2. Theme in deinen Store pushen

```bash
cd smdb-shopify-theme
shopify theme push --store=smdbclo.com
```

Wenn du dazu aufgefordert wirst, melde dich mit deinem Shopify Account an.

## Struktur

```
smdb-shopify-theme/
├── config/               # Theme-Konfiguration
│   └── settings_schema.json
├── layout/              # Haupt-Layout-Dateien
│   └── theme.liquid
├── sections/            # Editierbare Sections (im Theme Editor)
│   ├── header.liquid
│   ├── footer.liquid
│   ├── hero.liquid
│   └── products.liquid
├── assets/              # CSS und JavaScript
│   ├── theme.css
│   └── theme.js
├── templates/           # Seitentemplates
│   └── index.liquid
└── README.md
```

## Features

✅ Vollständig responsiv (Mobile-optimiert)
✅ Shopify Cart API integriert
✅ Section Editor Support (einfache Anpassungen)
✅ Echte Produktintegration
✅ Größen-Auswahl Modal
✅ Newsletter-Ready
✅ Modernes Streetwear Design

## Erste Schritte nach Installation

### 1. Produkte hinzufügen

1. Gehe zu Shopify Admin → Produkte
2. Klick "Produkt hinzufügen"
3. Fülle die Details aus:
   - **Titel:** z.B. "SMDB Essential Tee"
   - **Beschreibung**
   - **Preis**
   - **Varianten:** Größen (S, M, L, XL, etc.) hinzufügen
   - **Bilder:** Produktfotos hochladen
   - **Tags:** "bestseller", "neu", oder "limited" hinzufügen (optional)

### 2. Kategorien/Collections erstellen

1. Gehe zu Shopify Admin → Produkte → Kategorien
2. Erstelle folgende Kategorien:
   - T-Shirts
   - Hoodies
   - Accessories
3. Ordne deine Produkte den Kategorien zu

### 3. Theme anpassen

1. Gehe zu Shopify Admin → Online Store → Themes
2. Klick auf dein SMDB Theme → "Theme anpassen"
3. Bearbeite die Sections:
   - **Hero Section:** Titel, Untertitel, Call-to-Action
   - **Marquee:** Deine USP-Texte (kostenloser Versand, etc.)

## Newsletter Integration

Um Newsletter zu aktivieren:

1. Wähle einen Newsletter-Provider (Klaviyo, MailChimp, etc.)
2. Aktualisiere das Newsletter-Form-HTML in `sections/footer.liquid`
3. Verbinde deinen API-Key

## Support

Fragen? Kontakt: eserkiel@github.com
