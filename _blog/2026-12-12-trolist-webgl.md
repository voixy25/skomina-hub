---
seoTitle: "Kako v WebGL nastane trolist · Domen Skomina"
section: "Računalniška grafika"
keywords: [WebGL, trolist, računalniška grafika, 3D geometrija, senčenje]
---

# Kako v WebGL nastane trolist

Za svetlečim vozlom na portfoliu se skriva ena sklenjena krivulja. Kako iz nje nastane površina, na kateri se svetloba preliva med barvami?

## Tri koordinate za en vozel

Predstavljaj si, da s svinčnikom rišeš zanko. Na vsakem križanju moraš en del črte dvigniti nad drugega. V treh dimenzijah za to poskrbi koordinata `z`.

V konzolo brskalnika lahko prilepiš ta primer in primerjaš dve točki na isti krivulji.

```js
function trolist(t) {
  return {
    x: Math.sin(t) + 2 * Math.sin(2 * t),
    y: Math.cos(t) - 2 * Math.cos(2 * t),
    z: -1.14 * Math.sin(3 * t)
  }
}

const t = Math.acos(-0.25)
console.table([trolist(t), trolist(2 * Math.PI - t)])
```

Obe točki imata skoraj enak `x` in `y`. Koordinati `z` sta približno 0,83 in −0,83. Če faktor 1,14 v enačbi za `z` zamenjaš z ničlo, obe točki padeta na isto mesto.

## Iz črte v cev

Krivuljo razdelimo na 360 odsekov. Na vsaki delitvi poiščemo smer, v katero teče krivulja, in pravokotno nanjo postavimo obroč. Po obodu obroča razporedimo 96 odsekov.

Med sosednjima obročema nastane pas štirikotnikov. Vsakega razdelimo na dva trikotnika. Tako WebGL za celoten vozel izriše 360 × 96 × 2 oziroma **69.120 trikotnikov**.

## Od kod pridejo barve?

Za odsev potrebujemo smer pogleda in normalo, vektor, ki kaže pravokotno iz površine. Če normalo malenkost zasukamo, se spremeni tudi smer odboja. S ponavljanjem tega zasuka vzdolž cevi dobimo tanke proge, ne da bi morali za vsako dodati nove trikotnike.

Na [portfoliu s projekti iz računalniške grafike](https://portfolio.skomina.si/) premakni kazalec čez trolist in opazuj, kako svetle proge potujejo po površini, ko se vozel obrača. Več zapisov o spletnih projektih in tehničnih podrobnostih najdeš tudi v [arhivu bloga](/blog/).
