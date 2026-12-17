---
seoTitle: "SEO, GEO in Google AI optimizacija · Domen Skomina"
updated: 2026-12-17
section: "SEO in GEO"
keywords: [SEO, GEO, Google AI Overviews, optimizacija spletnih strani, Schema.org, llms.txt, digitalni marketing]
faq:
  - q: "Ali GEO zamenja klasični SEO?"
    a: "Ne. GEO nadgrajuje klasični SEO, ne nadomešča ga. Google AI Overviews in spletni iskalni pogoni jezikovnih modelov še vedno izhajajo iz indeksiranih, hitrih in tehnično urejenih strani. Če iskalnik strani ne more prebrati ali ji ne zaupa, je tudi AI sistemi redkeje navedejo kot vir."
  - q: "Ali Google AI Overviews zahteva posebno oznako ali datoteko llms.txt?"
    a: "Ne. Google navaja, da za prikaz v AI Overviews ni potrebna posebna datoteka ali ločeno besedilo za umetno inteligenco, saj zadostujeta urejen SEO in zanesljiva vsebina za ljudi. Datoteka llms.txt in pregledne tabele pa pomagajo sistemom, kot so ChatGPT, Perplexity in Claude, hitreje povzeti bistvo strani."
  - q: "Kako preverim, ali so strukturirani podatki Schema.org pravilno zapisani?"
    a: "Naslov strani preveri z Googlovim orodjem Rich Results Test za podprte oblike rezultatov, celotno shemo JSON-LD pa z validatorjem Schema.org. Podatki v kodi se morajo popolnoma ujemati z vidnim besedilom na strani."
  - q: "Koliko časa traja, da se pokažejo spremembe po tehnični in vsebinski prenovi?"
    a: "Tehnične popravke, kot so naslovi strani, kanonične povezave in sitemap.xml, Google Search Console običajno zazna v nekaj dneh do nekaj tednih po ponovnem pregledu strani. Stabilnejši premik uvrstitev in citiranja v AI odgovorih sledi v nekaj tednih do nekaj mesecih."
---

# Digitalni marketing, SEO, GEO in Google AI optimizacija

Kako se povezujejo klasični SEO, Google AI Overviews in GEO optimizacija za jezikovne modele ter kako spletno stran pripraviti tehnično in vsebinsko.

**Klasični SEO** skrbi, da iskalniki stran sploh razumejo, indeksirajo in uvrstijo med organske zadetke. **Google AI Overviews** na podlagi obstoječega Googlovega indeksa povzame najbolj zanesljive strani neposredno nad rezultati. **GEO (Generative Engine Optimization)** pa dopolnjuje oboje tako, da orodja, kot so ChatGPT, Perplexity in Claude, iz jasnih, preverljivih odlomkov lažje črpajo dejstva in stran navedejo kot vir.

Ko nekdo išče izdelek, storitev ali tehnični odgovor, se pot pogosto začne z vprašanjem v iskalniku ali klepetalniku in se šele nato nadaljuje na tvoji strani. Zato tehnična čistoča kode in jasna struktura besedila vplivata tako na uvrstitev na Googlu kot na to, ali te jezikovni model omeni brez izmišljenih podatkov.

## Klasični SEO vs. Google AI Overviews vs. GEO

Čeprav vsi trije pristopi temeljijo na isti kakovostni strani, se razlikujejo po tem, kako izbirajo vire in katera struktura jim najbolj pomaga.

| Merilo | Klasični SEO | Google AI Overviews | GEO (ChatGPT, Perplexity, Claude) |
| --- | --- | --- | --- |
| **Izbira virov** | Tehnična urejenost, ujemanje z namenom iskanja, notranje povezave in zunanje omembe. | Strani iz Googlovega jedrnega indeksa ter razčlenitev na podvprašanja (*query fan-out*). | Spletno iskanje (`OAI-SearchBot`, `PerplexityBot`), ugled vira in zunanje omembe. |
| **Kaj pomaga** | Jasen `title`, meta opis, hierarhija `h1`–`h3`, hitrost na telefonu in čisti URL-ji. | Poglobljena pokritost teme, jasno avtorstvo, datumi posodobitev in preverljiva dejstva. | Kratki neposredni odgovori (40–60 besed), primerjalne tabele, pogosta vprašanja in `/llms.txt`. |
| **Kaj škodi** | Počasen JS, podvojene strani brez `canonical`, natrpani naslovi s ključnimi besedami. | Ločene strani »samo za AI«, umetno drobljenje besedila in splošne fraze brez vsebine. | Ključni podatki skriti v JS, nepreverjene trditve in blokiranje iskalnih botov. |
| **Merjenje učinka** | Google Search Console (prikazi, kliki, povprečna pozicija, indeksacija). | Search Console za jedrni promet ter ročni pregled poizvedb z AI povzetki. | Ročno testiranje resničnih vprašanj v več ponovitvah ter spremljanje napotitev. |

Zahteve v tabeli si ne nasprotujejo: pregledna stran z urejeno kodo pokrije vse tri plasti hkrati.

## Tehnični SEO ostaja temelj

Preden razmišljaš o oglasih ali umetni inteligenci, mora stran delovati hitro in brez odvisnosti od težkega JavaScripta za osnovno vsebino. Ko brskalnik ali pajek odpre HTML, naj takoj dobi celotno besedilo, ne prazne lupine, ki čaka na skripte.

V kodi vsake strani najprej uredi štiri osnove:

- **Naslov in opis:** `<title>` naj ostane znotraj 50–60 znakov brez rezanja v rezultatih, meta `description` pa naj jedrnato povzame vsebino.
- **Hierarhija in semantika:** en `<h1>` na stran, logični podnaslovi `<h2>` in `<h3>` ter elementi `<main>`, `<article>`, `<nav>` in `<time>`.
- **Signali za indeksiranje:** natančen `canonical`, posodobljen `sitemap.xml` z resničnimi datumi `<lastmod>` in čista datoteka `robots.txt`.
- **Razlikovanje botov:** iskalni pajki za spletne odgovore (`OAI-SearchBot`, `PerplexityBot`) imajo drugačno vlogo kot pajki za učenje modelov (`GPTBot`, `ClaudeBot`, `Google-Extended`). Če želiš citiranje v spletnih odgovorih, ne zapri iskalnih botov po pomoti.

## Primer iz prakse: prenova Vina Skomina

Pri prenovi strani družinske kleti [Vina Skomina](https://vina.skomina.si/) v Oševljeku, opisani v zapisu o [prenovi spletne strani Vina Skomina](/blog/prenova-spletne-strani-vina-skomina/), smo reševali prav povezavo med večjezičnostjo, hitrostjo in zanesljivostjo podatkov.

Prejšnja stran je jezik menjala šele z JavaScriptom v brskalniku. Po prenovi Python skripta vnaprej zgradi tri ločene statične HTML različice (SL, EN, IT) s povezavami `hreflang`, tako da iskalnik in jezikovni model takoj prebereta pravi jezik. Pisave tečejo z iste domene, zemljevid Leaflet pa se naloži šele na klik.

V kodo smo dodali strukturirane podatke Schema.org (`Winery` z naslovom, koordinatami, delovnim časom in ponudbami ter `FAQPage`, prebran neposredno iz vidnega besedila) in datoteko [llms.txt](https://vina.skomina.si/llms.txt). Na strani namenoma ni izmišljenih ocen ali nagrad, saj jezikovni modeli ponovijo tudi napačno trditev, če jo najdejo na uradni domeni.

## Praktični kontrolni seznam za SEO in GEO

Pri prenovi ali pripravi spletne strani preveri teh šest korakov:

1. **Odgovor takoj pod naslovom:** pod glavnim naslovom ali pomembnim `<h2>` najprej v 40–60 besedah neposredno odgovori na vprašanje, nato dodaj podrobnosti.
2. **Strukturirani podatki (`JSON-LD`):** na predstavitveni strani poveži `WebSite`, `Person` ali `Organization`, na blogu `BlogPosting`, `BreadcrumbList` ter ob vidnih vprašanjih še `FAQPage`.
3. **Tabele in seznami:** za primerjave ali korake uporabi HTML tabelo ali oštevilčen seznam namesto dolgega zida besedila.
4. **Signali zaupanja (E-E-A-T):** podpiši zapis z imenom avtorja, prikaži datum objave in posodobitve ter dodaj povezave do resničnih projektov.
5. **Usklajen zunanji odtis:** pri lokalni dejavnosti preveri, ali se ime, naslov, telefon in delovni čas ujemajo s profilom Google Business in drugimi omembami na spletu.
6. **Povezava z oglasi:** Google oglasi pripeljejo obisk takoj, toda delujejo le, dokler plačuješ za klik. Hitra in jasna pristajalna stran zniža strošek povpraševanja pri oglasih ter hkrati gradi organski promet.

Če novo stran šele načrtuješ, si pred pisanjem besedil poglej še vodnik za [izdelavo spletnih strani v Novi Gorici](/blog/izdelava-spletnih-strani-nova-gorica/).

## Pogosta vprašanja

### Ali GEO zamenja klasični SEO?

Ne. GEO nadgrajuje klasični SEO, ne nadomešča ga. Google AI Overviews in spletni iskalni pogoni jezikovnih modelov še vedno izhajajo iz indeksiranih, hitrih in tehnično urejenih strani. Če iskalnik strani ne more prebrati ali ji ne zaupa, je tudi AI sistemi redkeje navedejo kot vir.

### Ali Google AI Overviews zahteva posebno oznako ali datoteko llms.txt?

Ne. Google navaja, da za prikaz v AI Overviews ni potrebna posebna datoteka ali ločeno besedilo za umetno inteligenco, saj zadostujeta urejen SEO in zanesljiva vsebina za ljudi. Datoteka llms.txt in pregledne tabele pa pomagajo sistemom, kot so ChatGPT, Perplexity in Claude, hitreje povzeti bistvo strani.

### Kako preverim, ali so strukturirani podatki Schema.org pravilno zapisani?

Naslov strani preveri z Googlovim orodjem Rich Results Test za podprte oblike rezultatov, celotno shemo JSON-LD pa z validatorjem Schema.org. Podatki v kodi se morajo popolnoma ujemati z vidnim besedilom na strani.

### Koliko časa traja, da se pokažejo spremembe po tehnični in vsebinski prenovi?

Tehnične popravke, kot so naslovi strani, kanonične povezave in sitemap.xml, Google Search Console običajno zazna v nekaj dneh do nekaj tednih po ponovnem pregledu strani. Stabilnejši premik uvrstitev in citiranja v AI odgovorih sledi v nekaj tednih do nekaj mesecih.

---

Če želiš videti konkretne izvedbe iz prakse, si oglej projekte na [portfoliu](https://portfolio.skomina.si/) ali mi za vprašanje oziroma študentsko sodelovanje prek napotnice piši na [domen@skomina.si](mailto:domen@skomina.si).
