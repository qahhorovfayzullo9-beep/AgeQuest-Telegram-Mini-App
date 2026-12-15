
function makeQuestion(id, category, question, options) {
    return {
        id,
        category,
        question,
        options: options.map(([text, score]) => ({ text, score }))
    };
}

// Javoblar: nomi va taxminiy mashhur bo‘lgan davri.
const pools = {
    toys: [
        ["Tamagotchi", 1997],
        ["Yumshoq ayiqcha", 2005],
        ["Masofadan boshqariladigan mashina", 2010],
        ["Spinner", 2017],
        ["Pop-it", 2021]
    ],
    street: [
        ["Chillak", 1995],
        ["Berkinmachoq", 2000],
        ["Rezinka", 2005],
        ["Futbol", 2012],
        ["Telefon o‘yinlari", 2020]
    ],
    cartoons: [
        ["Nu, pogodi!", 1990],
        ["Zumrasha", 1993],
        ["Tom va Jerry", 2000],
        ["Masha va Ayiq", 2013],
        ["Fixiklar", 2015]
    ],
    games: [
        ["Dendy", 1995],
        ["Snake", 2003],
        ["Minecraft", 2011],
        ["PUBG Mobile", 2018],
        ["Roblox", 2022]
    ],
    phones: [
        ["Nokia 3310", 2000],
        ["Nokia XpressMusic", 2008],
        ["Samsung tugmali telefon", 2011],
        ["Samsung Galaxy", 2015],
        ["iPhone", 2020]
    ],
    internet: [
        ["Odnoklassniki", 2008],
        ["Facebook", 2010],
        ["Instagram", 2014],
        ["TikTok", 2019],
        ["Telegram", 2022]
    ],
    school: [
        ["Qog‘oz kundalik", 1995],
        ["Oddiy daftar va ruchka", 2005],
        ["Elektron kundalik", 2015],
        ["Onlayn darslar", 2020],
        ["Raqamli ta'lim platformalari", 2023]
    ],
    holidays: [
        ["Yangi yil archasi", 1995],
        ["Navro‘z bayrami", 2000],
        ["Maktabdagi bayram tadbirlari", 2008],
        ["Mustaqillik bayrami", 2015],
        ["Zamonaviy konsert va shoular", 2022]
    ],
    music: [
        ["Kasseta", 1995],
        ["CD disk", 2005],
        ["MP3 pleer", 2010],
        ["Telefon orqali musiqa", 2017],
        ["YouTube va striming", 2022]
    ],
    snacks: [
        ["Oddiy muzqaymoq", 1995],
        ["Saqqich", 2005],
        ["Kirieshki", 2010],
        ["Cheetos", 2017],
        ["Zamonaviy chipslar", 2022]
    ],
    transport: [
        ["Eski Lada", 1995],
        ["Nexia", 2005],
        ["Matiz", 2010],
        ["Spark", 2015],
        ["Elektromobil", 2023]
    ],
    tv: [
        ["Eski televizordagi bolalar ko‘rsatuvlari", 1995],
        ["Yoshlar telekanali", 2000],
        ["Bolajon telekanali", 2013],
        ["Zo‘r TV", 2017],
        ["YouTube", 2020]
    ],
    schoolgames: [
        ["Oq terakmi, ko‘k terak", 1995],
        ["Quvlashmachoq", 2000],
        ["Arqon sakrash", 2008],
        ["Futbol", 2015],
        ["Telefon o‘yinlari", 2022]
    ],
    devices: [
        ["Kassetali magnitofon", 1995],
        ["DVD pleer", 2005],
        ["MP3 pleer", 2010],
        ["Planshet", 2015],
        ["Smartfon", 2022]
    ],
    social: [
        ["Odnoklassniki", 2008],
        ["Facebook", 2010],
        ["Instagram", 2015],
        ["Telegram", 2018],
        ["TikTok", 2022]
    ],
    trends: [
        ["Harlem Shake", 2013],
        ["Bottle Flip", 2016],
        ["Fidget Spinner", 2017],
        ["Among Us", 2020],
        ["Skibidi Toilet", 2023]
    ],
    toys2: [
        ["Lego", 2000],
        ["Barbie", 2005],
        ["Beyblade", 2010],
        ["Hot Wheels", 2015],
        ["Labubu", 2024]
    ],
    sports: [
        ["Mahallada futbol", 1995],
        ["Velosiped haydash", 2005],
        ["PlayStation futboli", 2010],
        ["FIFA o‘yinlari", 2017],
        ["Mobil futbol o‘yinlari", 2022]
    ],
    communication: [
        ["Uy telefonidan qo‘ng‘iroq", 1995],
        ["SMS yozish", 2005],
        ["Bluetooth orqali fayl yuborish", 2010],
        ["Telegram orqali yozish", 2018],
        ["Videoqo‘ng‘iroq", 2022]
    ],
    shopping: [
        ["Mahalla do‘koni", 1995],
        ["Bozor", 2005],
        ["Supermarket", 2012],
        ["Internet do‘konlari", 2018],
        ["Mobil ilovalar orqali xarid", 2023]
    ],
    learning: [
        ["Qog‘oz lug‘at", 1995],
        ["Kitob va ensiklopediya", 2005],
        ["Kompyuter disklari", 2010],
        ["YouTube darslari", 2018],
        ["Onlayn ta'lim", 2023]
    ]
};

const questionGroups = [
    ["Bolalik va o‘yinchoqlar", "toys", [
        "Bolaligingizda qaysi o‘yinchoqni ko‘proq xohlagansiz?",
        "Do‘stlaringiz orasida qaysi o‘yinchoq mashhur edi?",
        "Tug‘ilgan kuningizda qaysi sovg‘ani olishni istardingiz?",
        "Bolalikda qaysi o‘yinchoq bilan o‘ynash yoqardi?",
        "Uyda qaysi o‘yinchoq bo‘lishini orzu qilgansiz?",
        "Qaysi o‘yinchoqni ko‘rib do‘stlaringiz havas qilardi?",
        "Bolalikdagi eng esda qolgan o‘yinchoq qaysi?",
        "Qaysi o‘yinchoqni ukangiz yoki singlingiz bilan bo‘lishgansiz?",
        "Do‘konda ko‘rsangiz, qaysi o‘yinchoqni so‘rardingiz?",
        "Qaysi o‘yinchoq sizning davringizda urf bo‘lgan?"
    ]],
    ["Mahalla o‘yinlari", "street", [
        "Mahallada bolalar bilan qaysi o‘yinni o‘ynardingiz?",
        "Ko‘chaga chiqqaningizda birinchi nima o‘ynardingiz?",
        "Do‘stlaringiz bilan qaysi o‘yin uchun yig‘ilardingiz?",
        "Yozgi ta'tilda ko‘proq qaysi o‘yin bilan band bo‘lardingiz?",
        "Kechqurun mahallada qaysi o‘yin mashhur edi?",
        "Bolalikda qaysi o‘yinda g‘olib bo‘lishni yoqtirardingiz?",
        "Maktabdan keyin do‘stlaringiz bilan nima o‘ynardingiz?",
        "Qaysi ko‘cha o‘yini sizga ko‘proq yoqardi?",
        "Mahalladagi bolalar qaysi o‘yinni ko‘p o‘ynashardi?",
        "Bolalikda ko‘chada eng ko‘p qaysi o‘yin esingizda qolgan?"
    ]],
    ["Multfilmlar", "cartoons", [
        "Bolaligingizda qaysi multfilmni kutib tomosha qilardingiz?",
        "Qaysi multfilm qahramonini yaxshi ko‘rardingiz?",
        "Televizorda qaysi multfilmni ko‘p ko‘rgansiz?",
        "Qaysi multfilmni qayta-qayta ko‘rardingiz?",
        "Do‘stlaringiz orasida qaysi multfilm mashhur edi?",
        "Qaysi multfilm sizning bolaligingizni eslatadi?",
        "Ertalab televizorda qaysi multfilmni ko‘rardingiz?",
        "Qaysi multfilm qahramoniga o‘xshashni xohlardingiz?",
        "Uyda qaysi multfilm haqida ko‘p gaplashardingiz?",
        "Bolalikdagi sevimli multfilmingiz qaysi?"
    ]],
    ["Kompyuter va mobil o‘yinlar", "games", [
        "Bolaligingizda qaysi o‘yinni o‘ynashni yoqtirardingiz?",
        "Do‘stlaringiz bilan qaysi o‘yin haqida gaplashardingiz?",
        "Qaysi o‘yin sizning davringizda mashhur bo‘lgan?",
        "Kompyuter klubida qaysi o‘yinni o‘ynardingiz?",
        "Telefoningizda qaysi o‘yin bo‘lishini xohlardingiz?",
        "Qaysi o‘yinni do‘stlaringizga tavsiya qilardingiz?",
        "Bo‘sh vaqtingizda qaysi o‘yinni o‘ynardingiz?",
        "Qaysi o‘yin bolalik xotirangiz bilan bog‘liq?",
        "Qaysi o‘yin uchun kompyuter klubiga borardingiz?",
        "Qaysi o‘yinni birinchi bo‘lib eslaysiz?"
    ]],
    ["Telefonlar", "phones", [
        "Birinchi marta qaysi telefonni ishlatgansiz?",
        "Bolaligingizda uyda qaysi telefon bo‘lgan?",
        "Do‘stlaringiz qaysi telefonni havas bilan ko‘rishardi?",
        "Qaysi telefonning qo‘ng‘iroq ovozi esingizda?",
        "Qaysi telefonni ishlatishni orzu qilgansiz?",
        "Qaysi telefon sizning davringizda urf bo‘lgan?",
        "Qaysi telefonda birinchi marta o‘yin o‘ynagansiz?",
        "Qaysi telefonning tugmalarini yaxshi eslaysiz?",
        "Qaysi telefonni ko‘rib zamonaviy deb o‘ylagansiz?",
        "Birinchi telefoningiz qaysi turga o‘xshagan?"
    ]],
    ["Internet va ijtimoiy tarmoqlar", "internet", [
        "Internetga kirganda birinchi qaysi saytdan foydalanardingiz?",
        "Do‘stlaringiz bilan qaysi tarmoqda yozishardingiz?",
        "Qaysi ijtimoiy tarmoq sizning davringizda mashhur edi?",
        "Profilingizni qaysi tarmoqda ochgansiz?",
        "Rasmlaringizni qaysi tarmoqqa joylashtirardingiz?",
        "Qaysi tarmoqdagi xabarlarni ko‘p kuzatardingiz?",
        "Internetda do‘stlaringiz bilan qayerda suhbatlashardingiz?",
        "Qaysi ilova sizga eng tanish?",
        "Qaysi tarmoqning eski ko‘rinishini eslaysiz?",
        "Qaysi ijtimoiy tarmoqni birinchi ishlatgansiz?"
    ]],
    ["Maktab hayoti", "school", [
        "Maktabda uy vazifasini qayerga yozardingiz?",
        "Dars jadvalini qanday saqlardingiz?",
        "O‘qituvchi topshiriqlarni qanday berardi?",
        "Maktabdagi baholaringizni qayerdan bilardingiz?",
        "Darsga tayyorlanishda nimadan foydalanardingiz?",
        "Maktabda qaysi o‘quv quroli sizga kerak bo‘lardi?",
        "Darsdan keyin uy vazifasini qanday bajarardingiz?",
        "Maktabda yangiliklarni qayerdan eshitardingiz?",
        "Darsda ma'lumotni qayerdan izlagansiz?",
        "Maktab davringizda qaysi ta'lim usuli ko‘proq uchrardi?"
    ]],
    ["Bayramlar", "holidays", [
        "Bolaligingizda qaysi bayramni intiqlik bilan kutardingiz?",
        "Yangi yil kuni uyda nima bo‘lishini kutardingiz?",
        "Maktabda qaysi bayram uchun tayyorgarlik ko‘rardingiz?",
        "Qaysi bayram sizga bolalikni eslatadi?",
        "Bayramlarda qaysi tadbirni yoqtirardingiz?",
        "Qaysi bayramda sovg‘a olishni kutardingiz?",
        "Maktabda qaysi bayramda sahnaga chiqqansiz?",
        "Qaysi bayramda mahallada tadbir bo‘lardi?",
        "Bolalikdagi qaysi bayram xotirangizda qolgan?",
        "Qaysi bayramni oilangiz bilan nishonlashni yoqtirardingiz?"
    ]],
    ["Musiqa", "music", [
        "Bolaligingizda musiqani nimada tinglardingiz?",
        "Uyda qaysi qurilmada qo‘shiq eshitilardi?",
        "Musiqani do‘stlaringizga qanday yuborardingiz?",
        "Qaysi qurilma sizga eski davrni eslatadi?",
        "Safarga chiqqanda musiqani nimada tinglardingiz?",
        "Qo‘shiqlarni qayerdan topardingiz?",
        "Qaysi musiqa tinglash usuli sizga tanish?",
        "Musiqani saqlash uchun nimadan foydalanardingiz?",
        "Qaysi qurilmada sevimli qo‘shiqlaringiz bo‘lgan?",
        "Bolalikda musiqa tinglashning qaysi usuli mashhur edi?"
    ]],
    ["Shirinlik va yeguliklar", "snacks", [
        "Maktabdan keyin qaysi yegulikni sotib olardingiz?",
        "Bolaligingizda qaysi shirinlikni yaxshi ko‘rardingiz?",
        "Do‘kondan ko‘proq nima xarid qilardingiz?",
        "Do‘stlaringiz bilan qaysi yegulikni bo‘lishardingiz?",
        "Bolalikda qaysi gazak mashhur edi?",
        "Qaysi shirinlik sizga bolalikni eslatadi?",
        "Maktab oshxonasida nimani yoqtirardingiz?",
        "Yozda qaysi sovuq shirinlikni tanlardingiz?",
        "Bolaligingizda qaysi yegulikni ko‘p so‘rardingiz?",
        "Qaysi gazakni ko‘rib eski kunlarni eslaysiz?"
    ]],
    ["Transport", "transport", [
        "Bolaligingizda oilangiz qaysi mashinada yurgan?",
        "Ko‘chada qaysi mashinani ko‘p ko‘rardingiz?",
        "Qaysi mashinada sayohat qilishni xohlardingiz?",
        "Maktabga borishda qaysi transportdan foydalanardingiz?",
        "Qaysi mashina sizning bolalik davringizni eslatadi?",
        "Qaysi avtomobilni ko‘rib tanirdingiz?",
        "Mahallangizda qaysi mashina ko‘p uchrardi?",
        "Qaysi transport vositasini orzu qilgansiz?",
        "Bolaligingizda qaysi transportni ko‘p kuzatardingiz?",
        "Qaysi mashina nomi sizga tanish?"
    ]],
    ["Televideniye", "tv", [
        "Uyda qaysi telekanalni ko‘proq tomosha qilardingiz?",
        "Bolaligingizda qaysi kanalni yaxshi ko‘rardingiz?",
        "Qaysi kanalda multfilm ko‘rardingiz?",
        "Kechqurun oilangiz bilan nima tomosha qilardingiz?",
        "Qaysi telekanal sizga eski davrni eslatadi?",
        "Televizorda qaysi ko‘rsatuvni kutardingiz?",
        "Bolalikda televizorni kim bilan tomosha qilardingiz?",
        "Qaysi kanalni tez-tez almashtirmasdan ko‘rardingiz?",
        "Uyda televizor qaysi xonada turardi?",
        "Qaysi telekanal nomi bolaligingizdan tanish?"
    ]],
    ["Maktabdagi o‘yinlar", "schoolgames", [
        "Tanaffusda sinfdoshlaringiz bilan nima o‘ynardingiz?",
        "Maktab hovlisida qaysi o‘yin mashhur edi?",
        "Jismoniy tarbiya darsida nimani yoqtirardingiz?",
        "Tanaffusda qaysi o‘yinga qo‘shilardingiz?",
        "Sinfdoshlaringiz bilan qaysi o‘yinni o‘ynardingiz?",
        "Maktabdan keyin qaysi o‘yinni davom ettirardingiz?",
        "Qaysi o‘yin uchun bolalar tez yig‘ilardi?",
        "Maktab hovlisida qaysi sport turi ko‘p o‘ynalardi?",
        "Bolalikdagi qaysi o‘yin sizga yoqardi?",
        "Tanaffusdagi eng sevimli mashg‘ulotingiz nima edi?"
    ]],
    ["Elektron qurilmalar", "devices", [
        "Uyda qaysi elektron qurilmadan foydalanardingiz?",
        "Bolaligingizda qaysi qurilma sizga qiziq tuyulardi?",
        "Musiqa tinglash uchun nimadan foydalanardingiz?",
        "Film tomosha qilish uchun qaysi qurilma ishlatilardi?",
        "Qaysi qurilmani ishlatishni o‘rganish qiziq bo‘lgan?",
        "Uyda qaysi qurilma ko‘proq ishlatilardi?",
        "Qaysi qurilma sizning bolalik davringizga xos?",
        "Qaysi qurilmada video tomosha qilardingiz?",
        "Qaysi qurilmani do‘stlaringizdan ko‘rgansiz?",
        "Bolalikda qaysi qurilma zamonaviy hisoblangan?"
    ]],
    ["Ijtimoiy tarmoqlar", "social", [
        "Birinchi marta qaysi ijtimoiy tarmoqda profil ochgansiz?",
        "Do‘stlaringiz bilan qaysi ilovada yozishardingiz?",
        "Qaysi ilovada surat joylashtirishni yoqtirardingiz?",
        "Qaysi ijtimoiy tarmoqni ko‘p ishlatardingiz?",
        "Qaysi ilova sizning davringizda ommalashgan?",
        "Qaysi tarmoqdagi sahifalarni kuzatardingiz?",
        "Qaysi ilovada guruh ochgan edingiz?",
        "Qaysi tarmoqda do‘stlaringizni topardingiz?",
        "Qaysi ilovaning eski ko‘rinishi yodingizda?",
        "Qaysi tarmoq orqali yangiliklardan xabardor bo‘lardingiz?"
    ]],
    ["Internet trendlar", "trends", [
        "Internetda qaysi trendni ko‘p ko‘rgansiz?",
        "Do‘stlaringiz qaysi internet trendini takrorlashardi?",
        "Qaysi trend sizning maktab davringizda mashhur edi?",
        "Qaysi internet hazili ko‘p tarqalganini eslaysiz?",
        "Qaysi trend haqida sinfdoshlaringiz gaplashardi?",
        "Qaysi internet mashhurligi sizga tanish?",
        "Qaysi trendni videolarda ko‘p ko‘rgansiz?",
        "Qaysi trendni do‘stlaringiz bilan muhokama qilgansiz?",
        "Qaysi internet hodisasi sizning davringizni eslatadi?",
        "Qaysi trendni birinchi bo‘lib eslaysiz?"
    ]],
    ["Mashhur o‘yinchoqlar", "toys2", [
        "Qaysi o‘yinchoqni yig‘ishni xohlardingiz?",
        "Do‘stlaringiz orasida qaysi o‘yinchoq urf bo‘lgan?",
        "Qaysi o‘yinchoqni sovg‘a sifatida olgansiz?",
        "Qaysi o‘yinchoqni do‘konda ko‘rib havas qilgansiz?",
        "Bolalikda qaysi o‘yinchoq bilan musobaqalashardingiz?",
        "Qaysi o‘yinchoq haqida do‘stlaringiz bilan gaplashardingiz?",
        "Qaysi o‘yinchoqni to‘plash qiziq bo‘lgan?",
        "Qaysi o‘yinchoq sizga eng tanish?",
        "Qaysi o‘yinchoqni bolalikda ko‘p ko‘rgansiz?",
        "Qaysi o‘yinchoq sizning davringizda mashhur edi?"
    ]],
    ["Sport", "sports", [
        "Bolaligingizda qaysi sport bilan shug‘ullangansiz?",
        "Do‘stlaringiz bilan qaysi sportni o‘ynardingiz?",
        "Qaysi sport o‘yini sizga ko‘proq yoqardi?",
        "Mahallada qaysi sport turi mashhur edi?",
        "Qaysi sport o‘yinini televizorda ko‘rardingiz?",
        "Qaysi sport mashg‘uloti maktabda ko‘p bo‘lardi?",
        "Bo‘sh vaqtingizda qaysi sportni tanlardingiz?",
        "Qaysi sport anjomidan foydalangansiz?",
        "Qaysi sport turi bolalik xotirangizda qolgan?",
        "Qaysi sport o‘yini do‘stlaringizni birlashtirardi?"
    ]],
    ["Aloqa", "communication", [
        "Uzoqdagi qarindoshlaringiz bilan qanday bog‘lanardingiz?",
        "Do‘stingizga xabarni qanday yuborardingiz?",
        "Telefon bo‘lmaganda qanday kelishib olardingiz?",
        "Rasm va qo‘shiqlarni do‘stlaringizga qanday yuborardingiz?",
        "Qaysi aloqa usulidan ko‘proq foydalangansiz?",
        "Birinchi xabaringizni qaysi usulda yuborgansiz?",
        "Do‘stlaringiz bilan qayerda suhbatlashardingiz?",
        "Qaysi aloqa vositasi sizga tanish?",
        "Uzoqdagi do‘stingizga qanday qo‘ng‘iroq qilardingiz?",
        "Qaysi aloqa usuli sizning bolalik davringizga xos?"
    ]],
    ["Xarid va do‘konlar", "shopping", [
        "Bolaligingizda xaridni ko‘proq qayerdan qilardingiz?",
        "Uy uchun mahsulotlarni qayerdan olishardi?",
        "O‘yinchoq sotib olish uchun qayerga borardingiz?",
        "Qaysi xarid joyi sizga bolalikni eslatadi?",
        "Mahallangizda qaysi savdo joyi mashhur edi?",
        "Qaysi do‘konga tez-tez borardingiz?",
        "Bolalikda oziq-ovqatni qayerdan xarid qilardingiz?",
        "Qaysi xarid usuli sizga tanish?",
        "Sovg‘a olish uchun qayerga borardingiz?",
        "Qaysi savdo joyini bolaligingizdan eslaysiz?"
    ]],
    ["Ta'lim va o‘rganish", "learning", [
        "Yangi narsalarni o‘rganish uchun nimadan foydalanardingiz?",
        "Ingliz tilini o‘rganishda qaysi vosita yordam berardi?",
        "Darsga tayyorlanish uchun qayerdan ma'lumot olardingiz?",
        "Lug‘at so‘zlarini qanday yodlardingiz?",
        "Qaysi o‘quv vositasi sizga tanish?",
        "Uy vazifasiga yordamni qayerdan olardingiz?",
        "Qaysi o‘rganish usuli sizning davringizda mashhur edi?",
        "Dars uchun ma'lumotni qanday izlagansiz?",
        "Qaysi ta'lim vositasidan foydalangansiz?",
        "Yangi mavzuni o‘rganishda nimani ishlatardingiz?"
    ]]
];

// Har bir mavzu uchun izohlar
const categoryDescriptions = {
    "Bolalik va o‘yinchoqlar":
        "Bolalikdagi o‘yinchoqlar, sovg‘alar va o‘sha davrda bolalar orasida mashhur bo‘lgan buyumlarni eslang.",

    "Mahalla o‘yinlari":
        "Mahallada do‘stlaringiz bilan o‘ynagan o‘yinlaringiz va ko‘chadagi bolalik xotiralaringizni eslang.",

    "Multfilmlar":
        "Televizorda tomosha qilgan multfilmlaringiz, qahramonlar va sevimli animatsion hikoyalaringizni eslang.",

    "Kompyuter va mobil o‘yinlar":
        "Bolalikda kompyuter, telefon yoki o‘yin pristavkalarida o‘ynagan o‘yinlaringizni eslang.",

    "Telefonlar":
        "Birinchi telefonlar, tugmali qurilmalar va bolalikda ishlatgan telefonlaringizni eslang.",

    "Internet va ijtimoiy tarmoqlar":
        "Internetdan foydalanish, ilk saytlar va do‘stlar bilan yozishgan platformalaringizni eslang.",

    "Maktab hayoti":
        "Maktabdagi darslar, kundaliklar, daftarlar va uy vazifalarini bajarish usullarini eslang.",

    "Bayramlar":
        "Bolalikdagi Yangi yil, Navro‘z va maktab bayramlari bilan bog‘liq xotiralaringizni eslang.",

    "Musiqa":
        "Qo‘shiqlarni tinglash, musiqa saqlash va o‘sha davrdagi audio qurilmalarni eslang.",

    "Shirinlik va yeguliklar":
        "Maktab oshxonasi, mahalla do‘konlari va bolalikda yoqtirgan yeguliklaringizni eslang.",

    "Transport":
        "Bolalikda ko‘rgan mashinalar, oilaviy sayohatlar va maktabga borish usullarini eslang.",

    "Televideniye":
        "Bolalikda tomosha qilgan telekanallar va oilangiz bilan ko‘rgan ko‘rsatuvlaringizni eslang.",

    "Maktabdagi o‘yinlar":
        "Tanaffuslarda va maktab hovlisida sinfdoshlaringiz bilan o‘ynagan o‘yinlaringizni eslang.",

    "Elektron qurilmalar":
        "Uyda ishlatilgan televizor, magnitofon, DVD pleer va boshqa qurilmalarni eslang.",

    "Ijtimoiy tarmoqlar":
        "Ilk profillaringiz, do‘stlaringiz bilan yozishmalar va surat joylashtirgan tarmoqlaringizni eslang.",

    "Internet trendlar":
        "Internetda tarqalgan mashhur videolar, hazillar va trendlarni qaysi davrda ko‘rganingizni eslang.",

    "Mashhur o‘yinchoqlar":
        "Bolalar orasida mashhur bo‘lgan yig‘iladigan, kolleksiya qilinadigan va boshqa o‘yinchoqlarni eslang.",

    "Sport":
        "Mahalladagi sport mashg‘ulotlari, maktab musobaqalari va sevimli sport o‘yinlaringizni eslang.",

    "Aloqa":
        "Telefon, SMS, Bluetooth va internet orqali boshqalar bilan qanday bog‘langaningizni eslang.",

    "Xarid va do‘konlar":
        "Bolalikda borgan do‘konlaringiz, bozorlar va xarid qilish odatlaringizni eslang.",

    "Ta'lim va o‘rganish":
        "Kitoblar, lug‘atlar, kompyuter va internet yordamida qanday bilim olganingizni eslang."
};

// Javoblarni aralashtirish
function shuffleOptions(array) {
    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}

// Har bir savol uchun savolga mos izoh yaratish
function createDescription(category, question, index) {
    const introduction =
        categoryDescriptions[category] ||
        "Bolalik xotiralaringizni eslang.";

    return `${introduction} ${question} Savolga o‘zingizning xotirangizga asoslanib javob bering.`;
}

// Savollar bazasi
const questionBank = [];
let questionId = 1;

// Har bir mavzuga mos qo‘shimcha javob manbalari
const relatedPools = {
    toys: ["toys2", "trends", "street"],
    street: ["schoolgames", "sports", "toys"],
    cartoons: ["tv", "games", "trends"],
    games: ["trends", "devices", "toys2"],
    phones: ["devices", "communication", "internet"],
    internet: ["social", "communication", "trends"],
    school: ["learning", "schoolgames", "devices"],
    holidays: ["tv", "music", "snacks"],
    music: ["devices", "internet", "trends"],
    snacks: ["shopping", "holidays", "toys"],
    transport: ["toys", "sports", "shopping"],
    tv: ["cartoons", "music", "holidays"],
    schoolgames: ["street", "sports", "toys"],
    devices: ["phones", "music", "games"],
    social: ["internet", "communication", "trends"],
    trends: ["social", "games", "toys2"],
    toys2: ["toys", "trends", "games"],
    sports: ["street", "schoolgames", "toys"],
    communication: ["phones", "internet", "social"],
    shopping: ["snacks", "toys", "transport"],
    learning: ["school", "devices", "internet"]
};

// Savollarni yaratish
questionGroups.forEach(([category, poolName, questions]) => {
    const allOptions = pools[poolName] || [];
    questions.forEach((question, index) => {
        const shuffledPool = shuffleOptions(allOptions);

        const selectedOptions = shuffledPool
            .slice(0, 5)
            .map(([text, score]) => ({
                text,
                score
            }));

        selectedOptions.push({
            text: "🤔 Eslay olmayman / Bilmayman",
            score: null
        });

        questionBank.push({
            id: questionId++,
            category,
            question,
            description: createDescription(
                category,
                question,
                index
            ),
            options: [
                ...shuffleOptions(selectedOptions.filter(
                    option => option.score !== null
                )),
                selectedOptions.find(option => option.score === null)
            ]
        });
    });
});

console.log("AgeQuest savollari:", questionBank.length);
console.log(
    "Izohli savollar:",
    questionBank.filter(q => q.description).length
);
