
const questionBank = [
    {
        id: 1,
        category: "Bolalik o'yinlari",
        question: "Mahallada bolalar bilan qaysi o'yinni ko'proq o'ynardingiz?",
        description: "Ko'chada do'stlaringiz bilan o'tkazgan bolalik kunlaringizni eslang.",
        options: [
            { text: "Bekinmachoq", score: 2005 },
            { text: "Oq terakmi, ko'k terak", score: 2010 },
            { text: "Chillak", score: 2000 },
            { text: "Quvlashmachoq", score: 2015 },
            { text: "Telefon orqali o'yinlar", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 2,
        category: "Bolalik o'yinlari",
        question: "Bolaligingizda arqon bilan qanday o'yin o'ynagansiz?",
        description: "Maktab yoki mahalla hovlisidagi o'yinlarni eslang.",
        options: [
            { text: "Arqonda sakrash", score: 2005 },
            { text: "Arqon tortish", score: 2000 },
            { text: "Arqon bilan aylana o'yini", score: 2010 },
            { text: "Arqon ustidan sakrash", score: 2015 },
            { text: "Bunday o'yin o'ynamaganman", score: 2020 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 3,
        category: "O'yinchoqlar",
        question: "Bolaligingizda qaysi o'yinchoq sizga ko'proq yoqardi?",
        description: "Uyda yoki sovg'a sifatida olgan o'yinchoqlaringizni eslang.",
        options: [
            { text: "Masofadan boshqariladigan mashina", score: 2010 },
            { text: "Barbie qo'g'irchog'i", score: 2005 },
            { text: "Lego konstruktor", score: 2015 },
            { text: "Beyblade", score: 2012 },
            { text: "Pop-it", score: 2021 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 4,
        category: "O'yinchoqlar",
        question: "Qaysi o'yinchoqni do'stlaringiz bilan birga yig'ishni yoqtirardingiz?",
        description: "Turli qismlardan yig'iladigan o'yinchoqlarni eslang.",
        options: [
            { text: "Lego", score: 2015 },
            { text: "Puzzle", score: 2005 },
            { text: "Temir konstruktor", score: 2000 },
            { text: "3D puzzle", score: 2018 },
            { text: "Magnit konstruktor", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 5,
        category: "Multfilmlar",
        question: "Qaysi multfilm qahramonlarini yaxshi eslaysiz?",
        description: "Bolalikda televizorda tomosha qilgan multfilmlaringizni eslang.",
        options: [
            { text: "Tom va Jerry", score: 2005 },
            { text: "Masha va Ayiq", score: 2015 },
            { text: "Nu, pogodi!", score: 2000 },
            { text: "Fixiklar", score: 2018 },
            { text: "Paw Patrol", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 6,
        category: "Multfilmlar",
        question: "Qaysi multfilmda hayvonlar asosiy qahramon edi?",
        description: "Hayvonlar ishtirok etadigan bolalar multfilmlarini eslang.",
        options: [
            { text: "Madagaskar", score: 2010 },
            { text: "Qirol Sher", score: 2005 },
            { text: "Masha va Ayiq", score: 2015 },
            { text: "Zootopia", score: 2020 },
            { text: "Kung Fu Panda", score: 2012 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 7,
        category: "Bolalar ko'rsatuvlari",
        question: "Bolaligingizda qaysi telekanalni ko'proq tomosha qilardingiz?",
        description: "Televizorda bolalar uchun ko'rsatuvlar beriladigan kanallarni eslang.",
        options: [
            { text: "Bolajon", score: 2015 },
            { text: "Yoshlar", score: 2005 },
            { text: "Zo'r TV", score: 2020 },
            { text: "Sevimli", score: 2022 },
            { text: "Mahalliy bolalar ko'rsatuvlari", score: 2010 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 8,
        category: "Telefonlar",
        question: "Uyingizda ilk bor qaysi turdagi telefon bo'lgan?",
        description: "Oilada ishlatilgan dastlabki telefonlarni eslang.",
        options: [
            { text: "Tugmali Nokia", score: 2005 },
            { text: "Uy telefoni", score: 2000 },
            { text: "Samsung tugmali telefon", score: 2010 },
            { text: "Sensorli Android telefon", score: 2018 },
            { text: "iPhone", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 9,
        category: "Telefonlar",
        question: "Telefoningizda dastlab qaysi o'yinni o'ynaganingizni eslaysizmi?",
        description: "Telefon orqali o'ynagan dastlabki o'yinlaringizni eslang.",
        options: [
            { text: "Snake", score: 2005 },
            { text: "Bounce", score: 2010 },
            { text: "Subway Surfers", score: 2015 },
            { text: "Temple Run", score: 2018 },
            { text: "PUBG Mobile", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 10,
        category: "Telefonlar",
        question: "Do'stlaringiz bilan telefonda qanday aloqa qilardingiz?",
        description: "Telefon va xabar almashish odatlaringizni eslang.",
        options: [
            { text: "SMS yozish", score: 2005 },
            { text: "Oddiy qo'ng'iroq", score: 2000 },
            { text: "Bluetooth orqali fayl yuborish", score: 2010 },
            { text: "Telegram orqali yozish", score: 2018 },
            { text: "Videoqo'ng'iroq", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 11,
        category: "Kompyuter o'yinlari",
        question: "Kompyuter klubida qaysi o'yinni o'ynashni yoqtirardingiz?",
        description: "Do'stlaringiz bilan kompyuterda o'ynagan o'yinlaringizni eslang.",
        options: [
            { text: "Counter-Strike 1.6", score: 2010 },
            { text: "GTA: San Andreas", score: 2012 },
            { text: "Minecraft", score: 2018 },
            { text: "Dota 2", score: 2015 },
            { text: "Roblox", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 12,
        category: "Kompyuter o'yinlari",
        question: "Kompyuterda qaysi turdagi o'yinni ko'proq o'ynardingiz?",
        description: "Kompyuterdagi sevimli o'yin janringizni eslang.",
        options: [
            { text: "Poyga o'yinlari", score: 2010 },
            { text: "Futbol o'yinlari", score: 2012 },
            { text: "Strategiya o'yinlari", score: 2015 },
            { text: "Sarguzasht o'yinlari", score: 2018 },
            { text: "Onlayn multiplayer o'yinlar", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 13,
        category: "Mobil o'yinlar",
        question: "Qaysi mobil o'yinda eng ko'p vaqt o'tkazgansiz?",
        description: "Telefoningizga o'rnatgan va ko'p o'ynagan o'yinlaringizni eslang.",
        options: [
            { text: "Subway Surfers", score: 2015 },
            { text: "Clash of Clans", score: 2015 },
            { text: "Mobile Legends", score: 2020 },
            { text: "PUBG Mobile", score: 2022 },
            { text: "Free Fire", score: 2020 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 14,
        category: "Maktab",
        question: "Maktabga birinchi borgan kuningizda nima olib borgansiz?",
        description: "Birinchi sinfdagi sumka va o'quv qurollaringizni eslang.",
        options: [
            { text: "Yangi maktab sumkasi", score: 2015 },
            { text: "Rangli qalamlar", score: 2010 },
            { text: "Alifbe kitobi", score: 2005 },
            { text: "Daftar va ruchka", score: 2000 },
            { text: "Multfilm qahramoni tushirilgan sumka", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 15,
        category: "Maktab",
        question: "Dars jadvalini qanday bilib olardingiz?",
        description: "Maktabdagi dars jadvali qanday saqlanganini eslang.",
        options: [
            { text: "Kundalik daftaridan", score: 2005 },
            { text: "Sinf devoridagi jadvaldan", score: 2000 },
            { text: "Daftarga yozib olardim", score: 2010 },
            { text: "Elektron kundalikdan", score: 2020 },
            { text: "Telefon ilovasidan", score: 2023 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 16,
        category: "Maktab",
        question: "Maktabda uy vazifasini qayerga yozib qo'yardingiz?",
        description: "Uy vazifalarini qayd etish odatingizni eslang.",
        options: [
            { text: "Qog'oz kundalikka", score: 2005 },
            { text: "Alohida daftarimga", score: 2010 },
            { text: "Darslikning chetiga", score: 2000 },
            { text: "Elektron kundalikka", score: 2020 },
            { text: "Telefon eslatmalariga", score: 2023 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 17,
        category: "Bayramlar",
        question: "Navro'z bayramida maktabingizda nima tashkil qilinardi?",
        description: "Bahor bayrami munosabati bilan o'tkazilgan tadbirlarni eslang.",
        options: [
            { text: "Sumalak sayli", score: 2005 },
            { text: "Milliy raqslar", score: 2010 },
            { text: "She'r va qo'shiqlar", score: 2015 },
            { text: "Milliy kiyimlar namoyishi", score: 2020 },
            { text: "Bayram yarmarkasi", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 18,
        category: "Bayramlar",
        question: "Yangi yilni bolaligingizda qanday kutib olardingiz?",
        description: "Oilaviy Yangi yil an'analaringizni eslang.",
        options: [
            { text: "Uyda archa bezatardik", score: 2005 },
            { text: "Qorbobo sovg'asini kutardim", score: 2010 },
            { text: "Maktab bayramida qatnashardim", score: 2015 },
            { text: "Oila bilan televizor ko'rardik", score: 2020 },
            { text: "Do'stlar bilan bayram qilardim", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 19,
        category: "Shirinliklar",
        question: "Bolaligingizda qaysi shirinlikni sotib olishni yoqtirardingiz?",
        description: "Maktab yonidagi do'konlarda sotilgan shirinliklarni eslang.",
        options: [
            { text: "Chupa Chups", score: 2010 },
            { text: "Kinder Surprise", score: 2015 },
            { text: "Iris konfet", score: 2000 },
            { text: "Shokoladli batonchik", score: 2005 },
            { text: "Jele konfetlar", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 20,
        category: "Yeguliklar",
        question: "Maktab tanaffusida ko'proq nima yerdingiz?",
        description: "Tanaffus paytida oshxonada yoki do'konda olgan yeguliklaringizni eslang.",
        options: [
            { text: "Somsa", score: 2005 },
            { text: "Bulochka", score: 2010 },
            { text: "Hot-dog", score: 2015 },
            { text: "Chips", score: 2020 },
            { text: "Lavash", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 21,
        category: "Musiqa",
        question: "Musiqalarni bolaligingizda ko'proq qayerdan tinglardingiz?",
        description: "Musiqa tinglash uchun ishlatgan qurilmalaringizni eslang.",
        options: [
            { text: "Kassetali magnitofon", score: 2000 },
            { text: "CD pleer", score: 2005 },
            { text: "MP3 pleer", score: 2010 },
            { text: "Telefon xotirasidan", score: 2018 },
            { text: "YouTube orqali", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 22,
        category: "Internet",
        question: "Internetga kirish uchun dastlab qaysi qurilmadan foydalangansiz?",
        description: "Internetdan ilk foydalangan davringizni eslang.",
        options: [
            { text: "Uy kompyuteri", score: 2005 },
            { text: "Internet klub kompyuteri", score: 2010 },
            { text: "Tugmali telefon", score: 2012 },
            { text: "Sensorli telefon", score: 2018 },
            { text: "Planshet", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 23,
        category: "Ijtimoiy tarmoqlar",
        question: "Qaysi ijtimoiy tarmoqdan birinchi bo'lib foydalangansiz?",
        description: "Internetdagi ilk profilingiz yoki akkauntingizni eslang.",
        options: [
            { text: "Odnoklassniki", score: 2010 },
            { text: "Facebook", score: 2012 },
            { text: "Instagram", score: 2018 },
            { text: "TikTok", score: 2022 },
            { text: "Telegram", score: 2020 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 24,
        category: "Transport",
        question: "Bolaligingizda oilangiz ko'proq qaysi mashinada yurgan?",
        description: "Oilaviy safarlar va kundalik yo'l yurishlaringizni eslang.",
        options: [
            { text: "Nexia", score: 2005 },
            { text: "Damas", score: 2010 },
            { text: "Matiz", score: 2012 },
            { text: "Spark", score: 2018 },
            { text: "Cobalt", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 25,
        category: "Televizor",
        question: "Bolaligingizda televizorda ko'proq qaysi turdagi ko'rsatuvlarni tomosha qilardingiz?",
        description: "Uyda televizor qarshisida o'tkazgan vaqtlaringizni eslang.",
        options: [
            { text: "Multfilmlar", score: 2005 },
            { text: "Bolalar ko'rsatuvlari", score: 2010 },
            { text: "Musiqiy dasturlar", score: 2015 },
            { text: "Seriallar", score: 2020 },
            { text: "YouTube videolari", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 26,
        category: "Bolalik xotiralari",
        question: "Bolaligingizda yozgi ta'tilni ko'proq qayerda o'tkazardingiz?",
        description: "Yozgi ta'tildagi odatiy kunlaringizni eslang.",
        options: [
            { text: "Buvimnikida, qishloqda", score: 2005 },
            { text: "Shahar hovlisida", score: 2010 },
            { text: "Oromgohda", score: 2015 },
            { text: "Oilaviy sayohatlarda", score: 2020 },
            { text: "Uyda kompyuter yoki telefon bilan", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 27,
        category: "Bolalik xotiralari",
        question: "Bolaligingizda yomg'ir yog'ganida nima qilishni yoqtirardingiz?",
        description: "Yomg'irli kunlardagi bolalik mashg'ulotlaringizni eslang.",
        options: [
            { text: "Ko'lmaklarda sakrash", score: 2005 },
            { text: "Derazadan yomg'ir tomosha qilish", score: 2010 },
            { text: "Qog'oz qayiq yasash", score: 2000 },
            { text: "Uyda multfilm ko'rish", score: 2015 },
            { text: "Telefon yoki planshetda o'ynash", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 28,
        category: "Bolalik xotiralari",
        question: "Bolaligingizda qaysi uy yumushini bajarishni yoqtirardingiz?",
        description: "Uyda kattalarga yordam bergan paytlaringizni eslang.",
        options: [
            { text: "Gullarni sug'orish", score: 2005 },
            { text: "Dasturxon yozish", score: 2000 },
            { text: "Do'konga borish", score: 2010 },
            { text: "Ukam yoki singlimga qarash", score: 2015 },
            { text: "Xonamni tartibga keltirish", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 29,
        category: "Bolalik xotiralari",
        question: "Bolaligingizda qaysi hayvonni boqishni orzu qilardingiz?",
        description: "Uy hayvonlariga bo'lgan qiziqishingizni eslang.",
        options: [
            { text: "Mushuk", score: 2005 },
            { text: "It", score: 2010 },
            { text: "Quyon", score: 2000 },
            { text: "To'tiqush", score: 2015 },
            { text: "Baliq", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 30,
        category: "Bolalik xotiralari",
        question: "Bolaligingizda qaysi faslni eng ko'p kutardingiz?",
        description: "Yil davomida sizga yoqqan fasl va uning sabablarini eslang.",
        options: [
            { text: "Yoz — ta'til uchun", score: 2005 },
            { text: "Qish — qor uchun", score: 2010 },
            { text: "Bahor — Navro'z uchun", score: 2000 },
            { text: "Kuz — maktab boshlanishi uchun", score: 2015 },
            { text: "Barcha fasllar yoqardi", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 31,
        category: "Maktab hayoti",
        question: "Maktabda qaysi fan darsini kutishni yoqtirardingiz?",
        description: "Dars jadvalidagi eng sevimli faningizni eslang.",
        options: [
            { text: "Jismoniy tarbiya", score: 2005 },
            { text: "Tasviriy san'at", score: 2010 },
            { text: "Matematika", score: 2000 },
            { text: "Informatika", score: 2015 },
            { text: "Ingliz tili", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 32,
        category: "Maktab hayoti",
        question: "Maktabdagi tanaffusda odatda qayerda bo'lardingiz?",
        description: "Darslar orasidagi tanaffusdagi odatlaringizni eslang.",
        options: [
            { text: "Maktab hovlisida", score: 2005 },
            { text: "Sinf xonasida", score: 2010 },
            { text: "Maktab oshxonasida", score: 2000 },
            { text: "Sport maydonchasida", score: 2015 },
            { text: "Do'stlar bilan yo'lakda", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 33,
        category: "Maktab hayoti",
        question: "Maktabda yozuv yozish uchun qaysi ruchkadan foydalangansiz?",
        description: "O'quv qurollaringiz orasidagi ruchkalarni eslang.",
        options: [
            { text: "Oddiy ko'k sharikli ruchka", score: 2005 },
            { text: "Qizil ruchka", score: 2000 },
            { text: "Gel ruchka", score: 2010 },
            { text: "Ko'p rangli ruchka", score: 2015 },
            { text: "O'chiriladigan ruchka", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 34,
        category: "Maktab hayoti",
        question: "Maktabdagi daftarlaringiz muqovasida nimalar tasvirlangan bo'lardi?",
        description: "Daftar tanlashda yoqtirgan rasmlaringizni eslang.",
        options: [
            { text: "Mashhur futbolchilar", score: 2005 },
            { text: "Multfilm qahramonlari", score: 2010 },
            { text: "Mashinalar", score: 2000 },
            { text: "Tabiat manzaralari", score: 2015 },
            { text: "Oddiy rangli muqova", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 35,
        category: "Maktab hayoti",
        question: "Maktabda qaysi tadbirda qatnashishni yoqtirardingiz?",
        description: "Maktabdagi bayram va musobaqalarni eslang.",
        options: [
            { text: "Sport musobaqasi", score: 2005 },
            { text: "She'rxonlik", score: 2000 },
            { text: "Raqs chiqishlari", score: 2010 },
            { text: "Fan olimpiadasi", score: 2015 },
            { text: "Iste'dodlar tanlovi", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 36,
        category: "Bayramlar",
        question: "Tug'ilgan kuningizda qaysi tortni tanlashni yoqtirardingiz?",
        description: "Bolalikdagi tug'ilgan kun dasturxonini eslang.",
        options: [
            { text: "Medovik", score: 2005 },
            { text: "Napoleon", score: 2000 },
            { text: "Shokoladli tort", score: 2010 },
            { text: "Mevali tort", score: 2015 },
            { text: "Rangli bezakli kremli tort", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 37,
        category: "Bayramlar",
        question: "Hayit bayramida bolaligingizda nimani ko'proq kutardingiz?",
        description: "Hayit kunlaridagi oilaviy an'analarni eslang.",
        options: [
            { text: "Kattalardan hayitlik olish", score: 2005 },
            { text: "Qarindoshlarni ziyorat qilish", score: 2000 },
            { text: "Bayram shirinliklari", score: 2010 },
            { text: "Yangi kiyim kiyish", score: 2015 },
            { text: "Do'stlar bilan bayram sayli", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 38,
        category: "Bayramlar",
        question: "Mustaqillik bayramini bolaligingizda qayerda nishonlagansiz?",
        description: "Bayram munosabati bilan bo'lgan tadbirlarni eslang.",
        options: [
            { text: "Shahar markazidagi saylda", score: 2005 },
            { text: "Mahalla tadbirida", score: 2000 },
            { text: "Maktabdagi konsertda", score: 2010 },
            { text: "Oilam bilan uyda", score: 2015 },
            { text: "Ommaviy tomoshalarda", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 39,
        category: "Yeguliklar",
        question: "Bolaligingizda qaysi muzqaymoq turini yoqtirardingiz?",
        description: "Yozda sotib olgan muzqaymoqlaringizni eslang.",
        options: [
            { text: "Stakanchadagi plombir", score: 2005 },
            { text: "Qaymoqli briket", score: 2000 },
            { text: "Shokoladli muzqaymoq", score: 2010 },
            { text: "Mevali muzqaymoq", score: 2015 },
            { text: "Tayoqchali qoplamali muzqaymoq", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 40,
        category: "Yeguliklar",
        question: "Bolaligingizda qaysi ichimlikni ko'proq ichardingiz?",
        description: "Uyda yoki ko'chada ichgan ichimliklaringizni eslang.",
        options: [
            { text: "Uy kompoti", score: 2005 },
            { text: "Choy", score: 2000 },
            { text: "Gazlangan limonad", score: 2010 },
            { text: "Qadoqlangan sharbat", score: 2015 },
            { text: "Mevali ichimlik", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 41,
        category: "Yeguliklar",
        question: "Uyda tayyorlangan qaysi taomni dam olish kunlari kutardingiz?",
        description: "Oilaviy dam olish kunlaridagi taomlarni eslang.",
        options: [
            { text: "Manti", score: 2005 },
            { text: "Chuchvara", score: 2000 },
            { text: "Lag'mon", score: 2010 },
            { text: "Somsa", score: 2015 },
            { text: "Mazza qilib tayyorlangan pizza", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 42,
        category: "Musiqa",
        question: "Bayramlarda qaysi turdagi musiqaga raqs tushardingiz?",
        description: "Oilaviy yig'in va bayramlardagi musiqalarni eslang.",
        options: [
            { text: "O'zbek xalq qo'shiqlari", score: 2005 },
            { text: "Estrada qo'shiqlari", score: 2010 },
            { text: "Pop musiqa", score: 2015 },
            { text: "Remikslar", score: 2020 },
            { text: "TikTok trend musiqalari", score: 2023 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 43,
        category: "Musiqa",
        question: "Musiqani do'stlaringizga qanday ulashardingiz?",
        description: "Bir-biringizga musiqa yuborish odatlaringizni eslang.",
        options: [
            { text: "Bluetooth orqali", score: 2010 },
            { text: "Xotira kartasi orqali", score: 2005 },
            { text: "Disk yoki fleshka orqali", score: 2012 },
            { text: "Telegram orqali", score: 2018 },
            { text: "Havola yuborish orqali", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 44,
        category: "Internet",
        question: "Internetdan rasm yoki suratlarni qaysi saytdan qidirardingiz?",
        description: "Internetda rasm izlagan dastlabki tajribangizni eslang.",
        options: [
            { text: "Google Images", score: 2010 },
            { text: "Yandex Images", score: 2012 },
            { text: "Pinterest", score: 2018 },
            { text: "Instagram", score: 2020 },
            { text: "TikTok", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 45,
        category: "Internet",
        question: "Internetda video ko'rish uchun qaysi platformadan foydalangansiz?",
        description: "Onlayn videolarni tomosha qilish odatingizni eslang.",
        options: [
            { text: "YouTube", score: 2010 },
            { text: "Rutube", score: 2012 },
            { text: "Vimeo", score: 2015 },
            { text: "Instagram Reels", score: 2020 },
            { text: "TikTok", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 46,
        category: "Internet",
        question: "Internetda do'stlaringiz bilan qanday yozishardingiz?",
        description: "Onlayn yozishmalar uchun ishlatgan xizmatlaringizni eslang.",
        options: [
            { text: "ICQ", score: 2005 },
            { text: "Mail.ru Agent", score: 2010 },
            { text: "Skype", score: 2012 },
            { text: "WhatsApp", score: 2018 },
            { text: "Telegram", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 47,
        category: "Texnologiya",
        question: "Uyda suratga olish uchun qaysi qurilmadan foydalangansiz?",
        description: "Bolalikdagi oilaviy suratlar qanday olinganini eslang.",
        options: [
            { text: "Plyonkali fotoapparat", score: 2000 },
            { text: "Raqamli fotoapparat", score: 2005 },
            { text: "Tugmali telefon kamerasi", score: 2010 },
            { text: "Sensorli telefon kamerasi", score: 2015 },
            { text: "Old kamera bilan selfi", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 48,
        category: "Texnologiya",
        question: "Uyda film yoki multfilmni qaysi vositada tomosha qilganingizni eslaysizmi?",
        description: "Oilaviy tomosha uchun ishlatilgan qurilmalarni eslang.",
        options: [
            { text: "Videokassetali pleer", score: 2000 },
            { text: "DVD pleer", score: 2005 },
            { text: "Televizor kanallari", score: 2010 },
            { text: "Kompyuter", score: 2015 },
            { text: "Smart TV ilovalari", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 49,
        category: "Transport",
        question: "Bolaligingizda uzoq yo'lga ko'proq qaysi transportda chiqqansiz?",
        description: "Oilaviy safarlardagi transport vositalarini eslang.",
        options: [
            { text: "Poyezd", score: 2005 },
            { text: "Avtobus", score: 2000 },
            { text: "Oilaviy yengil mashina", score: 2010 },
            { text: "Samolyot", score: 2015 },
            { text: "Shaharlararo mikroavtobus", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 50,
        category: "Transport",
        question: "Maktabga borish uchun ko'proq qanday yo'l tutardingiz?",
        description: "Maktabga qatnash yo'lingizni va transportni eslang.",
        options: [
            { text: "Piyoda borardim", score: 2005 },
            { text: "Ota-onam mashinada olib borardi", score: 2010 },
            { text: "Maktab avtobusida borardim", score: 2015 },
            { text: "Jamoat transportida borardim", score: 2000 },
            { text: "Velosipedda borardim", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 211,
        category: "Bolalikdagi taomlar",
        question: "Bolaligingizda nonushtada ko‘proq nima yerdingiz?",
        description: "Nonushta odatlari oilaviy turmush tarzi va davrga qarab farq qilgan.",
        options: [
            { text: "Non va qaymoq", score: 2000 },
            { text: "Sutli bo‘tqa", score: 2005 },
            { text: "Tuxum va non", score: 2010 },
            { text: "Shirin choy va pechenye", score: 2015 },
            { text: "Yorma yoki tayyor nonushta", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 212,
        category: "Bolalikdagi taomlar",
        question: "Uyda sharbatni ko‘proq qanday tayyorlashardi?",
        description: "Uy sharoitida ichimlik tayyorlash usullari avlodlar orasida o‘zgarib borgan.",
        options: [
            { text: "Mevalarni siqib", score: 2000 },
            { text: "Kompot qaynatib", score: 2005 },
            { text: "Tayyor sharbat sotib olib", score: 2010 },
            { text: "Paketdagi sharbatdan", score: 2015 },
            { text: "Blenderda meva aralashtirib", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 213,
        category: "Bolalikdagi taomlar",
        question: "Yoz kunlari ko‘proq qaysi sovuq ichimlikni ichardingiz?",
        description: "Issiq kunlarda bolalar orasida turli uy ichimliklari va do‘kon mahsulotlari mashhur bo‘lgan.",
        options: [
            { text: "Uy kompoti", score: 2000 },
            { text: "Muzdek suv", score: 2005 },
            { text: "Gazlangan ichimlik", score: 2010 },
            { text: "Paketli sharbat", score: 2015 },
            { text: "Mevali smuzi", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 214,
        category: "Bayramlar",
        question: "Tug‘ilgan kuningizda tort ustiga nima qo‘yishardi?",
        description: "Tug‘ilgan kun tortlari va ularni bezash usullari vaqt o‘tishi bilan o‘zgargan.",
        options: [
            { text: "Oddiy shamlar", score: 2000 },
            { text: "Rangli shamlar", score: 2005 },
            { text: "Raqam shaklidagi shamlar", score: 2010 },
            { text: "Maxsus yozuvli bezaklar", score: 2015 },
            { text: "Mavzuli dekor va figuralar", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 215,
        category: "Bayramlar",
        question: "Bayramlarda tabriklarni ko‘proq qanday olardingiz?",
        description: "Tabrik yuborish usullari telefon va internet rivojlanishi bilan o‘zgargan.",
        options: [
            { text: "Yuzma-yuz tabriklash", score: 2000 },
            { text: "Telefon qo‘ng‘irog‘i", score: 2005 },
            { text: "SMS xabar", score: 2010 },
            { text: "Telegram yoki boshqa messenjer", score: 2015 },
            { text: "Ijtimoiy tarmoqdagi video yoki post", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 216,
        category: "Uy hayoti",
        question: "Uyda vaqtni bilish uchun ko‘proq nimaga qarardingiz?",
        description: "Soat va vaqtni ko‘rsatadigan qurilmalar har bir uyda turlicha bo‘lgan.",
        options: [
            { text: "Devordagi soat", score: 2000 },
            { text: "Qo‘l soati", score: 2005 },
            { text: "Telefon ekrani", score: 2010 },
            { text: "Kompyuter ekrani", score: 2015 },
            { text: "Aqlli soat", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 217,
        category: "Uy hayoti",
        question: "Uyda suratlarni ko‘proq qayerda saqlardingiz?",
        description: "Oilaviy suratlarni saqlash usullari raqamli texnologiyalar bilan o‘zgargan.",
        options: [
            { text: "Qog‘oz fotoalbomda", score: 2000 },
            { text: "Fotoapparat plyonkasida", score: 2005 },
            { text: "Kompyuter papkasida", score: 2010 },
            { text: "Telefon galereyasida", score: 2015 },
            { text: "Bulutli xotirada", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 218,
        category: "Uy hayoti",
        question: "Uyda mehmon kutishdan oldin ko‘proq nima qilinardi?",
        description: "Mehmon kutish odatlari oilaviy an'analar bilan bog‘liq.",
        options: [
            { text: "Hovli va uy supurilardi", score: 2000 },
            { text: "Dasturxon tayyorlanardi", score: 2005 },
            { text: "Shirinliklar xarid qilinardi", score: 2010 },
            { text: "Maxsus taomlar tayyorlanardi", score: 2015 },
            { text: "Uy bezaklari ham tayyorlanardi", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 219,
        category: "Maktab xotiralari",
        question: "Maktabda yozuv mashqlarini ko‘proq qaysi ruchkada bajargansiz?",
        description: "Maktab anjomlari va yozish vositalari o‘quvchilar xotirasida qoladigan narsalardan biridir.",
        options: [
            { text: "Siyohli ruchka", score: 2000 },
            { text: "Oddiy sharikli ruchka", score: 2005 },
            { text: "Rangli gel ruchka", score: 2010 },
            { text: "Avtomatik ruchka", score: 2015 },
            { text: "Rangli marker-ruchka", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 220,
        category: "Maktab xotiralari",
        question: "Maktabda daftarlaringizni qanday bezatardingiz?",
        description: "Daftar muqovasi va bezaklari o‘quvchilarning ijodkorligini ko‘rsatgan.",
        options: [
            { text: "Oddiy muqova bilan", score: 2000 },
            { text: "Rangli qog‘oz yopishtirib", score: 2005 },
            { text: "Stikerlar bilan", score: 2010 },
            { text: "Rasmlar chizib", score: 2015 },
            { text: "Tayyor dizaynli muqova bilan", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 221,
        category: "Maktab xotiralari",
        question: "Darsda xarita yoki rasmlarni ko‘proq qanday ko‘rardingiz?",
        description: "O‘qituvchilar mavzuni tushuntirishda turli ko‘rgazmali vositalardan foydalanishgan.",
        options: [
            { text: "Devor xaritasida", score: 2000 },
            { text: "Darslikdagi rasmlarda", score: 2005 },
            { text: "Qog‘oz plakatlarda", score: 2010 },
            { text: "Proyektor orqali", score: 2015 },
            { text: "Interaktiv elektron doskada", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 222,
        category: "Maktab xotiralari",
        question: "Maktabda diktant yozishga qanday tayyorlanardingiz?",
        description: "Diktantga tayyorgarlik usullari o‘quvchilarning kundalik o‘qish odatlarini eslatadi.",
        options: [
            { text: "Matnni qayta-qayta ko‘chirib", score: 2000 },
            { text: "So‘zlarni yodlab", score: 2005 },
            { text: "Ota-onam bilan mashq qilib", score: 2010 },
            { text: "Telefon orqali matn o‘qib", score: 2015 },
            { text: "Onlayn mashqlar bajarib", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 223,
        category: "Sport",
        question: "Bolaligingizda futbol o‘yinini ko‘proq qayerda o‘ynardingiz?",
        description: "Mahalla va maktabdagi sport maydonlari bolalar o‘yinlari uchun muhim joy bo‘lgan.",
        options: [
            { text: "Ko‘cha yoki mahallada", score: 2000 },
            { text: "Maktab hovlisida", score: 2005 },
            { text: "Mahalla stadionida", score: 2010 },
            { text: "Sport zalida", score: 2015 },
            { text: "Maxsus futbol maydonida", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 224,
        category: "Sport",
        question: "Sport musobaqalarini ko‘proq qayerdan tomosha qilardingiz?",
        description: "Sport tomosha qilish uchun televizor va internetdan foydalanish odatlari o‘zgargan.",
        options: [
            { text: "Oddiy televizordan", score: 2000 },
            { text: "Kabel televideniyesidan", score: 2005 },
            { text: "Kompyuterdan", score: 2010 },
            { text: "Telefon orqali internetdan", score: 2015 },
            { text: "Onlayn striming xizmatidan", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 225,
        category: "Sport",
        question: "Maktabdagi jismoniy tarbiya darsida qaysi mashqni ko‘proq bajargansiz?",
        description: "Jismoniy tarbiya darslari turli sport mashqlari va o‘yinlardan tashkil topgan.",
        options: [
            { text: "Safda yurish va yugurish", score: 2000 },
            { text: "Turnikda mashq qilish", score: 2005 },
            { text: "To‘p bilan mashqlar", score: 2010 },
            { text: "Estafeta musobaqalari", score: 2015 },
            { text: "Sport trenajyorlari bilan mashqlar", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 226,
        category: "Texnologiya",
        question: "Kompyuterda matn yozish uchun qaysi dasturdan foydalangansiz?",
        description: "Matn muharrirlari kompyuterdan foydalanish tajribasida muhim o‘rin tutadi.",
        options: [
            { text: "WordPad", score: 2000 },
            { text: "Microsoft Word eski versiyalari", score: 2005 },
            { text: "Microsoft Word yangi versiyalari", score: 2010 },
            { text: "Google Docs", score: 2015 },
            { text: "Onlayn matn muharrirlari", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 227,
        category: "Texnologiya",
        question: "Kompyuterda fayllarni ko‘proq qayerda saqlardingiz?",
        description: "Fayllarni saqlash usullari kompyuter va internet imkoniyatlari bilan kengaygan.",
        options: [
            { text: "Kompyuterning qattiq diskida", score: 2000 },
            { text: "CD yoki DVD diskda", score: 2005 },
            { text: "USB fleshkada", score: 2010 },
            { text: "Telefon xotirasida", score: 2015 },
            { text: "Bulutli xotirada", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 228,
        category: "Texnologiya",
        question: "Internetdan rasm yuklab olish uchun ko‘proq qaysi saytdan foydalangansiz?",
        description: "Rasm qidirish saytlari internetdan foydalanish odatlarining bir qismidir.",
        options: [
            { text: "Google Images", score: 2000 },
            { text: "Yandex Images", score: 2005 },
            { text: "Pinterest", score: 2010 },
            { text: "Instagram", score: 2015 },
            { text: "TikTok yoki boshqa platformalar", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 229,
        category: "Texnologiya",
        question: "Kompyuteringizda qaysi operatsion tizimdan foydalangansiz?",
        description: "Kompyuter operatsion tizimlari foydalanuvchilarning texnologik xotiralarini eslatishi mumkin.",
        options: [
            { text: "Windows XP", score: 2000 },
            { text: "Windows 7", score: 2005 },
            { text: "Windows 8 yoki 8.1", score: 2010 },
            { text: "Windows 10", score: 2015 },
            { text: "Windows 11", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 230,
        category: "Texnologiya",
        question: "Internet tezligini tekshirish uchun qaysi usuldan foydalangansiz?",
        description: "Internet tezligini bilish vositalari va xizmatlari vaqt o‘tishi bilan ommalashgan.",
        options: [
            { text: "Sayt ochilishiga qarab", score: 2000 },
            { text: "Yuklab olish vaqtiga qarab", score: 2005 },
            { text: "Speedtest sayti orqali", score: 2010 },
            { text: "Telefon ilovasi orqali", score: 2015 },
            { text: "Router yoki maxsus ilova orqali", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 231,
        category: "Internet",
        question: "Internetda kulgili rasmlarni ko‘proq qayerdan ko‘rardingiz?",
        description: "Mem va kulgili rasmlar tarqaladigan platformalar yillar davomida o‘zgargan.",
        options: [
            { text: "Forum va veb-saytlardan", score: 2000 },
            { text: "Odnoklassniki sahifalaridan", score: 2005 },
            { text: "Facebook sahifalaridan", score: 2010 },
            { text: "Instagram sahifalaridan", score: 2015 },
            { text: "TikTok va qisqa videolardan", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 232,
        category: "Internet",
        question: "Do‘stlaringiz bilan guruh bo‘lib yozishish uchun nimadan foydalangansiz?",
        description: "Guruhli suhbat xizmatlari internetdagi muloqot usullarini o‘zgartirgan.",
        options: [
            { text: "SMS guruhidan", score: 2000 },
            { text: "Skype guruhidan", score: 2005 },
            { text: "Facebook guruh chatidan", score: 2010 },
            { text: "Telegram guruhidan", score: 2015 },
            { text: "Discord yoki boshqa zamonaviy chatdan", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 233,
        category: "Internet",
        question: "Internetda video ko‘rish uchun dastlab qaysi qurilmadan foydalangansiz?",
        description: "Videolarni tomosha qilish imkoniyatlari kompyuterdan mobil qurilmalargacha kengaygan.",
        options: [
            { text: "Uy kompyuteridan", score: 2000 },
            { text: "Noutbukdan", score: 2005 },
            { text: "Planshetdan", score: 2010 },
            { text: "Oddiy smartfondan", score: 2015 },
            { text: "Katta ekranli zamonaviy telefondan", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 234,
        category: "Internet",
        question: "Internetdan qo‘shiq tinglashda qaysi xizmatni ko‘proq ishlatgansiz?",
        description: "Musiqa tinglash xizmatlari internet rivojlanishi bilan turlicha ko‘rinish olgan.",
        options: [
            { text: "Musiqa saytlaridan", score: 2000 },
            { text: "YouTube'dan", score: 2005 },
            { text: "SoundCloud'dan", score: 2010 },
            { text: "Telegram kanallaridan", score: 2015 },
            { text: "Spotify yoki boshqa striming xizmatidan", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 235,
        category: "Internet",
        question: "Internetda biror narsa sotib olish uchun qaysi usuldan foydalangansiz?",
        description: "Onlayn xarid xizmatlari va to‘lov imkoniyatlari vaqt o‘tishi bilan rivojlangan.",
        options: [
            { text: "Internetdan foydalanmaganman", score: 2000 },
            { text: "E'lonlar orqali sotuvchi bilan bog‘langanman", score: 2005 },
            { text: "Veb-sayt orqali buyurtma berganman", score: 2010 },
            { text: "Mobil ilova orqali xarid qilganman", score: 2015 },
            { text: "Marketpleys orqali buyurtma qilganman", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 236,
        category: "Ko‘ngilochar mashg‘ulotlar",
        question: "Uyda zerikkaningizda ko‘proq nima bilan shug‘ullanardingiz?",
        description: "Bo‘sh vaqtni o‘tkazish odatlari bolalik davriga qarab turlicha bo‘lgan.",
        options: [
            { text: "Kitob yoki jurnal o‘qish", score: 2000 },
            { text: "Rasm chizish", score: 2005 },
            { text: "Televizor ko‘rish", score: 2010 },
            { text: "Kompyuter yoki telefon o‘yinlari", score: 2015 },
            { text: "Internet videolari va ijtimoiy tarmoqlar", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 237,
        category: "Ko‘ngilochar mashg‘ulotlar",
        question: "Bolaligingizda rasm chizish uchun ko‘proq nimadan foydalanardingiz?",
        description: "Rasm chizish vositalari bolalarning ijodiy mashg‘ulotlarida muhim bo‘lgan.",
        options: [
            { text: "Oddiy qalam", score: 2000 },
            { text: "Rangli qalamlar", score: 2005 },
            { text: "Flomasterlar", score: 2010 },
            { text: "Bo‘yoqlar", score: 2015 },
            { text: "Planshet yoki raqamli ruchka", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 238,
        category: "Ko‘ngilochar mashg‘ulotlar",
        question: "Kitob o‘qishni ko‘proq qaysi shaklda yoqtirardingiz?",
        description: "Kitob o‘qishning qog‘oz va elektron shakllari turli davrlarda ishlatilgan.",
        options: [
            { text: "Kutubxonadan olingan kitob", score: 2000 },
            { text: "Uyda sotib olingan kitob", score: 2005 },
            { text: "Jurnal yoki gazeta", score: 2010 },
            { text: "Telefondagi elektron kitob", score: 2015 },
            { text: "Audiokitob", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 239,
        category: "Ko‘ngilochar mashg‘ulotlar",
        question: "Oilaviy filmlarni ko‘proq qanday tomosha qilardingiz?",
        description: "Oilaviy kino tomosha qilish vositalari texnologiya bilan birga o‘zgargan.",
        options: [
            { text: "Televizorda efir orqali", score: 2000 },
            { text: "Videokassetadan", score: 2005 },
            { text: "DVD diskdan", score: 2010 },
            { text: "Kompyuter yoki noutbukdan", score: 2015 },
            { text: "Onlayn striming xizmatidan", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 240,
        category: "Ko‘ngilochar mashg‘ulotlar",
        question: "Bolaligingizda qo‘l mehnati bilan nima yasashni yoqtirardingiz?",
        description: "Qo‘l mehnati mashg‘ulotlari bolalarning ijodiy xotiralarida saqlanib qoladi.",
        options: [
            { text: "Qog‘ozdan samolyot", score: 2000 },
            { text: "Qog‘ozdan turli shakllar", score: 2005 },
            { text: "Loy yoki plastilindan buyumlar", score: 2010 },
            { text: "Munchoq yoki bezaklar", score: 2015 },
            { text: "Konstruktorlardan modellar", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 241,
        category: "Sayohat va dam olish",
        question: "Oilaviy sayohatga chiqqanda ko‘proq qayerda dam olardingiz?",
        description: "Oilaviy dam olish joylari har bir oilaning imkoniyati va odatlariga bog‘liq bo‘lgan.",
        options: [
            { text: "Qishloqdagi qarindoshlar uyida", score: 2000 },
            { text: "Tog‘ yoki tabiat qo‘ynida", score: 2005 },
            { text: "Daryo yoki ko‘l bo‘yida", score: 2010 },
            { text: "Dam olish maskanida", score: 2015 },
            { text: "Mehmonxona yoki turistik hududda", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 242,
        category: "Sayohat va dam olish",
        question: "Safarga chiqqanda yo‘lni qanday topardingiz?",
        description: "Yo‘l topish vositalari qog‘oz xaritadan telefon navigatsiyasigacha rivojlangan.",
        options: [
            { text: "Odamlardan so‘rab", score: 2000 },
            { text: "Qog‘oz xaritadan foydalanib", score: 2005 },
            { text: "Yo‘l belgilariga qarab", score: 2010 },
            { text: "Telefon xaritasi orqali", score: 2015 },
            { text: "GPS navigatsiya ilovasi orqali", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 243,
        category: "Sayohat va dam olish",
        question: "Safar xotiralarini ko‘proq qanday saqlab qolardingiz?",
        description: "Sayohat xotiralarini saqlash usullari fotoapparat va raqamli qurilmalar bilan o‘zgargan.",
        options: [
            { text: "Yodda saqlab, hikoya qilib", score: 2000 },
            { text: "Qog‘oz suratlar bilan", score: 2005 },
            { text: "Raqamli fotoapparat bilan", score: 2010 },
            { text: "Telefon suratlari bilan", score: 2015 },
            { text: "Video va ijtimoiy tarmoq postlari bilan", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 244,
        category: "Sayohat va dam olish",
        question: "Yozgi ta'tilda ko‘proq qaysi mashg‘ulot bilan band bo‘lardingiz?",
        description: "Yozgi ta'til bolalar uchun o‘yin, sayohat va yangi mashg‘ulotlar davri bo‘lgan.",
        options: [
            { text: "Qarindoshlarinikiga borish", score: 2000 },
            { text: "Ko‘chada do‘stlar bilan o‘ynash", score: 2005 },
            { text: "Kitob o‘qish yoki rasm chizish", score: 2010 },
            { text: "Kompyuter yoki telefon o‘yinlari", score: 2015 },
            { text: "Onlayn kurs va videolar ko‘rish", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 245,
        category: "Sayohat va dam olish",
        question: "Tabiat qo‘yniga chiqqanda ko‘proq nima qilishni yoqtirardingiz?",
        description: "Tabiatdagi dam olish mashg‘ulotlari bolalik xotiralarining bir qismidir.",
        options: [
            { text: "Gul va o‘simliklarni tomosha qilish", score: 2000 },
            { text: "To‘p o‘ynash", score: 2005 },
            { text: "Baliq ovlash", score: 2010 },
            { text: "Suratga tushish", score: 2015 },
            { text: "Video olish va ulashish", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 246,
        category: "Kundalik hayot",
        question: "Ertalab uyg‘onish uchun ko‘proq nimadan foydalanardingiz?",
        description: "Uyg‘onish odatlari va budilnik qurilmalari vaqt o‘tishi bilan o‘zgargan.",
        options: [
            { text: "Oila a'zolarim uyg‘otardi", score: 2000 },
            { text: "Mexanik budilnik", score: 2005 },
            { text: "Elektron budilnik", score: 2010 },
            { text: "Telefon budilnigi", score: 2015 },
            { text: "Aqlli soat yoki telefon yordamchisi", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 247,
        category: "Kundalik hayot",
        question: "Do‘konga borganda xaridlar ro‘yxatini qanday eslab qolardingiz?",
        description: "Xarid ro‘yxatini tuzish va eslab qolish usullari kundalik hayotda turlicha bo‘lgan.",
        options: [
            { text: "Yodda saqlab", score: 2000 },
            { text: "Qog‘ozga yozib", score: 2005 },
            { text: "Daftarga qayd qilib", score: 2010 },
            { text: "Telefon eslatmalariga yozib", score: 2015 },
            { text: "Maxsus xarid ilovasidan foydalanib", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 248,
        category: "Kundalik hayot",
        question: "Uyda ob-havoni bilish uchun ko‘proq nimadan foydalanardingiz?",
        description: "Ob-havo ma'lumotlarini olish vositalari televideniyedan mobil ilovalargacha o‘zgargan.",
        options: [
            { text: "Derazadan qarab", score: 2000 },
            { text: "Radio orqali", score: 2005 },
            { text: "Televizordagi ob-havo xabaridan", score: 2010 },
            { text: "Internet saytidan", score: 2015 },
            { text: "Telefon ob-havo ilovasidan", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 249,
        category: "Kundalik hayot",
        question: "Uyda biror narsani ta'mirlash kerak bo‘lsa, ko‘proq nima qilinardi?",
        description: "Uy-ro‘zg‘or buyumlarini ta'mirlashda oilalar turli usullardan foydalanishgan.",
        options: [
            { text: "Oila a'zolari o‘zlari tuzatishardi", score: 2000 },
            { text: "Mahalladagi ustaga murojaat qilishardi", score: 2005 },
            { text: "Maxsus ta'mirlash ustaxonasiga olib borishardi", score: 2010 },
            { text: "Internetdan yo‘riqnoma izlashardi", score: 2015 },
            { text: "Video darslik orqali o‘rganishardi", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
    {
        id: 250,
        category: "Kundalik hayot",
        question: "Biror yangi so‘zning ma'nosini bilmoqchi bo‘lsangiz, nimadan foydalanardingiz?",
        description: "So‘z ma'nosini izlash usullari bosma lug‘atlardan onlayn tarjimonlargacha rivojlangan.",
        options: [
            { text: "Bosma lug‘atdan", score: 2000 },
            { text: "O‘qituvchi yoki kattalardan so‘rab", score: 2005 },
            { text: "Kompyuterdagi lug‘atdan", score: 2010 },
            { text: "Google tarjimondan", score: 2015 },
            { text: "Telefon tarjimon ilovasi yoki AI yordamchisidan", score: 2022 },
            { text: "🤔 Eslay olmayman / Bilmayman", score: null }
        ]
    },
];

// Savollar ID raqamlarini avtomatik 1 dan boshlab tartiblash
questionBank.forEach((question, index) => {
    question.id = index + 1;
});

console.log("AgeQuest savollari:", questionBank.length);
