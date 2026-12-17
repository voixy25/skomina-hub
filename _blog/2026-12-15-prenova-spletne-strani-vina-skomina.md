---
seoTitle: "Prenova spletne strani Vina Skomina · Domen Skomina"
section: "Študija primera"
keywords: [Vina Skomina, prenova spletne strani, hreflang, večjezičnost, Schema.org, llms.txt]
---

# Kako sem prenovil spletno stran Vina Skomina

Štirje gostje iz Gorice načrtujejo degustacijo vin v Vipavski dolini. Kako jim z eno povezavo pokažem obe možnosti obiska kleti v italijanskem jeziku?

Pri prenovi spletne strani družinske kleti [Vina Skomina](https://vina.skomina.si/) v Oševljeku sem si za preizkus izbral prav ta primer. Predstavljaj si, da se s prijatelji po telefonu dogovarjaš za sobotni izlet. Eden bi šel v klet na vino in narezek, drugi bi se sprehodil še do vinograda in ostal na pici. V skupinski klepet bi rad poslal obe možnosti.

Stran je že imela italijanski prevod, zemljevid vinogradov in obrazec za povpraševanje. Zapletlo se je pri kopiranju povezave.

## Kaj se je izgubilo pri preusmeritvi

Če si na prvi strani preklopil na italijanščino, so se besedila zamenjala, naslov v brskalniku pa je ostal enak. Prijatelj, ki je odprl kopirano povezavo, je lahko dobil slovensko stran.

Obstajala je tudi posebna italijanska povezava. Ta je odprla kratek opis in brskalnik takoj preusmerila na `/?lang=it#degustacije`. Za prikaz celotne ponudbe v italijanščini je moral JavaScript najprej prebrati parameter `lang` in zamenjati besedilo.

Po prenovi lahko pošlješ [italijansko ponudbo degustacij](https://vina.skomina.si/it/degustazione-vini-valle-vipava/#degustacije). Prvi del naslova določa jezik, zadnji del `#degustacije` pa brskalniku pove, do katerega razdelka naj se pomakne. Isti konec povezave deluje tudi pri [angleški različici](https://vina.skomina.si/en/wine-tasting-vipava-valley/#degustacije).

## Tri strani, eno mesto za popravke

Ko se spremeni kak podatek, na primer trajanje obiska ali cena, ga nočem iskati po treh ločenih datotekah. Zato v izvorni datoteki `index.html` še vedno pišem vse tri jezike skupaj, v atributih `data-sl`, `data-en` in `data-it` ob posameznem besedilu. Po prenovi prevodov ob odprtju strani več ne menjava JavaScript v brskalniku, ker se pravi jezik zapiše v HTML že pred objavo.

Pred objavo poženem skripto v Pythonu, ki prebere slovenski `index.html`, pri vsakem elementu prepiše besedilo z angleškim (`data-en`) oziroma italijanskim (`data-it`) prevodom ter shrani dve samostojni HTML datoteki v mapi `/en/` in `/it/`. Na enak način zamenja tudi opise slik, oznake gumbov za bralnike zaslona ter naslov in opis za deljenje. V glavo vseh treh datotek pa doda oznake `hreflang`, ki Googlu povedo, da so slovenska, angleška in italijanska stran prevodi iste vsebine, zato obiskovalcu iz Italije med zadetki prikaže italijanski naslov.

Pri preizkusu prevodov se skriva past. Če v izvorni kodi poiščem „Degustazione di vini“, najdem te besede tudi na slovenski strani, v atributu `data-it`. Preveriti moram besedilo, ki ga vidi obiskovalec.

Poskusi na italijanski strani. V konzolo brskalnika vpiši spodnji ukaz.

```js
document.querySelector('h1').innerText.replace(/\s+/g, ' ').trim()
```

Naslov se mora glasiti „Degustazione di vini nella Valle del Vipacco“. Isti naslov moraš videti tudi, če izklopiš JavaScript in osvežiš stran.

## Prva stran kot vinska etiketa

Prejšnja stran je imela čez celo širino fotografijo vinograda in naslov na njej. Tako začne skoraj vsaka vinska klet. Za prenovo sem izhajal iz etikete, kakršno dobiš na steklenicah iz domačih kleti: slamnat papir, temno zelen tisk in dvojna črta okoli roba.

Zdaj je celoten prvi zaslon ena etiketa. V okvirju so ime kleti, meni, naslov „Degustacija vin v Vipavski dolini“ in obe možnosti obiska s ceno, trajanjem in velikostjo skupine. Pod njima je rdeč gumb **Rezerviraj degustacijo**, čisto spodaj pa trak s fotografijo vinogradov, natisnjen v zeleni barvi kot na etiketi.

Pred kodo sem s pomočjo umetne inteligence narisal tri različice postavitve in izbral tisto, pri kateri je cela stran etiketa. Iz ene od ilustracij sem naredil dvobarvni trak, papirnato teksturo pa sem zgeneriral v Pythonu, da se ponavlja brez vidnega šiva.

Pisave Playfair Display in Source Serif 4 ter zemljevid Leaflet strežem z iste domene. Brskalnik ob odprtju strani ne pošlje ničesar Googlu, zemljevid se naloži šele na klik.

## Od izbire degustacije do povpraševanja

Gost, ki že ve, kdaj bi prišel, klikne **Rezerviraj** pri izbranem obisku. Obrazec se odpre z že izbrano možnostjo, zato vpiše le še datum, število oseb in svoje kontaktne podatke. Termin nato potrdimo v 24 urah.

Pri beli zvrsti lahko spremeniš število litrov in takoj vidiš skupno ceno. Ko izbereš nakup, se količina prenese v obrazec.

Na računalniku sem odstranil še samodejno preskakovanje med razdelki. Prej je že majhen zasuk koleščka lahko premaknil celo stran. Zdaj se lahko med primerjanjem obeh degustacij ustaviš tam, kjer vidiš trajanje enega obiska in opis drugega.

## Odgovori, ki jih najde tudi umetna inteligenca

Ko nekdo vpraša Google ali ChatGPT, kje v Vipavski dolini lahko pokusi vino, orodje išče jasna dejstva: kje je klet, koliko stane obisk, koliko časa traja in kako rezerviraš. Ta dejstva so na strani zapisana povsod enako, v slovenščini, angleščini in italijanščini.

Ista dejstva so zapisana tudi v strukturiranih podatkih Schema.org. Klet je opisana kot `Winery` z naslovom, koordinatami, telefonom ter ponudbo degustacij, vina, suhomesnin in pic. Vprašanja iz razdelka „Pred prihodom“ skripta prebere iz vidnega besedila na strani in jih zapiše kot `FAQPage`. Tako se odgovor v kodi ne more razlikovati od tistega, ki ga vidi gost.

Dodal sem še datoteko [llms.txt](https://vina.skomina.si/llms.txt) s kratkim povzetkom za jezikovne modele in [blog](https://vina.skomina.si/blog/) s štirimi zapisi: kako poteka degustacija, kaj so Malvazija, Rebula in Vitovska grganja, kako nastanejo domače suhomesnine ter kje rasteta oba vinograda. Na strani namenoma ni izmišljenih ocen ali nagrad, saj umetna inteligenca takšne trditve hitro ponovi naprej kot dejstvo. Kako te iste korake uporabiti tudi na drugih straneh, sem podrobneje opisal v zapisu o [SEO, GEO in Google AI optimizaciji](/blog/digitalni-marketing-seo-geo-google-ai/).

Strukturirane podatke lahko preveriš sam. Prilepi naslov strani v [Googlov preizkus obogatenih rezultatov](https://search.google.com/test/rich-results) in poglej, ali najde klet in vprašanja.

## Povzetek tehnične prenove

| Področje | Rešitev po prenovi |
| --- | --- |
| Večjezičnost | Tri vnaprej zgrajene statične različice (SL, EN, IT) s povezavami `hreflang` |
| Hitrost in zasebnost | Pisave in zemljevid Leaflet na isti domeni, zemljevid se naloži šele na klik |
| Strukturirani podatki | Schema.org (`Winery` + `FAQPage`, prebran neposredno iz vidnega besedila) |
| GEO in jezikovni modeli | Datoteka [llms.txt](https://vina.skomina.si/llms.txt) in štirje zapisi na blogu kleti |

## Preizkus na telefonu

Za konec lahko italijansko povezavo odpreš v zasebnem zavihku na telefonu. Preveri, ali te pripelje do obeh ponudb v pravem jeziku. Izberi obisk s pico in poglej, katera možnost je označena v obrazcu. Tu se lahko ustaviš, ne da bi poslal povpraševanje.

Zame je bila pri tej prenovi najuporabnejša razlika med dvema preizkusoma. S klikom na „IT“ preverim, kaj vidim jaz. Ko povezavo odprem v drugem brskalniku, preverim, kaj bo dobil prijatelj.

Več o tem, kaj se splača pripraviti pred začetkom, sem napisal v zapisu o [izdelavi spletnih strani v Novi Gorici](/blog/izdelava-spletnih-strani-nova-gorica/). Druge projekte najdeš na [mojem portfoliu](https://portfolio.skomina.si/#projekti).
