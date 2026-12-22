# Digiohutuse õppematerjalid (9. klass)

Veebisait 9. klassi informaatika tunni digiohutuse õppematerjalidele (7 tundi). Kõik tunnid asuvad eraldi lihtsates Markdown-failides kaustas `materjalid/`, et neid oleks lihtne otse GitHubis muuta.

## Kuidas materjale hiljem muuta? (ilma koodita)

1. Ava GitHubis see repositoorium.
2. Klõpsa kaustal **`materjalid`**.
3. Vali tund, mida soovid muuta (näiteks `01-digitaalne-identiteet-ja-tehisaru.md`).
4. Klõpsa paremal ülal **pliiatsiikoonil** (*Edit this file*).
5. Tee soovitud teksti- või lingimuudatused.
6. Klõpsa rohelisel nupul **`Commit changes...`** ja kinnita salvestamine.
7. Veebisait uueneb automaatselt umbes 1–2 minuti jooksul.

## Vorminduse spikker (Markdown)

- `# Pealkiri` – suur pealkiri
- `## Alapealkiri` – jaotise pealkiri
- `**paks tekst**` – paksus kirjas tekst
- `*kursiiv*` – kaldkirjas tekst
- `[Lingi tekst](https://naide.ee)` – klõpsatav link
- `- loetelu punkt` – täpploetelu
- `1. esimene punkt` – nummerdatud loetelu
- `> märkus` – esiletõstetud märkusekast

## Õpilase ja õpetaja vaate automaatne eristamine

Veebisait eristab tundide jaotisi pealkirja numbri järgi automaatselt:

- **Õpilase vaade:** kuvab alati eesmärgid (`## 1.`), teooria (`## 3.`) ja praktilise osa (`## 4.`).
- **Õpetaja vaade:** kuvab lisaks ka koolipäeva kohandamise (`## 2.`), õppemeetodid (`## 5.`), taustamaterjalid (`## 6.`), hindamise (`## 7.`) ja päriselu seose (`## 8.`).

## Failide ülesehitus

- `index.html` – veebisaidi põhileht
- `style.css` – kujundus (hele ja tume teema, mobiilisõbralik ja prinditav)
- `app.js` – Markdowni kuvamine, otsing, teemavahetus ja õpilase/õpetaja vaade
- `.nojekyll` – tagab, et GitHub Pages serveerib kõik failid otse
- `materjalid/` – avaleht ja kõik 7 tundi eraldi `.md` failidena

## GitHub Pages avaldamine

Kui repositoorium on GitHubi üles laetud:

1. Ava repositooriumis **Settings** → **Pages**.
2. Jaotises **Build and deployment** vali **Source**: `Deploy from a branch`.
3. Vali **Branch**: `main` ja kaust `/ (root)`, seejärel klõpsa **Save**.
4. Mõne minuti pärast avaneb veebisait aadressil `https://<kasutajanimi>.github.io/<repositooriumi-nimi>/`.
