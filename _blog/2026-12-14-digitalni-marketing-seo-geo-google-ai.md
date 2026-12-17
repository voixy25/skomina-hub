---
seoTitle: "SEO, GEO in Google AI optimizacija · Domen Skomina"
updated: 2026-12-17
section: "SEO in GEO"
keywords: [SEO, GEO, Google AI Overviews, Gemini, ChatGPT, Claude, Schema.org, llms.txt, digitalni marketing]
faq:
  - q: "Ali GEO zamenja SEO?"
    a: "Ne, GEO se opira na klasični SEO. Google AI Overviews, Gemini, ChatGPT in Claude črpajo vire iz indeksiranih strani, ki se hitro naložijo in so tehnično urejene. Če Google strani ne more prebrati, jo tudi umetna inteligenca redko navede kot vir."
  - q: "Ali Google AI Overviews zahteva posebno oznako ali datoteko llms.txt?"
    a: "Ne, za prikaz v Google AI Overviews ne potrebuješ posebne oznake ali datoteke. Zadostujeta urejen tehnični SEO in jasna vsebina na strani. Datoteka llms.txt ter pregledne tabele pa pomagajo orodjem, kot so ChatGPT, Gemini in Claude, da hitreje povzamejo bistvo strani."
  - q: "Kako preverim, ali so strukturirani podatki Schema.org pravilno zapisani?"
    a: "Povezavo strani prilepi v Googlov Rich Results Test, celotno shemo JSON-LD pa preveri še z validatorjem Schema.org. Podatki v kodi se morajo ujemati z besedilom, ki ga na strani vidi obiskovalec."
  - q: "Koliko časa traja, da se pokažejo spremembe po prenovi?"
    a: "Tehnične popravke, kot so naslovi strani, kanonične povezave in sitemap.xml, Google Search Console običajno zazna v nekaj dneh do nekaj tednih. Premik uvrstitev in pogostejše navajanje v odgovorih umetne inteligence pa se pokažeta šele v nekaj tednih ali mesecih."
---

# Digitalni marketing, SEO, GEO in Google AI optimizacija

Kako sem od maturitetne spletne trgovine prišel do SEO in GEO optimizacije ter zakaj jasni podatki na strani štejejo pri Googlu in AI.

S SEO sem se prvič srečal v srednji šoli, ko sem za maturitetni zaključni projekt izdeloval spletno trgovino z gumenotehničnimi izdelki. Z GEO (optimizacijo za iskalnike z umetno inteligenco) pa sem se začel ukvarjati pred kratkim, ko sem v Google Search Console spremljal svoje strani in raziskoval, kako priti do boljših mest med zadetki.

Lep trenutek je bil, ko sem v Google vpisal „izdelava spletnih strani nova gorica“ in videl, da me je Google Search AI dejansko omenil v svojem odgovoru. Takrat mi je postalo jasno, da danes na strani gledamo oboje: klasično uvrstitev med povezavami (SEO) in to, ali znajo Google AI, Gemini, ChatGPT ali Claude s tvoje strani zanesljivo prebrati, kdo si in kaj delaš (GEO).

## Kako se dopolnjujejo SEO, Google AI in GEO

Ko nekdo danes išče storitev ali izdelek, še vedno pogosto odpre Google in klikne na eno od prvih povezav. Vedno več ljudi pa še pred klikom prebere povzetek Google AI nad zadetki ali vprašanje zastavi neposredno v ChatGPT-ju, Geminiju ali Claudu. Če imaš na strani jasno napisane podatke, pomagaš obema: obiskovalcu, da se hitro znajde, in iskalnikom, da te pravilno razumejo.

Vsi trije berejo isto spletno stran, le pri izbiri virov gledajo na različne stvari:

| Merilo | Klasični SEO | Google AI Overviews in Gemini | GEO (ChatGPT, Claude) |
| --- | --- | --- | --- |
| Od kod jemlje vire | Iz indeksiranih strani glede na vsebino, hitrost in povezave. | Iz Googlovega indeksa, kjer vprašanje razdeli na več podvprašanj (*query fan-out*). | Prek iskalnih pajkov (`OAI-SearchBot`, `Claude-SearchBot`) in javnih omemb po spletu. |
| Kaj pomaga | Jasen `title`, meta opis, naslovi `h1`–`h3`, hitrost na telefonu in čisti URL-ji. | Pokritost teme, jasno avtorstvo, datumi posodobitev in preverljiva dejstva. | Kratki neposredni odgovori, pregledne tabele, pogosta vprašanja in `/llms.txt`. |
| Kaj zavira vidnost | Počasen JS, podvojene strani brez `canonical` in prenatrpani naslovi. | Ločene strani „samo za AI“ in splošno besedilo brez pravih podatkov. | Podatki, skriti v klikih ali JS modalih, in blokirani iskalni pajki. |
| Kako meriš učinek | Google Search Console (prikazi, kliki, pozicija, indeksacija). | Google Search Console in ročni pregled poizvedb z AI povzetki. | Večkratno preverjanje vprašanj v orodjih umetne inteligence in spremljanje obiskov s povezav. |

## Kaj na strani res deluje

Največ narediš že s tem, da na strani jasno in brez ovinkarjenja napišeš, kdo si, o čem govori stran, kaj ponujaš in kje deluješ. Ko človek ali umetna inteligenca odpre stran, mora takoj najti konkretne podatke, brez splošnih fraz (kot je „ponujamo vrhunske rešitve“), iz katerih nihče ne razbere, kaj dejansko delaš. Pri lokalnih storitvah pomaga tudi, da so ime, naslov, kontakt in opis enaki na spletni strani in na drugih profilih po spletu. Če kdaj uporabljaš tudi plačane oglase na Googlu, Instagramu ali Facebooku, jasna pristajalna stran prinese več povpraševanj, ko oglase ugasneš, pa urejen SEO in GEO še naprej prinašata organski obisk.

V kodi to pomeni nekaj preprostih pravil, ki jih preverim pri vsakem projektu:

- Celotno besedilo in bistveni podatki morajo biti že v začetnem HTML, še preden se zažene JavaScript.
- Naslov `<title>` naj bo dolg približno 50–60 znakov, meta opis jedrnat, stran naj ima en `<h1>` in logične podnaslove `<h2>` ter `<h3>`.
- Kanonična povezava `canonical`, `sitemap.xml` z resničnimi datumi `<lastmod>` in `robots.txt` se morajo ujemati. V `robots.txt` je pametno ločiti iskalne pajke (`OAI-SearchBot`, `Claude-SearchBot`) od pajkov za učenje modelov (`GPTBot`, `ClaudeBot`, `Google-Extended`), da po pomoti ne zapreš spletnega iskanja.
- Strukturirani podatki `JSON-LD` (`WebSite`, `Person` ali `Organization`, `BlogPosting`, `BreadcrumbList`, `FAQPage`) morajo vedno povzemati enake podatke, kot jih vidi obiskovalec na strani.
- Kratki neposredni odgovori na začetku razdelkov, tabele in datoteka `/llms.txt` olajšajo branje orodjem, kot so ChatGPT, Gemini in Claude.

Dober preizkus teh pravil je bila moja prenova konceptne strani družinske kleti [Vina Skomina](https://vina.skomina.si/). Prej se je jezik menjaval šele z JavaScriptom v brskalniku. Po prenovi Python skripta vnaprej zgradi tri ločene HTML strani (SL, EN, IT) z oznakami `hreflang` ter doda datoteko [llms.txt](https://vina.skomina.si/llms.txt). V kodo strani sem dodal še strukturirane podatke Schema.org. To je kratek zapis v ozadju strani, ki iskalnikom in umetni inteligenci v strojno berljivi obliki pove, da gre za vinsko klet (tip `Winery`) z naslovom, koordinatami in opisom ponudbe. Pogosta vprašanja (`FAQPage`) pa skripta pri gradnji prebere neposredno iz vidnega besedila na strani, tako da se odgovor v kodi nikoli ne razlikuje od tistega, ki ga bere obiskovalec. Pisave se nalagajo z iste domene, zemljevid Leaflet pa šele ob kliku. Celoten potek sem opisal v zapisu o [prenovi spletne strani Vina Skomina](/blog/prenova-spletne-strani-vina-skomina/).

Če novo stran šele pripravljaš, si poglej še zapis o [izdelavi spletnih strani v Novi Gorici](/blog/izdelava-spletnih-strani-nova-gorica/).

## Pogosta vprašanja

### Ali GEO zamenja SEO?

Ne, GEO se opira na klasični SEO. Google AI Overviews, Gemini, ChatGPT in Claude črpajo vire iz indeksiranih strani, ki se hitro naložijo in so tehnično urejene. Če Google strani ne more prebrati, jo tudi umetna inteligenca redko navede kot vir.

### Ali Google AI Overviews zahteva posebno oznako ali datoteko llms.txt?

Ne, za prikaz v Google AI Overviews ne potrebuješ posebne oznake ali datoteke. Zadostujeta urejen tehnični SEO in jasna vsebina na strani. Datoteka `llms.txt` ter pregledne tabele pa pomagajo orodjem, kot so ChatGPT, Gemini in Claude, da hitreje povzamejo bistvo strani.

### Kako preverim, ali so strukturirani podatki Schema.org pravilno zapisani?

Povezavo strani prilepi v Googlov Rich Results Test, celotno shemo JSON-LD pa preveri še z validatorjem Schema.org. Podatki v kodi se morajo ujemati z besedilom, ki ga na strani vidi obiskovalec.

### Koliko časa traja, da se pokažejo spremembe po prenovi?

Tehnične popravke, kot so naslovi strani, kanonične povezave in `sitemap.xml`, Google Search Console običajno zazna v nekaj dneh do nekaj tednih. Premik uvrstitev in pogostejše navajanje v odgovorih umetne inteligence pa se pokažeta šele v nekaj tednih ali mesecih.

Izbrane projekte si lahko ogledaš na [portfoliu](https://portfolio.skomina.si/), za vprašanje ali sodelovanje prek študentske napotnice pa mi piši na [domen@skomina.si](mailto:domen@skomina.si).
