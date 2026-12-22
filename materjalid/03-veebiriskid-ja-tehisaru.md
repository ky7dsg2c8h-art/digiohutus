# 3. tund: Veebiriskid ja tehisaru

## 1. Õpieesmärk ja õpitulemused

**Õpieesmärk:** Kujundada õpilases oskus tunda ära kaasaegseid veebiriske, eriti sotsiaalset manipulatsiooni, õngitsusrünnakuid, petuskeeme ja küberkiusamist, ning mõista, kuidas tehisaru muudab need rünnakud veenvamaks ja raskemini tuvastatavaks.

**Õpitulemused:**
* **Teadmised:** Õpilane teab peamisi veebiohte, sealhulgas õngitsuslehti, petukõnesid, investeerimispettusi ja küberkiusamist, ning selgitab, kuidas tehisaru aitab petturitel luua keeleliselt veatuid sõnumeid ja võltsitud heli või videot.
* **Oskused:** Õpilane oskab lugeda domeeninime ülesehitust paremalt vasakule, kontrollida lingi ehtsust, tuvastada õngitsuslehe tehnilisi ja sisulisi ohumärke ning jäädvustada küberkiusamise korral korrektsed tõendid.
* **Hoiakud:** Õpilane suhtub kriitiliselt ootamatutesse ja kiirustama sundivatesse pakkumistesse ning mõistab, et ka hea tehnilise taibuga inimene võib sattuda sotsiaalse manipulatsiooni ohvriks.

## 2. Kohandamine õppija koolipäeva

Tund toimub informaatikaklassis ja on jagatud neljaks lühikeseks etapiks:
1. **Õpetaja suuline sissejuhatus (5 min):** Võrdlus vana ja tänapäevase pettuse vahel.
2. **Teooria ja mõisted (10 min):** Lühike ülevaade veebiriskidest, domeeninime ülesehitusest, tehisaru rollist ja tõendite kogumisest.
3. **Praktiline osa (25 min):** Iseseisev töö arvutis, kus õpilane analüüsib nii ajaloolist `hanza.net` õngitsusnäidet kui ka tänapäevast tehisaruga võimendatud pettuse stsenaariumi.
4. **Esitamine ja kokkuvõte (5 min):** Vastuste esitamine õpetajale.

## 3. Teoreetiline osa

### Põhimõisted, nimed ja lühendid
* **Õngitsus** – pettus, mille käigus jäljendab kurjategija usaldusväärset asutust või isikut, et meelitada ohvrilt välja paroole, pangakoode või muid andmeid.
* **Sotsiaalne manipulatsioon** – inimeste psühholoogiline mõjutamine, näiteks kiirustamine, hirmutamine või liiga hea pakkumisega meelitamine, et panna ohver tegutsema enne mõtlemist.
* **Küberkiusamine** – korduv ja tahtlik kahju tekitamine digivahendite kaudu, näiteks solvavate sõnumite saatmine, kellegi nimel libakonto tegemine või piinliku info levitamine ilma loata.
* **Domeeninimi** – veebiaadressi põhiosa, mis näitab, kellele leht tegelikult kuulub.
* **Koodirepositoorium** – veebipõhine projektikaust, näiteks GitHubis, kus programmeerijad hoiavad oma lähtekoodi ja jälgivad selle muudatuste ajalugu.
* **Räsikontroll** – faili digitaalse sõrmejälje ehk räsi võrdlemine tootja antud koodiga, et veenduda, kas allalaaditud fail on rikkumata ja muutmata.
* **RIA** – Riigi Infosüsteemi Amet, kes haldab Eestis küberturvalisuse infoportaali ITVaatlik.
* **CERT-EE** – RIA küberintsidentide käsitlemise osakond, kellele saab teatada petulehtedest ja küberrünnakutest.

### Veebiriskid ja kuidas tehisaru neid muudab

Veebiriskid ei tähenda ainult arvutiviirusi, vaid üha sagedamini just inimese usalduse kuritarvitamist. Riigi Infosüsteemi Ameti portaali ITVaatlik andmetel levivad õngitsused kõigi digikanalite kaudu, alates e-kirjadest ja sõnumitest kuni sotsiaalmeedia reklaamide ja telefonikõnedeni.

* **Varem:** Vanemad õngitsuskirjad ja võltslehed olid sageli vigases eesti keeles, absurdsete põhjendustega ning kergesti läbinähtavad.
* **Täna tehisaru ajastul:** Tehisaru võimaldab petturitel genereerida sekunditega veatut eesti keelt, jäljendada tuttavate või asutuste suhtlusstiili ning luua võltsitud uudiseid ja investeerimisreklaame. Lisaks suudab sihitud õngitsus kasutada sinu avalikku infot sotsiaalmeediast või koodirepositooriumist, et kiri näiks täpselt sulle mõeldud.

### Kuidas on domeeninimi üles ehitatud?

Domeeninime loetakse **paremalt vasakule**. Kõige parempoolsem osa tähistab **tippdomeeni**, selle ees on omaniku registreeritud **põhidomeen** ning kõige vasakul võib asuda **alamdomeen**. Petturid kasutavad sageli ära seda, et inimesed loevad aadressi vasakult paremale.

| Näide | Protokoll | Alamdomeen | Põhidomeen | Tippdomeen | Alamleht | Tegelik omanik |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Üldine näide | `https://` | `abi` | `eesti` | `.ee` | `/kontakt` | `eesti.ee` |
| **Õige panga aadress** | `https://` | `www` | `minupank` | `.ee` | — | `minupank.ee` |
| **Võltsaadress** | `https://` | `minupank.ee` | `turvakontroll` | `.naidis` | — | `turvakontroll.naidis` |

Teises näites on päris omanik `minupank.ee`. Kolmandas näites on pettur lisanud `minupank.ee` lihtsalt alamdomeeniks, samas kui lehe tegelik omanik on hoopis `turvakontroll.naidis`.

### Küberkiusamine ja küberjuhtumi tõendite kogumine

Veebiohtude hulka kuulub ka küberkiusamine. Portaali Targalt Internetis juhiste järgi on kõige olulisem esimese sammuna tegevus peatada, kiusaja blokeerida ning **koguda tõendid enne sisu kustutamist**. Korrektsel ekraanipildil peavad olema nähtavad kasutajakonto nimi, keskkond, täpne kuupäev ja kellaaeg ning postituse või sõnumi sisu.

### Lisalugemine
* **RIA ITVaatlik – Õngitsused ja levinud pettused:** [itvaatlik.ee/levinud-pettused/ongitsused/](https://www.itvaatlik.ee/levinud-pettused/ongitsused/)
* **Targalt Internetis – Küberkiusamine ja tõendite võtmine:** [noor.targaltinternetis.ee/kuber-kiusamine/](https://noor.targaltinternetis.ee/kuber-kiusamine/)
* **Zone.ee – Mis on domeen?** [zone.ee/help/kb/domeen/](https://www.zone.ee/help/kb/domeen/)
* **Wikimedia Commons – Veebiaadressi ülesehituse joonis:** [commons.wikimedia.org/wiki/File:Anatomy-of-a-URL.jpg](https://commons.wikimedia.org/wiki/File:Anatomy-of-a-URL.jpg)

## 4. Praktiline osa

> **Märkus õpilasele:** Kui jääd mõne ülesande või tehnilise sammu juures hätta, anna julgelt märku ja küsi õpetajalt abi — õpetaja tuleb sinu juurde ja aitab edasi.

### Ülesanne 1: Ajaloolise õngitsusnäite tehniline ja sisuline analüüs

**Eesmärk:** Õpi märkama õngitsuslehe põhitunnuseid vanema paroodia- ja petunäite põhjal ning võrdle seda tänapäeva ohtudega.

**Tööjuhend:**
1. **Kohustuslik link:** Ava brauseris arhiveeritud näidisleht (`hanza.net` paroodialeht, mis on lisatud kursuse allikatesse). Leht on turvaline arhiivikoopia 2003. aastast, kuid ära sisesta sinna ühtegi päris andmeid.
2. Uuri lehe veebiaadressi ja teksti sisu ning vasta lühidalt neljale küsimusele:
   * Milline on lehe tegelik domeen ja miks peaks see kohe kahtlust äratama?
   * Too lehe tekstist välja vähemalt kaks keelelist või tehnilist absurdsust, mis reedavad kohe, et tegu pole päris pangaga.
   * Millise psühholoogilise võttega üritatakse lehe lõpus kasutajat andmeid saatma panna?
   * Kuidas muutuks see sama petusõnum ohtlikumaks, kui tänapäevane pettur laseks selle ümber kirjutada tehisarul?

### Ülesanne 2: Kaasaegsed veebiriskid ja õige tegutsemine

**Eesmärk:** Oska eristada turvalist suhtlust veebipettusest ning tunne õigeid samme küberjuhtumi korral.

**Tööjuhend:**
1. Loe läbi allolevad kolm olukorda. Kirjuta iga olukorra juurde ühe või kahe lausega, kas olukord on **ohutu**, **kahtlane pettus** või **küberkiusamine**, ja põhjenda, mida sa selles olukorras teeksid:
   * **Olukord A:** Saad Discordis tuttava mängukaaslase kontolt veatu eestikeelse sõnumi lingiga, kus palutakse sul kiiresti sisse logida uuele turniirilehele oma Steami või Microsofti parooliga, muidu kaotad tiimi koha.
   * **Olukord B:** Klassivend avab koolis sinu lukustamata arvutis sinu sõnumirakenduse, teeb kuvatõmmise eravestlusest ja jagab seda teiste naeruvääristamiseks avalikus grupis.
   * **Olukord C:** Tahad alla laadida uut koodiredaktori pistikprogrammi. Enne paigaldamist kontrollid ametlikult kodulehelt arendaja nime, GitHubi projekti ajalugu ja faili räsikontrolli ning ei ava kahtlaseid reklaamilinke.
2. **Esitamine:** Salvesta nii 1. kui ka 2. ülesande vastused tekstifailina või kirjuta otse õpetaja määratud keskkonda ja esita tunni lõpus.

## 5. Õppemeetodid ja põhjendus

* **Meetodid:** Juhtumianalüüs, võrdlev analüüs ja iseseisev uurimuslik töö arvutis.
* **Põhjendus:** Kuna 9. klassi tehnoloogiahuviline õpilane peab klassikalisi hoiatuslugusid sageli igavaks, pakub 2003. aasta `hanza.net` arhiivileht talle humoorikat ja äratuntavat kontrasti. See aitab tal mõista, miks tehniline kirjaoskus üksi ei kaitse, kui tehisaru võtab üle keelelise ja visuaalse usutavuse. Teine ülesanne sisaldab nii Discordi õngitsuse, küberkiusamise kui ka turvalise tarkvarakontrolli näidet.

## 6. Õpetaja taustamaterjalid, viited ja kohandamine

| Allikas | Kuidas materjali kasutati ja kohandati? |
| :--- | :--- |
| **Arhiveeritud leht `hanza.net`** (2003. aasta veebiarhiivi näidis) | Kasutati õngitsuslehe ja absurdsete tehniliste ettekäänete näitena, mida õpilane analüüsib nii domeeni kui ka tehisaru ajastu võrdluse kaudu. |
| **RIA ITVaatlik „Õngitsused“** ([itvaatlik.ee/levinud-pettused/ongitsused/](https://www.itvaatlik.ee/levinud-pettused/ongitsused/)) | Aluseks võeti õngitsuste ja sihitud rünnakute selgitused ning CERT-EE-le teatamise põhimõtted; näited kohandati mängu- ja Discordi keskkonda. |
| **Targalt Internetis „Küberkiusamine“** ([noor.targaltinternetis.ee/kuber-kiusamine/](https://noor.targaltinternetis.ee/kuber-kiusamine/)) | Kasutati küberkiusamise tunnuste ja korrektse tõendite fikseerimise juhiste kirjeldamiseks. |
| **Zone.ee ja Nordwebi domeenijuhendid** ([zone.ee/help/kb/domeen/](https://www.zone.ee/help/kb/domeen/)) | Kasutati domeeninime paremalt vasakule lugemise ja alamdomeenide skeemi selgitamisel. |

## 7. Hindamine

* **Arvestatud:** Õpilane on esitanud läbimõeldud vastused kõigile neljale `hanza.net` analüüsiküsimusele ning hinnanud korrektselt ja põhjendatult kõiki kolme teise ülesande olukorda.
* **Mittearvestatud:** Ülesanded on esitamata või vastused on antud ilma selgituseta.

## 8. Kuidas õpitu aitab õpilast päriselus?

Õpilane oskab enne lingile vajutamist või faili allalaadimist kontrollida domeeni ja allika usaldusväärsust ega lange kiirustamist nõudvate tehisarupõhiste pettuste ohvriks. Samuti teab ta, kuidas küberkiusamise või andmevarguse katse korral säilitada tõendid ja kelle poole abi saamiseks pöörduda.
