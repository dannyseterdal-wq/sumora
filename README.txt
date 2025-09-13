# Sumora (Next.js static export)

Dette prosjektet er satt opp for å eksportere en statisk side som du kan laste opp via FTP.

## Steg
1) Pakk ut zip-filen.
2) Åpne Terminal / Kommandolinje i mappen og kjør:
   npm i
   npm run build
3) Etterpå finner du en mappe `out/`. Last opp INNHOLDET i `out/` til webroten (public_html/www) på sumora.no via FTP.
4) Bytt ut bildene i `public/img/` og `public/logo.png` med dine egne når du vil.

PS: Du trenger ikke kjøre noen server – dette er rene HTML/CSS/JS-filer etter eksporten.
