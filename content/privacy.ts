/**
 * Adatvédelmi tájékoztató – favo.hu weboldal (HU + EN).
 * Adatkezelő: AVEON INVEST Kft. A szövegben {email} és {phone} a tartalomkezelő Beállításaiból töltődik.
 * Linkek: [szöveg](url). Ha új mérőeszköz, hírlevél-szolgáltató vagy adatfeldolgozó kerül az oldalra,
 * ezt a fájlt is frissíteni kell (és az UPDATED dátumot).
 */
import type { Lang } from "@/lib/i18n";

export type Row = { label: string; value: string };
export type Block =
  | { kind: "p"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "facts"; rows: Row[] }
  | { kind: "purpose"; title: string; rows: Row[] }
  | { kind: "table"; head: string[]; rows: string[][] }
  | { kind: "note"; text: string };
export type Section = { id: string; title: string; blocks: Block[] };
export type PrivacyDoc = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  subtitle: string;
  effective: string;
  tocTitle: string;
  backHome: string;
  translationNote?: string;
  intro: string[];
  sections: Section[];
};

const CONTROLLER = {
  name: "AVEON INVEST Befektetési és Ingatlanforgalmazó Korlátolt Felelősségű Társaság (AVEON INVEST Kft.)",
  seat: "8000 Székesfehérvár, Szabadságharcos utca 40.",
  reg: "07-09-028687",
  tax: "26248950-2-07",
};

const NAIH_HU =
  "Nemzeti Adatvédelmi és Információszabadság Hatóság (NAIH) – cím: 1055 Budapest, Falk Miksa utca 9–11.; postacím: 1363 Budapest, Pf. 9.; telefon: +36 1 391 1400; e-mail: [ugyfelszolgalat@naih.hu](mailto:ugyfelszolgalat@naih.hu); honlap: [www.naih.hu](https://www.naih.hu)";
const NAIH_EN =
  "Hungarian National Authority for Data Protection and Freedom of Information (NAIH) – address: Falk Miksa utca 9–11, 1055 Budapest, Hungary; postal address: 1363 Budapest, Pf. 9.; phone: +36 1 391 1400; email: [ugyfelszolgalat@naih.hu](mailto:ugyfelszolgalat@naih.hu); website: [www.naih.hu](https://www.naih.hu)";

const hu: PrivacyDoc = {
  metaTitle: "Adatvédelmi tájékoztató – FAVO",
  metaDescription: "Milyen adatokat kezel a favo.hu weboldal, miért, mennyi ideig, kik férnek hozzá, és milyen jogaid vannak.",
  title: "Adatvédelmi tájékoztató",
  subtitle: "a favo.hu weboldal látogatóinak",
  effective: "Hatályos: 2026. december 14-től",
  tocTitle: "Tartalom",
  backHome: "Vissza a főoldalra",
  intro: [
    "Ebben a tájékoztatóban leírjuk, milyen személyes adataidat kezeljük, amikor a favo.hu weboldalt használod, miért és mennyi ideig, kik férhetnek hozzájuk, és milyen jogaid vannak.",
    "A tájékoztató az Európai Unió általános adatvédelmi rendelete (GDPR, (EU) 2016/679 rendelet), az információs önrendelkezési jogról és az információszabadságról szóló 2011. évi CXII. törvény (Infotv.) és az elektronikus hírközlésről szóló 2003. évi C. törvény (Eht.) alapján készült. A FAVO mobilalkalmazás adatkezeléséről külön tájékoztató szól, amely az alkalmazásban érhető el.",
  ],
  sections: [
    {
      id: "adatkezelo",
      title: "1. Ki kezeli az adataidat?",
      blocks: [
        {
          kind: "facts",
          rows: [
            { label: "Adatkezelő", value: CONTROLLER.name },
            { label: "Székhely", value: CONTROLLER.seat },
            { label: "Cégjegyzékszám", value: CONTROLLER.reg },
            { label: "Adószám", value: CONTROLLER.tax },
            { label: "E-mail", value: "[{email}](mailto:{email})" },
            { label: "Telefon", value: "{phone}" },
            { label: "Weboldal", value: "[www.favo.hu](https://www.favo.hu)" },
          ],
        },
        {
          kind: "p",
          text: "A tájékoztatóban a „mi” és a „FAVO” az AVEON INVEST Kft.-t jelenti. Adatvédelmi tisztviselő kinevezésére nem vagyunk kötelesek, ezért nem neveztünk ki; adatvédelmi kérdésben a fenti e-mail-címen érsz el minket.",
        },
      ],
    },
    {
      id: "adatkezelesek",
      title: "2. Milyen adatokat kezelünk, és miért?",
      blocks: [
        {
          kind: "purpose",
          title: "2.1. A weboldal megjelenítése és biztonsága",
          rows: [
            { label: "Cél", value: "A weboldal kiszolgálása, a hibák felderítése és a visszaélések (például túlterheléses támadás) kivédése." },
            { label: "Adatok", value: "IP-cím, a kérés időpontja, a megnyitott oldal címe, a böngésző és az eszköz típusa, a hivatkozó oldal." },
            { label: "Jogalap", value: "Jogos érdekünk az oldal biztonságos és stabil működtetéséhez (GDPR 6. cikk (1) bekezdés f) pont)." },
            { label: "Megőrzés", value: "A tárhelyszolgáltató naplózási szabályai szerint, rövid ideig. Ezeket az adatokat nem kapcsoljuk össze más adattal, és nem használjuk a látogatók azonosítására." },
            { label: "Ki fér hozzá", value: "Vercel Inc. (tárhelyszolgáltató, adatfeldolgozó)." },
          ],
        },
        {
          kind: "purpose",
          title: "2.2. Szükséges sütik",
          rows: [
            { label: "Cél", value: "A süti-döntésed megjegyzése, valamint – amíg az oldal fejlesztés alatt áll – a jelszóval védett előnézetbe való belépés megjegyzése." },
            { label: "Adatok", value: "A süti tartalma: a választott süti-kategóriák, a döntés időpontja és egy véletlenszerű azonosító, illetve a belépést igazoló kód." },
            { label: "Jogalap", value: "Jogos érdekünk (GDPR 6. cikk (1) bekezdés f) pont). Ezekhez a sütikhez az Eht. 155. § (4) bekezdése szerint nem kell hozzájárulás, mert nélkülük az általad kért szolgáltatás nem nyújtható." },
            { label: "Megőrzés", value: "Lásd a sütik listáját (4. pont)." },
          ],
        },
        {
          kind: "purpose",
          title: "2.3. Látogatottságmérés (statisztikai sütik)",
          rows: [
            { label: "Cél", value: "Megérteni, hogyan használják a látogatók az oldalt (például honnan érkeznek, melyik részt nézik meg), hogy jobbá tegyük." },
            { label: "Adatok", value: "Sütiazonosítók, az eszköz és a böngésző adatai, a megtekintett oldalak és a rajtuk végzett műveletek (például kattintás a várólista-gombra), a hivatkozó oldal, a hozzávetőleges földrajzi hely (ország, város szintjén). A Google Analytics az IP-címet nem tárolja." },
            { label: "Jogalap", value: "A hozzájárulásod (GDPR 6. cikk (1) bekezdés a) pont; Eht. 155. § (4) bekezdés). Hozzájárulás nélkül ezek a sütik nem jönnek létre." },
            { label: "Megőrzés", value: "A sütik 2 évig élnek; a Google Analytics a mérési adatokat legfeljebb 14 hónapig őrzi." },
            { label: "Ki fér hozzá", value: "Google Ireland Limited (Google Tag Manager, Google Analytics 4; adatfeldolgozó)." },
          ],
        },
        {
          kind: "purpose",
          title: "2.4. Hirdetések mérése és célzása (marketing sütik)",
          rows: [
            { label: "Cél", value: "Lemérni, hogy a FAVO-hirdetésekből (Facebook, Instagram, Google) hányan érkeznek az oldalra és jelentkeznek a várólistára, és hogy a hirdetéseinket azoknak mutassuk, akiket érdekelhetnek." },
            { label: "Adatok", value: "Sütiazonosítók, a megtekintett oldalak és események (például várólista-kattintás), IP-cím, böngésző- és eszközadatok, a hirdetésre kattintás azonosítója." },
            { label: "Jogalap", value: "A hozzájárulásod (GDPR 6. cikk (1) bekezdés a) pont; Eht. 155. § (4) bekezdés). Hozzájárulás nélkül ezek a sütik nem jönnek létre." },
            { label: "Megőrzés", value: "A sütik legfeljebb 90 napig élnek (lásd 4. pont); a hirdetési partnerek a saját szabályaik szerint őrzik az adatokat." },
            { label: "Ki fér hozzá", value: "Meta Platforms Ireland Limited (Meta Pixel) és Google Ireland Limited (Google Ads)." },
            { label: "Partnerek szerepe", value: "A Meta Pixel esetében az adatok gyűjtése és továbbítása tekintetében a Metával közös adatkezelők vagyunk; a Meta a kapott adatokat önálló adatkezelőként a saját céljaira is felhasználja (például hirdetései személyre szabására). A Google a Google Ads adatait szintén kezelheti önálló adatkezelőként. A partnerek a hozzájárulásod alapján érdeklődési profilt alkothatnak; ez rád nézve joghatással nem jár." },
          ],
        },
        {
          kind: "purpose",
          title: "2.5. Várólista: értesítés a FAVO indulásáról",
          rows: [
            { label: "Cél", value: "Értesíteni téged, amikor a FAVO alkalmazás letölthető." },
            { label: "Adatok", value: "Az e-mail-címed, és amit a levélben magadról megadsz (például a neved)." },
            { label: "Jogalap", value: "A hozzájárulásod (GDPR 6. cikk (1) bekezdés a) pont), amelyet a jelentkező e-mail elküldésével adsz meg." },
            { label: "Megőrzés", value: "Az indulásról szóló értesítés kiküldéséig, de legfeljebb a jelentkezéstől számított 2 évig, vagy amíg vissza nem vonod a hozzájárulásodat (ehhez elég egy válasz e-mail)." },
            { label: "Ki fér hozzá", value: "Sybell Informatika Kft. (e-mail-szolgáltatás, adatfeldolgozó)." },
          ],
        },
        {
          kind: "purpose",
          title: "2.6. Kapcsolatfelvétel",
          rows: [
            { label: "Cél", value: "A kérdéseid megválaszolása e-mailben vagy telefonon." },
            { label: "Adatok", value: "A neved, az e-mail-címed vagy a telefonszámod, és az üzeneted tartalma." },
            { label: "Jogalap", value: "Jogos érdekünk a megkeresések megválaszolásához (GDPR 6. cikk (1) bekezdés f) pont)." },
            { label: "Megőrzés", value: "Az ügy lezárását követő 1 évig, hogy egy későbbi kérdésnél vissza tudjunk nézni." },
            { label: "Ki fér hozzá", value: "Sybell Informatika Kft. (e-mail-szolgáltatás, adatfeldolgozó)." },
          ],
        },
        {
          kind: "note",
          text: "Ahol a jogalap a jogos érdekünk, ott az érdekmérlegelés eredményét kérésre megküldjük, és bármikor tiltakozhatsz az adatkezelés ellen (6. pont). Hozzájárulás nélkül a Google-címkék a Google Consent Mode szerint sütit nem használnak, és csak azonosítót nem tartalmazó jelzéseket küldhetnek (például hogy történt-e oldalmegtekintés), amelyekből a Google összesített statisztikát becsül.",
        },
      ],
    },
    {
      id: "partnerek",
      title: "3. Kik férnek hozzá az adataidhoz?",
      blocks: [
        {
          kind: "p",
          text: "Az adataidat nem adjuk el. Csak az alábbi partnereink férnek hozzájuk, kizárólag a 2. pontban leírt célokra; az adatfeldolgozók a mi utasításunk szerint, szerződéses titoktartás mellett dolgoznak. Hatóságnak vagy bíróságnak csak jogszabály alapján adunk át adatot.",
        },
        {
          kind: "table",
          head: ["Partner", "Cím", "Szerep"],
          rows: [
            ["Vercel Inc.", "440 N Barranca Ave #4133, Covina, CA 91723, USA", "Tárhelyszolgáltatás: a weboldal kiszolgálása (adatfeldolgozó)"],
            ["Sybell Informatika Kft. (Cg. 01-09-293034)", "1138 Budapest, Tomori utca 34. 2. em.", "E-mail-szolgáltatás, domain és DNS (adatfeldolgozó)"],
            ["Google Ireland Limited", "Gordon House, Barrow Street, Dublin 4, Írország", "Google Tag Manager, Google Analytics 4, Google Ads"],
            ["Meta Platforms Ireland Limited", "Merrion Road, Dublin 4, D04 X2K5, Írország", "Meta Pixel (közös adatkezelés az adatgyűjtés és -továbbítás tekintetében)"],
          ],
        },
        {
          kind: "p",
          text: "Adattovábbítás az Európai Gazdasági Térségen kívülre: a Vercel Inc., valamint a Google és a Meta amerikai anyavállalata (Google LLC, Meta Platforms, Inc.) az Egyesült Államokban is kezelhet adatokat. Ezek a vállalatok csatlakoztak az EU–USA adatvédelmi keretrendszerhez (Data Privacy Framework), amelyről az Európai Bizottság 2023. július 10-én megfelelőségi határozatot fogadott el; ahol ez nem alkalmazható, az Európai Bizottság általános szerződési feltételei biztosítják a megfelelő védelmet.",
        },
      ],
    },
    {
      id: "sutik",
      title: "4. Sütik",
      blocks: [
        {
          kind: "p",
          text: "A süti (cookie) kis adatfájl, amelyet a böngésződ tárol. Az első látogatáskor megjelenő sávon dönthetsz arról, hogy a szükségeseken kívül milyen sütiket engedsz. A döntésedet bármikor módosíthatod vagy visszavonhatod a lábléc „Süti-beállítások” gombjával; visszavonáskor a statisztikai és marketing sütiket töröljük. A sütiket a böngésződ beállításaiban is törölheted vagy letilthatod.",
        },
        {
          kind: "table",
          head: ["Süti", "Kategória", "Mire való", "Élettartam", "Ki helyezi el"],
          rows: [
            ["cc_cookie", "Szükséges", "A süti-döntésed tárolása", "6 hónap", "FAVO"],
            ["favo_preview", "Szükséges", "Belépés a jelszóval védett előnézetbe (csak a fejlesztés alatt)", "30 nap", "FAVO"],
            ["_ga", "Statisztikai", "A látogatók megkülönböztetése (Google Analytics)", "2 év", "Google"],
            ["_ga_<azonosító>", "Statisztikai", "A munkamenet állapotának megőrzése (Google Analytics)", "2 év", "Google"],
            ["_gcl_au", "Marketing", "Google Ads hirdetési konverziók mérése", "90 nap", "Google"],
            ["_fbp", "Marketing", "Meta-hirdetések mérése és célzása (Meta Pixel)", "90 nap", "Meta"],
          ],
        },
        {
          kind: "note",
          text: "A marketing sütik csak akkor jönnek létre, ha az adott hirdetési eszközt használjuk, és te hozzájárultál.",
        },
      ],
    },
    {
      id: "biztonsag",
      title: "5. Hogyan védjük az adataidat?",
      blocks: [
        {
          kind: "list",
          items: [
            "A weboldal kizárólag titkosított (HTTPS) kapcsolaton érhető el.",
            "Az adatokhoz csak azok férnek hozzá, akiknek a feladatukhoz szükséges.",
            "Csak olyan adatfeldolgozókkal dolgozunk, akik szerződésben vállalják a megfelelő adatbiztonsági intézkedéseket.",
            "Csak annyi adatot kezelünk, amennyi az adott célhoz szükséges, és csak a megadott ideig.",
          ],
        },
      ],
    },
    {
      id: "jogaid",
      title: "6. Milyen jogaid vannak?",
      blocks: [
        {
          kind: "list",
          items: [
            "Hozzáférés: megkérdezheted, kezeljük-e és milyen adataidat, és másolatot kérhetsz róluk (GDPR 15. cikk).",
            "Helyesbítés: kérheted a pontatlan adataid javítását (16. cikk).",
            "Törlés: kérheted az adataid törlését, ha nincs okunk tovább kezelni őket (17. cikk).",
            "Korlátozás: kérheted, hogy bizonyos esetekben csak tároljuk az adataidat, de ne használjuk őket (18. cikk).",
            "Adathordozhatóság: a hozzájárulás alapján kezelt adataidat géppel olvasható formában megkaphatod (20. cikk).",
            "Tiltakozás: a jogos érdekünkön alapuló adatkezelés ellen bármikor tiltakozhatsz (21. cikk).",
            "Hozzájárulás visszavonása: bármikor visszavonhatod, ez nem érinti a korábbi adatkezelés jogszerűségét (7. cikk (3) bekezdés).",
          ],
        },
        {
          kind: "p",
          text: "Kérésedet a [{email}](mailto:{email}) címre vagy postán a székhelyünkre küldheted. Indokolatlan késedelem nélkül, de legfeljebb egy hónapon belül válaszolunk; ezt indokolt esetben további két hónappal meghosszabbíthatjuk, erről időben tájékoztatunk. A válasz ingyenes. Ha kétségünk van a személyazonosságodat illetően, további adatot kérhetünk annak igazolására.",
        },
      ],
    },
    {
      id: "jogorvoslat",
      title: "7. Hová fordulhatsz panasszal?",
      blocks: [
        {
          kind: "p",
          text: "Ha úgy érzed, hogy megsértettük az adatvédelmi jogaidat, kérjük, először írj nekünk, hogy gyorsan rendezhessük. Emellett panaszt tehetsz a felügyeleti hatóságnál:",
        },
        { kind: "p", text: NAIH_HU },
        {
          kind: "p",
          text: "Bírósághoz is fordulhatsz; a pert a lakóhelyed vagy tartózkodási helyed szerinti törvényszék előtt is megindíthatod. Ha az Európai Unió másik tagállamában élsz, az ottani adatvédelmi hatóságnál is panaszt tehetsz.",
        },
      ],
    },
    {
      id: "egyeb",
      title: "8. Egyéb tudnivalók",
      blocks: [
        {
          kind: "list",
          items: [
            "Gyermekek: a weboldal nem 16 év alattiaknak szól. 16 év alatti személy a statisztikai és marketing sütikhez csak a szülői felügyeletet gyakorló személy hozzájárulásával járulhat hozzá (GDPR 8. cikk).",
            "Külső oldalak: az oldalon lévő hivatkozások (például alkalmazás-áruházak, közösségi oldalak) más szolgáltatókhoz vezetnek; ott az ő adatkezelési tájékoztatójuk érvényes.",
            "Változások: ha a tájékoztató változik, az új változatot itt tesszük közzé, a hatálybalépés dátumával együtt; lényeges változásról az oldalon is értesítünk.",
          ],
        },
      ],
    },
  ],
};

const en: PrivacyDoc = {
  metaTitle: "Privacy policy – FAVO",
  metaDescription: "What data the favo.hu website processes, why and for how long, who can access it, and what your rights are.",
  title: "Privacy policy",
  subtitle: "for visitors of the favo.hu website",
  effective: "Effective from 14 December 2026",
  tocTitle: "Contents",
  backHome: "Back to the home page",
  translationNote: "This is an English translation for convenience. In case of any discrepancy, the Hungarian version prevails.",
  intro: [
    "This policy explains what personal data we process when you use the favo.hu website, why and for how long, who can access it, and what your rights are.",
    "It is based on the EU General Data Protection Regulation (GDPR, Regulation (EU) 2016/679), Hungarian Act CXII of 2011 on informational self-determination and freedom of information (Infotv.) and Hungarian Act C of 2003 on electronic communications (Eht.). The FAVO mobile app has its own privacy policy, available in the app.",
  ],
  sections: [
    {
      id: "adatkezelo",
      title: "1. Who processes your data?",
      blocks: [
        {
          kind: "facts",
          rows: [
            { label: "Controller", value: CONTROLLER.name },
            { label: "Registered seat", value: "Szabadságharcos utca 40, 8000 Székesfehérvár, Hungary" },
            { label: "Company reg. no.", value: CONTROLLER.reg },
            { label: "Tax no.", value: CONTROLLER.tax },
            { label: "Email", value: "[{email}](mailto:{email})" },
            { label: "Phone", value: "{phone}" },
            { label: "Website", value: "[www.favo.hu](https://www.favo.hu)" },
          ],
        },
        {
          kind: "p",
          text: "In this policy, “we” and “FAVO” mean AVEON INVEST Kft. We are not required to appoint a data protection officer and have not appointed one; you can reach us on privacy matters at the email address above.",
        },
      ],
    },
    {
      id: "adatkezelesek",
      title: "2. What data do we process, and why?",
      blocks: [
        {
          kind: "purpose",
          title: "2.1. Serving the website and keeping it secure",
          rows: [
            { label: "Purpose", value: "Delivering the website, finding errors and preventing abuse (for example denial-of-service attacks)." },
            { label: "Data", value: "IP address, time of the request, address of the page opened, browser and device type, referring page." },
            { label: "Legal basis", value: "Our legitimate interest in running the site securely and reliably (GDPR Art. 6(1)(f))." },
            { label: "Retention", value: "For a short period under the hosting provider’s logging rules. We do not combine this data with other data or use it to identify visitors." },
            { label: "Access", value: "Vercel Inc. (hosting provider, processor)." },
          ],
        },
        {
          kind: "purpose",
          title: "2.2. Necessary cookies",
          rows: [
            { label: "Purpose", value: "Remembering your cookie choice and, while the site is under development, remembering your login to the password-protected preview." },
            { label: "Data", value: "The cookie content: your chosen cookie categories, the time of your choice and a random identifier, or the code proving your login." },
            { label: "Legal basis", value: "Our legitimate interest (GDPR Art. 6(1)(f)). Under section 155(4) of the Eht., these cookies need no consent because the service you requested cannot be provided without them." },
            { label: "Retention", value: "See the cookie list (section 4)." },
          ],
        },
        {
          kind: "purpose",
          title: "2.3. Visit statistics (analytics cookies)",
          rows: [
            { label: "Purpose", value: "Understanding how visitors use the site (for example where they come from and which parts they view) so that we can improve it." },
            { label: "Data", value: "Cookie identifiers, device and browser data, pages viewed and actions on them (for example clicking the waitlist button), the referring page, approximate location (country or city level). Google Analytics does not store IP addresses." },
            { label: "Legal basis", value: "Your consent (GDPR Art. 6(1)(a); Eht. section 155(4)). Without consent these cookies are not set." },
            { label: "Retention", value: "The cookies last 2 years; Google Analytics keeps the measurement data for at most 14 months." },
            { label: "Access", value: "Google Ireland Limited (Google Tag Manager, Google Analytics 4; processor)." },
          ],
        },
        {
          kind: "purpose",
          title: "2.4. Ad measurement and targeting (marketing cookies)",
          rows: [
            { label: "Purpose", value: "Measuring how many people come to the site and join the waitlist from FAVO ads (Facebook, Instagram, Google), and showing our ads to people who may be interested." },
            { label: "Data", value: "Cookie identifiers, pages viewed and events (for example a waitlist click), IP address, browser and device data, the ad click identifier." },
            { label: "Legal basis", value: "Your consent (GDPR Art. 6(1)(a); Eht. section 155(4)). Without consent these cookies are not set." },
            { label: "Retention", value: "The cookies last at most 90 days (see section 4); the advertising partners keep the data under their own rules." },
            { label: "Access", value: "Meta Platforms Ireland Limited (Meta Pixel) and Google Ireland Limited (Google Ads)." },
            { label: "Partners’ roles", value: "For the Meta Pixel, we and Meta are joint controllers for collecting and transmitting the data; Meta also uses the data it receives for its own purposes as an independent controller (for example to personalise ads). Google may likewise process Google Ads data as an independent controller. Based on your consent, the partners may build an interest profile; this has no legal effect on you." },
          ],
        },
        {
          kind: "purpose",
          title: "2.5. Waitlist: notice when FAVO launches",
          rows: [
            { label: "Purpose", value: "Letting you know when the FAVO app can be downloaded." },
            { label: "Data", value: "Your email address and anything you tell us about yourself in the email (for example your name)." },
            { label: "Legal basis", value: "Your consent (GDPR Art. 6(1)(a)), given by sending the sign-up email." },
            { label: "Retention", value: "Until the launch notice is sent, but no longer than 2 years from sign-up, or until you withdraw your consent (a reply email is enough)." },
            { label: "Access", value: "Sybell Informatika Kft. (email service, processor)." },
          ],
        },
        {
          kind: "purpose",
          title: "2.6. Contacting us",
          rows: [
            { label: "Purpose", value: "Answering your questions by email or phone." },
            { label: "Data", value: "Your name, email address or phone number, and the content of your message." },
            { label: "Legal basis", value: "Our legitimate interest in answering enquiries (GDPR Art. 6(1)(f))." },
            { label: "Retention", value: "For 1 year after the matter is closed, so that we can refer back to it if you ask again." },
            { label: "Access", value: "Sybell Informatika Kft. (email service, processor)." },
          ],
        },
        {
          kind: "note",
          text: "Where the legal basis is our legitimate interest, we will send you the balancing test on request, and you may object to the processing at any time (section 6). Without consent, Google tags use no cookies under Google Consent Mode and may only send signals without identifiers (for example whether a page was viewed), from which Google estimates aggregate statistics.",
        },
      ],
    },
    {
      id: "partnerek",
      title: "3. Who can access your data?",
      blocks: [
        {
          kind: "p",
          text: "We do not sell your data. Only the partners below can access it, and only for the purposes in section 2; processors work on our instructions under contractual confidentiality. We disclose data to authorities or courts only where the law requires it.",
        },
        {
          kind: "table",
          head: ["Partner", "Address", "Role"],
          rows: [
            ["Vercel Inc.", "440 N Barranca Ave #4133, Covina, CA 91723, USA", "Hosting: serving the website (processor)"],
            ["Sybell Informatika Kft. (reg. no. 01-09-293034)", "Tomori utca 34, 2nd floor, 1138 Budapest, Hungary", "Email service, domain and DNS (processor)"],
            ["Google Ireland Limited", "Gordon House, Barrow Street, Dublin 4, Ireland", "Google Tag Manager, Google Analytics 4, Google Ads"],
            ["Meta Platforms Ireland Limited", "Merrion Road, Dublin 4, D04 X2K5, Ireland", "Meta Pixel (joint control for data collection and transmission)"],
          ],
        },
        {
          kind: "p",
          text: "Transfers outside the European Economic Area: Vercel Inc. and the US parent companies of Google and Meta (Google LLC, Meta Platforms, Inc.) may also process data in the United States. These companies participate in the EU–US Data Privacy Framework, for which the European Commission adopted an adequacy decision on 10 July 2023; where it does not apply, the European Commission’s standard contractual clauses provide appropriate safeguards.",
        },
      ],
    },
    {
      id: "sutik",
      title: "4. Cookies",
      blocks: [
        {
          kind: "p",
          text: "A cookie is a small data file stored by your browser. On your first visit, a banner lets you decide which cookies you allow beyond the necessary ones. You can change or withdraw your choice at any time with the “Cookie settings” button in the footer; on withdrawal we delete the analytics and marketing cookies. You can also delete or block cookies in your browser settings.",
        },
        {
          kind: "table",
          head: ["Cookie", "Category", "Purpose", "Lifetime", "Set by"],
          rows: [
            ["cc_cookie", "Necessary", "Stores your cookie choice", "6 months", "FAVO"],
            ["favo_preview", "Necessary", "Login to the password-protected preview (during development only)", "30 days", "FAVO"],
            ["_ga", "Analytics", "Distinguishes visitors (Google Analytics)", "2 years", "Google"],
            ["_ga_<ID>", "Analytics", "Keeps the session state (Google Analytics)", "2 years", "Google"],
            ["_gcl_au", "Marketing", "Measures Google Ads conversions", "90 days", "Google"],
            ["_fbp", "Marketing", "Measures and targets Meta ads (Meta Pixel)", "90 days", "Meta"],
          ],
        },
        {
          kind: "note",
          text: "Marketing cookies are only set if we use the advertising tool concerned and you have consented.",
        },
      ],
    },
    {
      id: "biztonsag",
      title: "5. How do we protect your data?",
      blocks: [
        {
          kind: "list",
          items: [
            "The website is only available over an encrypted (HTTPS) connection.",
            "Only people who need the data for their work can access it.",
            "We only work with processors who contractually commit to appropriate security measures.",
            "We only process as much data as each purpose needs, and only for the stated period.",
          ],
        },
      ],
    },
    {
      id: "jogaid",
      title: "6. What are your rights?",
      blocks: [
        {
          kind: "list",
          items: [
            "Access: you can ask whether and what data we process about you, and request a copy (GDPR Art. 15).",
            "Rectification: you can ask us to correct inaccurate data (Art. 16).",
            "Erasure: you can ask us to delete your data if we have no reason to keep it (Art. 17).",
            "Restriction: in certain cases you can ask us only to store your data and not use it (Art. 18).",
            "Portability: you can receive the data processed on the basis of your consent in a machine-readable format (Art. 20).",
            "Objection: you can object at any time to processing based on our legitimate interest (Art. 21).",
            "Withdrawing consent: you can withdraw it at any time; this does not affect the lawfulness of earlier processing (Art. 7(3)).",
          ],
        },
        {
          kind: "p",
          text: "Send your request to [{email}](mailto:{email}) or by post to our registered seat. We reply without undue delay and within one month at the latest; where justified, we may extend this by two further months and will tell you in time. Replying is free of charge. If we have doubts about your identity, we may ask for additional information to confirm it.",
        },
      ],
    },
    {
      id: "jogorvoslat",
      title: "7. Where can you complain?",
      blocks: [
        {
          kind: "p",
          text: "If you feel we have infringed your data protection rights, please write to us first so we can resolve it quickly. You may also lodge a complaint with the supervisory authority:",
        },
        { kind: "p", text: NAIH_EN },
        {
          kind: "p",
          text: "You may also go to court; you can bring the case before the regional court (törvényszék) of your place of residence or stay. If you live in another EU member state, you can also complain to the data protection authority there.",
        },
      ],
    },
    {
      id: "egyeb",
      title: "8. Other information",
      blocks: [
        {
          kind: "list",
          items: [
            "Children: the website is not intended for people under 16. A person under 16 can consent to analytics and marketing cookies only with the consent of the holder of parental responsibility (GDPR Art. 8).",
            "External sites: links on the site (for example to app stores and social networks) lead to other providers, whose own privacy policies apply there.",
            "Changes: if this policy changes, we will publish the new version here with its effective date, and we will also flag significant changes on the site.",
          ],
        },
      ],
    },
  ],
};

export const PRIVACY: Record<Lang, PrivacyDoc> = { hu, en };
