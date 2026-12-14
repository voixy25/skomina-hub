# skomina.si

Osebna stran Domna Skomine s povezavami do portfolia, GitHuba in e-pošte ter z blogom v slovenščini.

## Lokalni ogled

V korenski mapi projekta zaženi `python3 -m http.server 8118 --bind 127.0.0.1` in odpri [lokalno stran](http://127.0.0.1:8118/). Vse strani so že ustvarjene, zato za ogled ne potrebuješ Node.js.

## Pisanje bloga

Enkrat zaženi `npm ci`. V mapi `_blog/` ustvari datoteko z imenom v obliki `LLLL-MM-DD-naslov.md`. Prvi naslov z oznako `#` določa naslov objave. Prvi odstavek je njen povzetek.

Po spremembah zaženi `npm run build` in preveri domačo stran ter [kazalo bloga](http://127.0.0.1:8118/blog/). V Git skupaj z izvorno datoteko dodaj tudi spremembe v `blog/`, `index.html` in `sitemap.xml`. Več o obliki in postopku v [navodilih za pisanje](_blog/README.md).

## Vzdrževanje

- `index.html` vsebuje slovensko vsebino, metapodatke in strukturirane podatke. Seznam zadnjih objav med oznakama `posts:start` in `posts:end` vzdržuje generator.
- Ob spremembi besedila na domači strani uskladi tudi slovenski in angleški slovar v `js/hub.js`. Izbira jezika se shrani pod ključem `skomina_lang`. Tipka C v območju kontakta kopira e-poštni naslov.
- `style.css` določa videz vseh strani. Pisave, znak in nadomestna slika prizme so v `media/`. Pri spremembah osveži parameter `?v=` povezanih datotek, tudi v predlogi bloga.
- Interaktivna prizma v `js/prism/` temelji na projektu [vgpu](https://github.com/vercel-labs/vgpu) podjetja Vercel. Ohrani [licenco MIT](js/prism/LICENSE-vgpu). Kadar WebGL ni na voljo, se prikaže `media/prism.webp`.

## Objava

GitHub Pages objavi vsebino veje `main` na domeni iz datoteke `CNAME`. Pred potiskom preveri spremembe in lokalni predogled. GitHub Pages prezre datoteko `_headers`.
