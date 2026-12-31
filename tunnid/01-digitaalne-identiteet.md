# 1. tund: Digitaalne identiteet

## ÕPILASELE

**Tunni eesmärk:** Saad aru, et internet ei unusta, oskad hoida päriselu andmed mängunimest lahus ja leiad üles info, mis võib foto sisse peidetud olla.

### Teooria osa

**Vaata ja loe:**
* **Video ja harjutus:** [Minu andmed internetis – õppevideo ja ülesanded (TLÜ II kooliastme digiõpik)](https://web.htk.tlu.ee/informaatika/opik2/chapter/minu-andmed-internetis/)
* **Loe:** [Digitaalne jalajälg (Teeviit)](https://www.teeviit.ee/digitaalne-jalajalg/)

**Aktiivne digitaalne jalajälg**
Aktiivne digitaalne jalajälg tekib siis, kui inimene jagab internetis infot teadlikult ja vabatahtlikult. Sinna kuuluvad näiteks postitused, pildid ja videod sotsiaalmeedias, kommentaarid, mänguprofiilide kirjeldused, e-kirjad ning uute kasutajakontode loomine. Aktiivse jalajälje üle on sul suurem kontroll, sest sa saad ise otsustada, mida üles paned, ja hiljem postitusi muuta või kustutada. Siiski tuleb meeles pidada, et kui midagi on juba avalikult postitatud, võib keegi teine sellest teha ekraanipildi või seda edasi jagada isegi siis, kui sina algse postituse eemaldad. *(Allikas: Teeviit; TLÜ informaatika II kooliastme digiõpik `opik2`)*

**Passiivne digitaalne jalajälg**
Passiivne digitaalne jalajälg tekib siis, kui veebilehed ja rakendused koguvad sinu kohta andmeid taustal ja märkamatult, ilma et sa ise midagi postitaksid. Näiteks salvestatakse külastatud veebilehtedel sinu brauserisse küpsised, logitakse sinu IP-aadress ja ligikaudne asukoht, jäetakse meelde otsinguajalugu ja klikitud lingid ning seadme tehnilised andmed. Passiivse jalajälje hulka kuuluvad ka teiste inimeste postitatud pildid sinust. Kui keegi teine postitab sinust pildi ilma sinu loata, on sul õigus paluda see eemaldada; kui ta ei kuula, küsi abi vanemalt või õpetajalt. *(Allikas: Teeviit; TÜ „Digihügieen“ digiõpik)*

**Mida foto endas peidab (EXIF-metaandmed)?**
Nutitelefonid ja kaamerad salvestavad tavalise pildifaili sisse tehnilist lisainfot ehk EXIF-metaandmeid. Seal võib kirjas olla pildistamise täpne kuupäev, kellaaeg, kaamera või telefoni mudel ning mõnikord ka täpsed GPS-koordinaadid, mis näitavad, kus pilt tehti. Kui saadad foto sõnumiäpis failina või dokumendina, jääb see lisainfo faili alles. *(Allikas: TÜ „Digiohutus koolis“ loengumaterjal `privaatsuse_loeng_2026.pdf`, slaid 34)*

**Mida tohib avalikku profiili panna ja mida mitte?**

<div style="display:flex; gap:24px; flex-wrap:wrap;">
<div>
<strong>Pigem sobib avalikku profiili</strong>
<ul>
<li>Hüüdnimi või väljamõeldud mängunimi</li>
<li>Joonistatud avatar või lemmiklooma pilt</li>
<li>Lemmikmängud ja hobid (ilma asukohata)</li>
</ul>
</div>
<div>
<strong>Ära pane avalikku profiili</strong>
<ul>
<li>Täisnimi, sünnikuupäev, klass või kool</li>
<li>Kodune aadress, paroolid või telefoninumber</li>
<li>Info, millal sa oled üksi kodus või bussi ootad</li>
</ul>
</div>
</div>

### Mõisted

* **Digitaalne identiteet** – see, kuidas sa internetis välja paistad (sinu mängunimed, profiilipildid, videod ja kommentaarid).
* **Aktiivne jalajälg** – kõik, mille sa *ise* teadlikult üles paned (nt kommentaar YouTube'is või foto sotsiaalmeedias).
* **Passiivne jalajälg** – info, mis tekib *ilma, et sa nupule „Postita“ vajutaksid* (nt küpsised, IP-aadress, veebileht mäletab su seadet).
* **Foto peidetud info (EXIF)** – digifoto sisse salvestatud tehniline info, nagu pildistamise kuupäev, telefoni mudel ja mõnikord ka täpne asukoht (GPS).

### Praktiline osa

**1. Ülesanne:**
1. Ava otsingumootor ja kirjuta jutumärkidesse 2 otsingut: esmalt oma kõige tavalisem mängu- või kasutajanimi (nt `"lahemangur2014"`) ja seejärel oma nimi koos lemmikmängu või kooli linnaga.
2. Vaata esimesi tulemusi: kas võõras inimene saaks 1 minutiga teada, mis on su pärisnimi, kus sa elad või millistes mängudes sa käid?
3. Pane kirja 2–3 tähelepanekut: mida leidsid ja kas tahaksid oma nime või profiili mõnes kohas muuta?

> **Sinu vastus:**
>
> *(Kirjuta siia oma tähelepanekud.)*

**2. Ülesanne:**
1. Lae alla [näidisfoto koerast](./pildid/naidisfoto-koer.jpg) (saadaval ka [GitHubis](https://github.com/ky7dsg2c8h-art/digiohutus-naidisfotod/blob/main/naidisfoto-koer.jpg)).
2. Ava pildi peidetud failiinfo vastavalt oma seadmele:
   * **Windows-arvuti:** tee allalaaditud failil paremklõps → Atribuudid (*Properties*) → vahekaart Üksikasjad (*Details*). Keri allapoole ja vaata jaotisi Kirjeldus (*Description* — rida *Title* või *Subject*), Lähtekoht (*Origin* — *Date taken*), Kaamera (*Camera*) ning kõige all `GPS` (koordinaadid võid kopeerida Google Mapsi, et näha asukohta kaardil).
   * **Mac-arvuti:** ava pilt rakenduses Eelvaade (*Preview*) ja vali ülamenüüst *Tools* → *Show Inspector* (või vajuta `⌘I`). Klõpsa avanenud aknas `ⓘ` info-vahekaardile ja vaata seal eraldi läbi alamkaardid `Exif` (kuupäev), `TIFF` (seade ja kirjeldus), `IPTC` (kirjeldus) ning `GPS` (koordinaadid ja kaart).
   * **Chromebook, telefon või muu seade:** ava pilt Galeriis / rakenduses *Photos* ja vajuta `ⓘ` (*Info* / *Details*). Kui sinu seade ei näita kõiki välju, võid selle tunni näidispildi kontrollimiseks kasutada lehte [jimpl.com](https://jimpl.com/) *(enda isiklikke fotosid ära võõrastele lehtedele üles lae!)*.
3. Leia ja kirjuta üles: a) mis kuupäeval pilt tehti? b) mis telefoniga/seadmega? c) mis on GPS-koordinaadid ja mis kohta need kaardil näitavad? d) mis on kirjas pildi kirjelduses (*Description*)?

> **Sinu vastus:**
>
> *(Kirjuta siia punktid a, b, c ja d.)*

**3. Ülesanne: Hinda 5 juhtumit**

| Juhtum | Kas okei või liiga palju? | Miks? |
| :--- | :--- | :--- |
| A: Robloxi nimi on `KaruKuningas12`, profiilipildiks on joonistatud kass, kirjelduses „meeldib ehitada“. | | |
| B: Discordi profiilis on kirjas täisnimi, kodu tänav, kool ja „vanemad on nädalavahetusel ära“. | | |
| C: YouTube'is on foto kooli ees koolisildiga ja kirjelduses „ootan bussi iga päev kell 14:30“. | | |
| D: Mänguprofiilis on lemmikmängude nimekiri ja hüüdnimi `PikselPiraat`, privaatsed sõnumid on lubatud ainult sõpradele. | | |
| E: Paned avalikku gruppi pildi klassikaaslasest koos tema täisnime ja sünnipäevaga, ilma temalt küsimata. | | |

**4. Ülesanne: Loo turvaline mängunimi ja paranda üks profiil**
1. Mõtle välja 2 uut turvalist mängunime, mis ei reeda su pärisnime, vanust, kooli ega kodulinna.
2. Kirjuta ümber üks „halb“ näidisprofiil turvaliseks: *„Olen Kermo Kask, 12, elan Pärnus Tiigi tänaval ja mängin kogu aeg Õunakooli arvutiklassis.“*
3. Kontrolli ühe oma päris konto avalikku kirjeldust (*bio*): kas seal on midagi üleliigset, mille võiks ära kustutada?

> **Sinu vastus:**
>
> *(Kirjuta siia 2 uut mängunime, parandatud profiil ja 1 tähelepanek oma konto kohta.)*

### Tunnikontroll

1. **Millised tegevused loovad aktiivse digitaalse jalajälje?** *(vali kõik õiged vastused)*
   * [ ] Sa kirjutad TikToki või YouTube'i video alla kommentaari
   * [ ] Veebileht salvestab taustal su brauserisse küpsised ja IP-aadressi
   * [ ] Sa lisad oma mänguprofiili uue kirjelduse ja profiilipildi
   * [ ] Sõber postitab oma kontole grupifoto, kus sa oled peal
2. **Milline info võib olla peidetud tavalise telefonifoto EXIF-metaandmete sisse?** *(vali kõik õiged vastused)*
   * [ ] Pildistamise täpne kuupäev ja kellaaeg
   * [ ] Telefoni või kaamera mudel
   * [ ] Pildistamise koha GPS-koordinaadid
   * [ ] Sinu telefoni ekraaniluku PIN-kood ja Wi-Fi parool
3. **Milline mängunimi on avalikus mängukeskkonnas kõige turvalisem?**
   * [ ] `KaspariKodu_Tartu_6b`
   * [ ] `KasparTamm2014`
   * [ ] `VarjuKull44`
   * [ ] `Kaspar_KooliTee5`
4. **Kui kustutad oma avaliku postituse 5 minuti pärast ära, mis sellega juhtub?**
   * [ ] See kaob kohe ja jäädavalt igast seadmest üle maailma
   * [ ] See kaob sinu profiililt, aga keegi võis sellest juba ekraanipildi teha või seda edasi jagada
   * [ ] See jääb alles ainult siis, kui keegi jõudis seda kommenteerida
   * [ ] See kustub ainult sinu telefonist, kuid jääb sinu avalikule profiilile alles

### Lisalugemist

* [TLÜ `opik2` – Minu andmed internetis](https://web.htk.tlu.ee/informaatika/opik2/chapter/minu-andmed-internetis/)
* [TÜ digiõpik – Digitehnika ja internet (virtuaalne identiteet)](https://courses.cs.ut.ee/t/digiopik/Digih%c3%bcgieen/DigitehnikaJaInternet)
* [Teeviit – Digitaalne jalajälg](https://www.teeviit.ee/digitaalne-jalajalg/)
* [Targalt Internetis – Minu digitaalne jalajälg](https://www.targaltinternetis.ee/)

---

## ÕPETAJALE

* **Vanuseaste:** 6. klass
* **Tunnikava:** 45 minutit (20 min teooria + 20 min praktilised ülesanded + 5 min tunnikontroll)

### Õpieesmärk ja õpitulemused

* **Õpieesmärk:** Kujundada õpilases teadlikkus digitaalse jalajälje püsivusest ning oskus kaitsta oma päriselu andmeid mängukeskkondades, sotsiaalmeedias ja fotode jagamisel.
* **Õpitulemused:**
  * *Teadmised:* Õpilane eristab aktiivset ja passiivset digitaalset jalajälge ning teab, et fotode sisse võivad salvestuda peidetud metaandmed (EXIF, sh asukoht).
  * *Oskused:* Õpilane oskab otsingumootoriga kontrollida oma kasutajanime avalikku jälge, vaadata foto failiinfost peidetud andmeid, hinnata näidisprofiilide turvalisust ja mõelda välja turvalise hüüdnime.
  * *Hoiakud:* Õpilane mõtleb enne postitamist ja eelistab mängu- ning veebikontodel pärisnime asemel hüüdnime.

### Kuidas õpitu aitab õppijat päriselus?

Õpilane oskab edaspidi vältida enda koduaadressi, kooli, päevakava jm kogemata avaldamist mänguprofiilides ja sotsiaalmeedias, märkab enne foto saatmist selle sisse peidetud asukohainfot ning saab aru, et internetti pandud sisu võib sinna jääda ka pärast kustutamist.

**Kasutatud algallikad:** `privaatsuse_loeng_2026.pdf` (slaid 34 – EXIF GPS näidisfotod), TLÜ `opik2` („Minu andmed internetis“), TÜ `Digihügieen`, `teeviit.ee`.

**Hindamine:** Õpilane saab tunni hindeks arvestatud, kui ta on otsinud infot 2 nime kohta, leidnud näidisfotolt vähemalt ühe peidetud info, teinud ära 5 juhtumi hindamise, pakkunud 2 uut turvalist mängunime, parandanud näidisprofiili ja vastanud tunnikontrollile.

### Õiged vastused

**2. Ülesanne: Näidisfoto peidetud info (EXIF)**

* **a) Kuupäev:** 1. jaanuar 2028 (`2028:01:01 12:00:00`, ajavöönd `+09:00`). *(Macis: `Exif` / `TIFF`; Windowsis: Origin → Date taken)*
* **b) Telefon/seade:** Apple `Newton Messagepad`. *(Macis: `TIFF`; Windowsis: Camera)*
* **c) GPS-koordinaadid:** `37° 30' 12" N, 130° 51' 58" E` — Ulleungdo saar Lõuna-Koreas. *(Macis: `GPS`; Windowsis: GPS)*
* **d) Kirjeldus** (*Description*): `Maailma Kõige Nunnum Koer`. *(Macis: `TIFF` ja `IPTC`; Windowsis: Description → Title / Subject)*

**3. Ülesanne: Hinda 5 juhtumit**

| Juhtum | Kas okei või liiga palju? | Miks? |
| :--- | :--- | :--- |
| A: Robloxi nimi on `KaruKuningas12`, profiilipildiks on joonistatud kass, kirjelduses „meeldib ehitada“. | Okei | Ei reeda pärisnime, koduaadressi, asukohta ega muud isiklikku informatsiooni. |
| B: Discordi profiilis on kirjas täisnimi, kodu tänav, kool ja „vanemad on nädalavahetusel ära“. | Liiga palju! | Võõrad saavad teada nii aadressi kui ka selle, millal kedagi kodus pole. |
| C: YouTube'is on foto kooli ees koolisildiga ja kirjelduses „ootan bussi iga päev kell 14:30“. | Liiga palju! | See reedab nii sinu kooli kui ka täpse aja, millal sa seal oled. |
| D: Mänguprofiilis on lemmikmängude nimekiri ja hüüdnimi `PikselPiraat`, privaatsed sõnumid on lubatud ainult sõpradele. | Okei | Huvide jagamine ilma isikuandmeteta on turvaline. |
| E: Paned avalikku gruppi pildi klassikaaslasest koos tema täisnime ja sünnipäevaga, ilma temalt küsimata. | Liiga palju! | Rikub klassikaaslase privaatsust — teise inimese pilti ja andmeid ei tohi ilma loata jagada. |

**Tunnikontroll**

1. **Millised tegevused loovad aktiivse digitaalse jalajälje?** *(vali kõik õiged vastused)*
   * [x] Sa kirjutad TikToki või YouTube'i video alla kommentaari
   * [ ] Veebileht salvestab taustal su brauserisse küpsised ja IP-aadressi
   * [x] Sa lisad oma mänguprofiili uue kirjelduse ja profiilipildi
   * [ ] Sõber postitab oma kontole grupifoto, kus sa oled peal

2. **Milline info võib olla peidetud tavalise telefonifoto EXIF-metaandmete sisse?** *(vali kõik õiged vastused)*
   * [x] Pildistamise täpne kuupäev ja kellaaeg
   * [x] Telefoni või kaamera mudel
   * [x] Pildistamise koha GPS-koordinaadid
   * [ ] Sinu telefoni ekraaniluku PIN-kood ja Wi-Fi parool

3. **Milline mängunimi on avalikus mängukeskkonnas kõige turvalisem?**
   * [ ] `KaspariKodu_Tartu_6b`
   * [ ] `KasparTamm2014`
   * [x] `VarjuKull44`
   * [ ] `Kaspar_KooliTee5`

4. **Kui kustutad oma avaliku postituse 5 minuti pärast ära, mis sellega juhtub?**
   * [ ] See kaob kohe ja jäädavalt igast seadmest üle maailma
   * [x] See kaob sinu profiililt, aga keegi võis sellest juba ekraanipildi teha või seda edasi jagada
   * [ ] See jääb alles ainult siis, kui keegi jõudis seda kommenteerida
   * [ ] See kustub ainult sinu telefonist, kuid jääb sinu avalikule profiilile alles

