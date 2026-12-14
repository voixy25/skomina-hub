# Pisanje bloga

V korenski mapi projekta z Node.js 20 ali novejšim enkrat poženi `npm ci`. Obiskovalci dobijo običajne strani HTML brez dodatnih skript.

1. V mapi `_blog` ustvari datoteko, na primer `2026-12-15-prvi-zapis.md`. Uporabi datum in kratko ime z malimi črkami brez šumnikov, številkami in vezaji. Ime določa trajno povezavo `/blog/prvi-zapis/`.
2. Naslov in uvod napiši vsak v svoji vrstici kot navadno besedilo. Med njima in pred jedrom pusti prazno vrstico. V jedru lahko uporabljaš Markdown, slike in bloke kode.

   ```md
   # Naslov zapisa

   Kratek uvod za domačo stran in kazalo.

   ## Prvi razdelek

   Besedilo z [zunanjim virom](https://skomina.si/).
   ```

3. V korenu poženi `npm run build`. Za lokalni ogled poženi `python3 -m http.server 8118 --bind 127.0.0.1` in odpri [predogled](http://127.0.0.1:8118/).
4. Skupaj z virom v Git shrani tudi spremenjene datoteke `index.html`, `blog/` in `sitemap.xml`. GitHub Pages ob objavi veje `main` streže že pripravljene strani.

Domača stran kaže zadnje tri objave. Kazalo na `/blog/` vsebuje vse. Datum v imenu določa vrstni red. Tudi zapisi s prihodnjim datumom se prikažejo takoj.

Za lokalni osnutek uporabi ime brez datuma, npr. `osnutek.md`. Gradnja ga preskoči. Zasebnih osnutkov ne dodajaj v Git. Objavljaj le lastne oziroma preverjene vire, saj Markdown omogoča tudi neposreden HTML.

Če odstraniš ali preimenuješ vir, znova poženi `npm run build`. Skripta odstrani pripadajoče ustvarjene strani. Datoteke v `blog/` se ob gradnji prepišejo, zato urejaj samo vire v `_blog/`.
