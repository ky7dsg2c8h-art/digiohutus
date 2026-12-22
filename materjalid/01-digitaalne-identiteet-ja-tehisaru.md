# 1. tund: Digitaalne identiteet ja tehisaru

## 1. Õpieesmärk ja õpitulemused

**Õpieesmärk:** Kujundada õpilases teadlikkus digitaalse identiteedi ja digitaalse jalajälje tehnilisest olemusest ning õpetada hindama tehisaru kasutamisega seotud andmelekke-, süvavõltsingu- ja õigusriske.

**Õpitulemused:**
* **Teadmised:** Õpilane selgitab aktiivse ja passiivse digitaalse jalajälje erinevust, mõistab isikuandmete ja delikaatsete isikuandmete olemust ning tunneb tehisaru läbipaistvuse nõudeid ja hallutsineerimise riski.
* **Oskused:** Õpilane oskab analüüsida avalikest allikatest enda või näidiskonto kohta leitavat infot, tuvastada pildifailide metaandmeid ning hinnata, milliseid andmeid ja koodi tohib pilvepõhisesse tehisaru mudelisse sisestada.
* **Hoiakud:** Õpilane suhtub kriitiliselt tehisaru loodud sisusse ja enda avaldatud andmetesse ning väärtustab vastutustundlikku käitumist nii sotsiaalmeedias kui ka oma tehnilistes projektides.

## 2. Kohandamine õppija koolipäeva

Tund toimub informaatikaklassis ja on jagatud neljaks lühikeseks etapiks, et hoida õpilase tähelepanu ja vältida pikka passiivset kuulamist:
1. **Õpetaja suuline sissejuhatus (5 min):** Kiire arutlusküsimus selle kohta, mida võõras inimene või tulevane tööandja suudab õpilase kohta internetist kolme minutiga leida.
2. **Teooria ja mõisted (10 min):** Lühike ja tehnilise fookusega ülevaade digitaalsest jalajäljest, metaandmetest ja tehisarust.
3. **Praktiline osa (25 min):** Iseseisev töö klassiarvutis, kus õpilane uurib oma kasutajanime avalikku jälge, kontrollib foto metaandmeid ja hindab tehisaru andmelekke stsenaariume.
4. **Esitamine ja kokkuvõte (5 min):** Vastuste esitamine õpetajale.

## 3. Teoreetiline osa

### Põhimõisted, nimed ja lühendid
* **Digitaalne identiteet** – isiku reaalse identiteedi peegeldus internetis või interneti tarbeks kujundatud kuvand, näiteks GitHubi profiil, Discordi konto, mängukontod või riiklik eID.
* **Aktiivne digitaalne jalajälg** – teave, mille sa ise teadlikult internetti lisad, näiteks postitused, kommentaarid, pildid ja avalikud koodiprojektid.
* **Passiivne digitaalne jalajälg** – teave, mis tekib ilma sinu otsese sekkumiseta, näiteks IP-aadressid, küpsised, seadme tehnilised andmed ja teiste inimeste postitatud pildid sinust.
* **Metaandmed ehk EXIF** – faili sisse peidetud tehniline lisainfo, näiteks pildi tegemise kuupäev, kaamera või telefoni mudel ja mõnikord ka täpsed GPS-koordinaadid.
* **OSINT** – avalikest allikatest pärit teabe kogumine ja analüüsimine, näiteks otsingumootorite ja avalike profiilide kaudu.
* **GDPR** – Euroopa Liidu isikuandmete kaitse üldmäärus, mis annab sulle õiguse teada, milliseid andmeid sinu kohta kogutakse, ning nõuda mittevajalike andmete kustutamist.
* **Tehisaru hallutsineerimine** – olukord, kus keelemudel esitab enesekindlalt täiesti valeinfot või väljamõeldud fakte ja allikaid.
* **Süvavõltsing** – tehisaru abil loodud või muudetud pilt, video või heli, mis jätab mulje, nagu oleks päris inimene öelnud või teinud midagi, mida tegelikult ei toimunud.
* **API-võti ja `.env` fail** – salajane ligipääsukood ning seadistusfail, millega programmid ja serverid ühenduvad väliste teenuste või andmebaasidega.

### Digitaalne identiteet ja jalajälg

Sinu digitaalne identiteet koosneb kõigist kontodest, kasutajanimedest ja jälgedest, mis sinust internetti jäävad. Isegi kui sa ei postita sotsiaalmeediasse iga päev, tekib passiivne jälg veebilehtede külastamisel, foorumites osalemisel ja avalike koodiprojektide üleslaadimisel. Lisaks sisaldavad nutitelefoniga tehtud fotod sageli EXIF-metaandmeid, mis võivad avaldada pildistamise täpse asukoha ja kellaaja, kui sa neid enne jagamist ei eemalda.

### Tehisaru roll, andmelekked ja uued reeglid

* **Kuidas keelemudel töötab?** Juturobotid, nagu ChatGPT, Copilot ja Gemini, on statistilised mudelid, mis ennustavad järgmist tõenäolist sõna, mitte ei mõtle ega kontrolli tõde. Seetõttu võivad nad koodi või faktide küsimisel hallutsineerida ning välja mõelda olematuid käske või allikaid.
* **Andmete lekkimine tehisarusse:** Avalikesse pilvepõhistesse tehisaru tööriistadesse sisestatud tekst võidakse salvestada ja kasutada mudeli edasiseks treenimiseks. Kui sisestad sinna oma koduserveri `.env` faili, API-võtmed, paroolid või isikuandmed, kaotad nende üle kontrolli. Tundliku koodi puhul tuleb kasutada ajutist vestlust, lülitada treeningu lubamine välja või kasutada lokaalset mudelit.
* **Süvavõltsingud ja läbipaistvuse nõuded:** Tehisaru abil saab juba vähese avaliku materjali põhjal kloonida häält ja luua realistlikke võltsvideoid. Alates 2. augustist 2026 kehtivad Euroopa Liidus uued tehisaru läbipaistvuse nõuded, mille järgi peab tehisaru loodud tekst, pilt, heli või süvavõltsing olema selgelt märgistatud ning kasutaja peab teadma, kui ta suhtleb masinaga.
* **Eesti vaade AI-agentidele:** Riik arendab ka tehisaru agentidele seotud digitaalset identiteeti, et tulevikus saaksid e-teenused aru, kas toimingut teeb inimene ise või tema volitatud digitaalne abiline.

### Lisalugemine
* **TLÜ Digitaru – Andmed ja identiteet:** [web.htk.tlu.ee/digitaru/kyberkaitse/chapter/andmed-ja-identiteet/](https://web.htk.tlu.ee/digitaru/kyberkaitse/chapter/andmed-ja-identiteet/)
* **RIA ITVaatlik – Tehisintellekti kasutamine:** [itvaatlik.ee/tehisintellekti-ti-kasutamine/](https://www.itvaatlik.ee/tehisintellekti-ti-kasutamine/)
* **Targalt Internetis – Uued tehisaru läbipaistvuse nõuded:** [targaltinternetis.ee/uudised/2026/08/2-augustil-hakkasid-kehtima-uued-tehisaru-labipaistvuse-nouded-mis-aitavad-eristada-inimese-ja-masina-loodud-sisu/](https://www.targaltinternetis.ee/uudised/2026/08/2-augustil-hakkasid-kehtima-uued-tehisaru-labipaistvuse-nouded-mis-aitavad-eristada-inimese-ja-masina-loodud-sisu/)
* **Euroopa Noored – Deepfake ehk süvavõltsingud:** [euroopanoored.eu/mihus/deepfake-ehk-suvavoltsingud/](https://euroopanoored.eu/mihus/deepfake-ehk-suvavoltsingud/)

## 4. Praktiline osa

> **Märkus õpilasele:** Kui jääd mõne ülesande või tehnilise sammu juures hätta, anna julgelt märku ja küsi õpetajalt abi — õpetaja tuleb sinu juurde ja aitab edasi.

### Ülesanne 1: Digitaalse jalajälje ja metaandmete kontroll

**Eesmärk:** Uuri, millist infot on võimalik avalikult leida sinu kasutajanime ja pildifailide metaandmete kaudu.

**Tööjuhend:**
1. Ava otsingumootor ja otsi oma enimkasutatavat kasutajanime, mida kasutad näiteks mängudes, foorumites või GitHubis. Pane kirja, mida võõras inimene sinu kohta kolme minutiga teada saab.
2. Vali üks enda tehtud foto või õpetaja antud näidisfoto. Tee failil paremklõps, vali **Atribuudid** ehk **Properties** ja ava vaheleht **Üksikasjad** ehk **Details**.
3. Kontrolli, kas faili metaandmetes on näha seadme mudel, pildistamise kuupäev või GPS-koordinaadid.
4. Kirjuta kahe või kolme lausega, millise ühe konkreetse sammu saad kohe teha, et vähendada oma passiivset jalajälge või peita tundlikke metaandmeid.

### Ülesanne 2: Andmeleke tehisarus ja süvavõltsingu tunnused

**Eesmärk:** Hinda, millal on pilvepõhise tehisaru kasutamine turvaline ja millal kaasneb sellega andmelekke või ebaseadusliku sisu risk.

**Tööjuhend:**
1. Loe läbi allolevad neli olukorda. Kirjuta iga olukorra juurde ühe lausega, kas info sisestamine avalikku juturobotisse on **lubatud**, **riskantne** või **keelatud**, ja põhjenda miks:
   * **Olukord A:** Kopeerid tehisarusse oma koduserveri Pythoni skripti koos `.env` failiga, kus on API-võti ja andmebaasi parool, et leida süntaksiviga.
   * **Olukord B:** Palud tehisarul selgitada avalikku veateadet, eemaldades eelnevalt kõik isiklikud IP-aadressid, failiteed ja kasutajanimed.
   * **Olukord C:** Laed tehisarusse üles klassikaaslase pildi ja lood temast ilma loata naljaka süvavõltsitud video.
   * **Olukord D:** Annad tehisarule oma eesnime, kooli nime ja koduse aadressi, et ta kirjutaks sulle praktikale kandideerimise kirja.
2. Pane kirja üks visuaalne või sisuline tunnus, mille järgi saab kahtlustada, et pilt või video on tehisaru loodud või et juturoboti vastus sisaldab hallutsineerimist.
3. **Esitamine:** Koonda mõlema ülesande vastused ühte tekstifaili või õpetaja määratud keskkonna vastusekasti ja esita tunni lõpus.

## 5. Õppemeetodid ja põhjendus

* **Meetodid:** Lühiloeng, uurimuslik õpe avalike allikate ja failidega ning juhtumianalüüs.
* **Põhjendus:** Õpilasel on raskendatud pikk keskendumine, mistõttu on teooria jagatud lühikesteks plokkideks ning seotud kohe praktilise katsetamisega arvutis. Tehniline fookus metaandmetele, `.env` failidele ja tehisaru mudelite tööpõhimõttele haakub tema serveri- ja programmeerimishuviga ning õpetab samas digieetikat ja seadusandlust.

## 6. Õpetaja taustamaterjalid, viited ja kohandamine

| Allikas | Kuidas materjali kasutati ja kohandati? |
| :--- | :--- |
| **TLÜ Digitaru „Andmed ja identiteet“** ([web.htk.tlu.ee/digitaru/kyberkaitse/chapter/andmed-ja-identiteet/](https://web.htk.tlu.ee/digitaru/kyberkaitse/chapter/andmed-ja-identiteet/)) | Originaalis olevad rühmatööd kohandati individuaalseks kasutajanime otsingu ja EXIF-metaandmete kontrolliks. |
| **RIA ITVaatlik „Tehisintellekti kasutamine“** ([itvaatlik.ee/tehisintellekti-ti-kasutamine/](https://www.itvaatlik.ee/tehisintellekti-ti-kasutamine/)) | Täiendati tavaelu näiteid tehnoloogiahuvilisele õpilasele omaste näidetega, nagu API-võtmed, Pythoni kood ja koduserveri seadistusfailid. |
| **Targalt Internetis „Uued tehisaru läbipaistvuse nõuded“** ([targaltinternetis.ee](https://www.targaltinternetis.ee/uudised/2026/08/2-augustil-hakkasid-kehtima-uued-tehisaru-labipaistvuse-nouded-mis-aitavad-eristada-inimese-ja-masina-loodud-sisu/)) | Lisati 2026. aasta augustis jõustunud Euroopa Liidu märgistamise reeglid. |
| **MKM „Eesti loob AI-agentidele turvalise digitaalse identiteedi“** ([mkm.ee/uudised/eesti-loob-ai-agentidele-turvalise-digitaalse-identiteedi](https://www.mkm.ee/uudised/eesti-loob-ai-agentidele-turvalise-digitaalse-identiteedi)) | Kasutati Eesti digiidentiteedi tulevikusuuna lühitutvustuseks. |

## 7. Hindamine

* **Arvestatud:** Õpilane on esitanud vähemalt ühe leiu oma digitaalse jalajälje või metaandmete kontrollist, hinnanud korrektselt ja põhjendatult vähemalt kolme olukorda neljast ning toonud välja ühe süvavõltsingu või hallutsineerimise tunnuse.
* **Mittearvestatud:** Ülesanded on esitamata või vastused on esitatud ilma põhjenduseta.

## 8. Kuidas õpitu aitab õpilast päriselus?

Õpilane oskab enne avaliku koodi või tehisaru tööriistade kasutamist kontrollida, et ta ei lekitaks tundlikke andmeid ega paroole. Samuti mõistab ta, kuidas pildid ja failid kannavad varjatud metaandmeid ning millised seadusest tulenevad reeglid kehtivad tehisaru loodud sisule.
