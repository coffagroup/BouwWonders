# BouwWonders – Next.js

## Lokaal
Gebruik Node.js 22 LTS (minimaal 20.9 voor Next.js 16) en voer uit:

```sh
npm install
npm run dev
```

Open http://localhost:3000. De stucwerkcalculator staat op /stukadoor/.

## Productie
`npm run build` genereert de statische website in `out/`. Publiceer de inhoud van `out/` op de bestaande hosting. Test eerst lokaal met `python -m http.server 8000 --directory out`. Er is geen Node-server nodig op productie. Zorg dat de hosting directory-indexen ondersteunt. Controleer contactgegevens, WhatsApp en de calculator voor publicatie.

## Onderhoud
- `app/page.tsx`: homepage; `app/globals.css`: alle styling en breakpoints.
- `components/Chrome.tsx`: navigatie, footer, WhatsApp en animaties.
- `components/Interactive.tsx`: galerij en contactformulier.
- `components/Calculator.tsx`: calculator met de oorspronkelijke prijsstaffels en rekenwaarden.
- `lib/content.ts`: diensten en projectgalerij.
- `public/images`: eigen foto's, originele bus en logo.

De oude HTML-site en CMS blijven in de bovenliggende map staan. Het oude CMS is niet gekoppeld aan deze Next.js-versie; de content wordt in de broncode beheerd. De offerteformulieren gebruiken nog mailto en versturen niet automatisch. Bevestig of het WhatsApp-nummer actief is en of de tarieven inclusief btw zijn. De npm-registry was niet bereikbaar in de ontwikkelomgeving; voer `npm install`, `npm run typecheck` en `npm run build` lokaal uit. Bewaar package-lock.json na installatie.
