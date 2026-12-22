# 7. tund: Ründed ja lihtsamad kaitsemeetodid

## 1. Õpieesmärk ja õpitulemused

**Õpieesmärk:** Anda õpilasele terviklik arusaam enamlevinud küberrünnetest ja lihtsamatest tehnilistest kaitsemeetmetest, millega kaitsta nii oma koduseid seadmeid kui ka avalikus võrgus liikuvaid andmeid.

**Õpitulemused:**
* **Teadmised:** Õpilane selgitab pahavara, lunavara, robotvõrgustiku ja teenusetõkestusründe tööpõhimõtet ning tunneb peamiste kaitsemeetmete rolli, sealhulgas tulemüüri, viirusetõrje, vähima õiguse printsiibi ja virtuaalse privaatvõrgu tööpõhimõtet.
* **Oskused:** Õpilane oskab eristada turvalist ja ohtlikku võrguliiklust, hinnata võrgu- ja kasutajaõigustega seotud riske ning rakendada lihtsaid kaitsemeetmeid avalikus Wi-Fi võrgus ja oma seadmetes.
* **Hoiakud:** Õpilane mõistab, et küberrünnakute vastu aitab kihiline kaitse ja hoolikas käitumine, ning suhtub vastutustundlikult nii oma võrguressursside kui ka teiste seadmete turvalisusesse.

## 2. Kohandamine õppija koolipäeva

Tund toimub informaatikaklassis ning on jagatud neljaks lühikeseks etapiks:
1. **Õpetaja suuline sissejuhatus (5 min):** Lühike arutlusküsimus sellest, kuidas saab tavaline koduruuter või nutipirn muutuda osaks suurest küberründest ilma, et omanik sellest midagi teaks.
2. **Teooria ja mõisted (10 min):** Ülevaade levinumatest rünnetest ja lihtsamatest kaitsemeetmetest.
3. **Praktiline osa (25 min):** Iseseisev töö arvutis, kus õpilane analüüsib reaalseid Eesti küberjuhtumeid ja kavandab kaitsesammud oma kodusele võrgule või serverile.
4. **Esitamine ja kokkuvõte (5 min):** Vastuste esitamine õpetajale.

## 3. Teoreetiline osa

### Põhimõisted, nimed ja lühendid
* **Pahavara** – pahatahtlik tarkvara, mille eesmärk on seadmele kahju teha, andmeid varastada, arvuti jõudlust kuritarvitada või seade üle võtta.
* **Lunavara** – pahavara liik, mis krüpteerib ohvri arvutis või serveris olevad failid ja nõuab nende lahtilukustamise eest lunaraha.
* **Robotvõrgustik** – suure hulga nakatunud arvutite, telefonide või nutiseadmete võrgustik, mida ründaja juhib eemalt oma käskudega.
* **DDoS ehk teenusetõkestusrünne** – rünnak, mille käigus koormatakse veebileht või server üle tohutu hulga päringutega, nii et tavalised kasutajad ei pääse enam teenusele ligi.
* **Tulemüür** – võrguseade või tarkvara, mis kontrollib sissetulevat ja väljaminevat võrguliiklust ning blokeerib lubamatud ühendused.
* **VPN ehk virtuaalne privaatvõrk** – krüpteeritud ühendustunnel seadme ja sihtserveri vahel, mis kaitseb liiklust pealtkuulamise eest eriti avalikus Wi-Fi võrgus.
* **Vähima õiguse printsiip** – põhimõte, mille järgi antakse kasutajale või programmile ainult nii palju õigusi, kui tööks on hädavajalik, et ründe korral oleks kahju võimalikult väike.

### Kuidas ründed toimivad?

Riigi Infosüsteemi Ameti portaal ITVaatlik kirjeldab kolme eriti levinud ründetüüpi, millega puutuvad kokku nii tavalised kasutajad kui ka ettevõtted ja koolid.

#### Pahavara ja lunavara
Pahavara jõuab seadmesse kõige sagedamini petukirja manuse, kahtlase lingi või tasuta piraattarkvara ja mängulisade kaudu. Üks kõige ohtlikumaid vorme on lunavara, mis lukustab failid krüpteerimisega. 2024. aastal tabasid lunavararünnakud ka kahte Eesti kooli: ühes koolis õnnestus süsteemid tänu värskele varukoopiale järgmiseks päevaks taastada, kuid teises koolis varukoopia puudus ja kahju oli seetõttu märksa suurem.

#### Robotvõrgustikud ja teenusetõkestusründed
Iga internetti ühendatud seade, sealhulgas koduruuter, turvakaamera või nutiteler, on oma olemuselt väike arvuti. Kui seadmel on nõrk parool või uuendamata tarkvara, saab ründaja selle nakatada ja liita robotvõrgustikuga. Seejärel kasutab ründaja tuhandeid selliseid seadmeid korraga teenusetõkestusrünnete tegemiseks, et halvata valitud veebilehtede või mänguserverite töö.

### Lihtsamad kaitsemeetmed

Küberkaitse tugineb mitmele üksteist täiendavale kihile, sest ükski üksik vahend ei kaitse kõige eest.
* **Tulemüür ja viirusetõrje:** Operatsioonisüsteemi sisseehitatud tulemüür piirab võõraste ligipääsu sinu arvuti võrguportidele ning viirusetõrje otsib seadmest tuntud pahavara.
* **Tavakasutaja õigused igapäevatöös:** Vähima õiguse printsiibi järgi ei tohiks igapäevast veebisirvimist ja mängimist teha administraatori õigustes kontoga. Kui tavakasutaja kontolt käivitub kogemata pahavara, ei saa see nii kergesti kogu süsteemi üle võtta.
* **Avalik Wi-Fi ja VPN:** Avalikes võrkudes, näiteks kohvikus või rongis, võib võrku pealt kuulata. Sellistes võrkudes tasub vältida tundlike toimingute tegemist või kasutada usaldusväärset VPN-ühendust ning hoida failide jagamine välja lülitatuna.
* **Eraldi hoitud varukoopia:** Lunavara vastu on kõige kindlam kaitse eraldi andmekandjal või pilves asuv varukoopia, millele ründaja samast võrgust otse ligi ei pääse.

### Lisalugemine
* **RIA ITVaatlik – Kuidas tunda ära pahavara?:** [itvaatlik.ee/pahavara/](https://www.itvaatlik.ee/pahavara/)
* **RIA ITVaatlik – Robotvõrgustik ehk oht sinu koduses võrgus:** [itvaatlik.ee/levinud-pettused/robotvorgustik/](https://www.itvaatlik.ee/levinud-pettused/robotvorgustik/)
* **RIA ITVaatlik – Kaitse oma vara:** [itvaatlik.ee/kaitse-oma-vara/](https://www.itvaatlik.ee/kaitse-oma-vara/)
* **RIA ITVaatlik – Turvaline kaugtöö ja avalik Wi-Fi:** [itvaatlik.ee/turvaline-kaugtoo/](https://www.itvaatlik.ee/turvaline-kaugtoo/)

## 4. Praktiline osa

> **Märkus õpilasele:** Kui jääd mõne ülesande või tehnilise sammu juures hätta, anna julgelt märku ja küsi õpetajalt abi — õpetaja tuleb sinu juurde ja aitab edasi.

### Ülesanne 1: Reaalse lunavarajuhtumi analüüs ja kaitsekihid

**Eesmärk:** Saa aru, kuidas päriselu küberründed alguse saavad ja miks varukoopia üksi ei pruugi piisata, kui seda hoitakse valesti.

**Tööjuhend:**
1. **Kohustuslik link:** Ava Riigi Infosüsteemi Ameti artikkel **Lunavara ohvrid: koolid ja ettevõtted** aadressil [ria.ee/lunavara-ohvrid-koolid-ja-ettevotted](https://www.ria.ee/lunavara-ohvrid-koolid-ja-ettevotted) ja loe läbi artikli esimene pool kuni pealkirjani „Miks sellised rünnakud juhtuvad?“.
2. Vasta loetu põhjal lühidalt kolmele küsimusele:
   * Mis aitas Tallinna Tervishoiu Kõrgkoolil pärast rünnakut töö juba järgmiseks päevaks taastada?
   * Miks ei saanud ühes artiklis kirjeldatud Lõuna-Eesti ettevõttes andmeid varukoopiast taastada, kuigi varundusserver oli olemas?
   * Milline tehniline lahendus või seadistus jäi paljude artiklis mainitud rünnete alguspunktiks?

### Ülesanne 2: Oma seadme ja koduvõrgu kaitseplaan

**Eesmärk:** Rakenda vähima õiguse printsiipi ja võrguturbe põhimõtteid praktilistes olukordades.

**Tööjuhend:**
1. Kontrolli klassiarvutis operatsioonisüsteemi tulemüüri ja viirusetõrje olekut, avades näiteks Windowsis **Windows Security** akna, ja veendu, et nii tulemüür kui ka viirusekaitse on aktiivsed.
2. Loe läbi allolevad kolm olukorda. Kirjuta iga olukorra juurde ühe või kahe lausega, kas tegu on **hea kaitsemeetmega** või **turvariskiga**, ja põhjenda miks:
   * **Olukord A:** Kasutad oma arvutis igapäevaseks koolitööks ja mängimiseks tavakasutaja kontot ning logid administraatori kontosse sisse ainult siis, kui on vaja paigaldada uut tarkvara.
   * **Olukord B:** Ühendad kodus oma uue odava nutipirni ja võrgukaamera Wi-Fi võrku, ei muuda nende vaikeparoole ning avad ruuteris neile ligipääsu otse internetist, et neid väljastpoolt kodu juhtida.
   * **Olukord C:** Kasutad kohviku avalikus Wi-Fi võrgus kooli e-posti või koduserveri haldamiseks krüpteeritud VPN-ühendust ning ei laadi alla tundmatuid faile.
3. **Esitamine:** Koonda mõlema ülesande vastused ühte tekstifaili või õpetaja määratud keskkonna vastusekasti ja esita tunni lõpus.

## 5. Õppemeetodid ja põhjendus

* **Meetodid:** Juhtumianalüüs päriselu andmete põhjal, süsteemi turvaoleku kontroll ja olukordade hindamine.
* **Põhjendus:** 9. klassi tehnoloogiahuvilise poisi jaoks on abstraktsete ohtude asemel palju veenvamad päris Eesti asutuste juhtumid. Ülesanded seovad viimase tunni varasemates tundides õpitud teemadega ning annavad talle konkreetsed võtted oma koduste serverite ja võrguseadmete kaitsmiseks.

## 6. Õpetaja taustamaterjalid, viited ja kohandamine

| Allikas | Kuidas materjali kasutati ja kohandati? |
| :--- | :--- |
| **RIA „Lunavara ohvrid: koolid ja ettevõtted“** ([ria.ee/lunavara-ohvrid-koolid-ja-ettevotted](https://www.ria.ee/lunavara-ohvrid-koolid-ja-ettevotted)) | Kasutati Eesti koolide ja ettevõtete 2024. aasta lunavarajuhtumite näiteid ning kohandati need 1. ülesande analüüsiks. |
| **RIA ITVaatlik „Kuidas tunda ära pahavara?“** ([itvaatlik.ee/pahavara/](https://www.itvaatlik.ee/pahavara/)) | Kasutati pahavara definitsiooni ja levimisviiside selgitamiseks. |
| **RIA ITVaatlik „Robotvõrgustik – oht sinu koduses võrgus“** ([itvaatlik.ee/levinud-pettused/robotvorgustik/](https://www.itvaatlik.ee/levinud-pettused/robotvorgustik/)) | Kasutati robotvõrgustiku ja DDoS-rünnete tööpõhimõtte selgitamiseks koduste võrguseadmete näitel. |
| **RIA ITVaatlik „Kaitse oma vara“** ([itvaatlik.ee/kaitse-oma-vara/](https://www.itvaatlik.ee/kaitse-oma-vara/)) | Aluseks võeti tulemüüri, viirusetõrje ja vähima õiguse printsiibi selgitused. |
| **RIA ITVaatlik „Turvaline kaugtöö“** ([itvaatlik.ee/turvaline-kaugtoo/](https://www.itvaatlik.ee/turvaline-kaugtoo/)) | Kasutati avaliku Wi-Fi riskide ja VPN-i vajalikkuse kirjeldamisel. |

## 7. Hindamine

* **Arvestatud:** Õpilane on vastanud korrektselt kõigile kolmele lunavarajuhtumi analüüsi küsimusele ning hinnanud põhjendatult kõiki kolme teise ülesande olukorda.
* **Mittearvestatud:** Ülesanded on esitamata või vastused on antud ilma selgituseta.

## 8. Kuidas õpitu aitab õpilast päriselus?

Õpilane oskab kaitsta oma koduvõrku, nutiseadmeid ja servereid nii, et need ei satuks robotvõrgustiku osaks ega langeks lunavara ohvriks. Lisaks teab ta, miks tasub igapäevaselt töötada tavakasutaja õigustes ja kasutada avalikes võrkudes krüpteeritud ühendust.
