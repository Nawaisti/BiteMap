/**
 * BiteMap JavaScript
 * Phase 02 - Shared application entry point
 */
'use strict';

// ==========================================
// Local Restaurant Data
// (Single canonical source. Do NOT duplicate.)
// Fields sourced strictly from existing HTML content.
// ==========================================

const BITEMAP_RESTAURANTS = [
    {
        id: 'okiru-ramen',
        name: 'Okiru Ramen',
        category: 'Asian Food',
        cuisine: 'Japanese • Ramen Bar',
        rating: 4.8,
        distance: 0.8,
        description: 'Bar ramen bernuansa Jepang di Jl. Bandung No. 5 Malang yang menyajikan ramen kaldu Paitan, Shoyu, Tantan, aneka hidangan pembuka, sushi roll, dan hidangan penutup khas.',
        location: 'Jl. Bandung No. 5, Penanggungan, Kec. Klojen, Kota Malang, Jawa Timur 65113',
        latitude: -7.9617932,
        longitude: 112.623681,
        phone: '+62 822-2897-8497',
        website: 'https://linktr.ee/okiruspiritramenbar',
        external_menu_url: 'https://drive.google.com/file/d/1PHc2pjUS3tifwjjVVb4AVqYKjzqEuJOD/view?usp=drivesdk',
        hero_image: 'assets/restaurants/okiru-ramen/source/Screenshot 2026-10-12 234732.png',
        hours: {
            Monday: '10:00 – 22:00',
            Tuesday: '10:00 – 22:00',
            Wednesday: '10:00 – 22:00',
            Thursday: '10:00 – 22:00',
            Friday: '10:00 – 22:00',
            Saturday: '10:00 – 22:00',
            Sunday: '10:00 – 22:00',
        },
        reservation_enabled: true,
        gallery: [
            {
                alt: 'Interior ruang makan bernuansa kayu Jepang dengan lampion chochin di Okiru Ramen',
                src: 'assets/restaurants/okiru-ramen/source/Screenshot 2026-10-12 234732.png',
            },
            {
                alt: 'Detail seni lukisan dinding Jepang dan ornamen kayu di Okiru Ramen',
                src: 'assets/restaurants/okiru-ramen/source/Screenshot 2026-10-12 234812.png',
            },
            {
                alt: 'Salmon Truffle carpaccio disajikan dengan minyak truffle',
                src: 'assets/restaurants/okiru-ramen/source/Screenshot 2026-10-12 234210.png',
            },
            {
                alt: 'Aburi Salmon Roll dengan saus mentai dan tobiko',
                src: 'assets/restaurants/okiru-ramen/source/Screenshot 2026-10-12 234222.png',
            },
            {
                alt: 'Soft-Shell Crab Tempura renyah dengan saus cocolan',
                src: 'assets/restaurants/okiru-ramen/source/Screenshot 2026-10-12 234301.png',
            },
            {
                alt: 'Milk Pudding khas Jepang disajikan dengan es krim vanila dan buah segar',
                src: 'assets/restaurants/okiru-ramen/source/Screenshot 2026-10-12 233541.png',
            },
        ],
        menu: [
            {
                category: 'Paitan Soup Ramen (Rich and Creamy)',
                id: 'menu-paitan',
                items: [
                    {
                        name: 'Wagyu Steak',
                        description: 'Daging premium yang dengan marmer lemak yang halus merata',
                        price: 'Rp 55.000',
                    },
                    {
                        name: 'Wagyu Saikoro',
                        description: 'Daging yang dipotong bentuk cube / dadu dan dibumbui khas Okiru',
                        price: 'Rp 58.000',
                    },
                    {
                        name: 'Chicken Chasu',
                        description: 'Ayam gulung rebus yang dimasak dengan bumbu khas Okiru',
                        price: 'Rp 48.000',
                    },
                ],
            },
            {
                category: 'Shoyu Soup Ramen (Light)',
                id: 'menu-shoyu',
                items: [
                    {
                        name: 'Nitamago',
                        description: 'Telur omega yang di marinasi belasan jam dengan bumbu khas Okiru',
                        price: 'Rp 35.000',
                    },
                    {
                        name: 'Wagyu Saikoro',
                        description: 'Daging yang dipotong bentuk cube / dadu dan dibumbui khas Okiru',
                        price: 'Rp 58.000',
                    },
                    {
                        name: 'Chicken Chasu',
                        description: 'Ayam gulung rebus yang dimasak dengan bumbu khas Okiru',
                        price: 'Rp 48.000',
                    },
                ],
            },
            {
                category: 'Tantan Ramen (Level Spicy 1-5)',
                id: 'menu-tantan',
                items: [
                    {
                        name: 'Wagyu Steak',
                        description: 'Daging premium yang dengan marmer lemak yang halus merata',
                        price: 'Rp 55.000',
                    },
                    {
                        name: 'Wagyu Saikoro',
                        description: 'Daging yang dipotong bentuk cube / dadu dan dibumbui khas Okiru',
                        price: 'Rp 58.000',
                    },
                    {
                        name: 'Chicken Chasu',
                        description: 'Ayam gulung rebus yang dimasak dengan bumbu khas Okiru',
                        price: 'Rp 48.000',
                    },
                ],
            },
            {
                category: 'Dry Ramen',
                id: 'menu-dry-ramen',
                items: [
                    {
                        name: 'Tantan Katsu',
                        description: 'Ramen kuah pedas gurih dengan topping dada ayam tepung',
                        price: 'Rp 55.000',
                    },
                    {
                        name: 'Spicy Cheese',
                        description: 'Ramen kuah keju sedikit pedas dengan toping ayam',
                        price: 'Rp 55.000',
                    },
                    {
                        name: 'Dry Minced Tofu',
                        description: 'Ramen kering dengan topping daging cincang dan tofu',
                        price: 'Rp 45.000',
                    },
                ],
            },
            {
                category: 'Donburi',
                id: 'menu-donburi',
                items: [
                    {
                        name: 'Salmon Belly Don',
                        description: 'Perut salmon dengan tobiko dan beras Jepang',
                        price: 'Rp 65.000',
                    },
                    {
                        name: 'Wagyu Don',
                        description: 'Wagyu dengan telur omega 3 dan beras Jepang',
                        price: 'Rp 68.000',
                    },
                    {
                        name: 'Saikoro Don',
                        description: 'Wagyu saikoro dengan telur omega 3 dan beras Jepang',
                        price: 'Rp 68.000',
                    },
                ],
            },
            {
                category: 'Special Menu',
                id: 'menu-special-menu',
                items: [
                    {
                        name: 'Beef Teppanyaki',
                        description: 'Daging sapi premium yang dimasak langsung di atas pelat besi panas oleh chef ahli, hidangan ini menawarkan rasa gurih dan juicy yang memikat.',
                        price: 'Rp 185.000',
                    },
                    {
                        name: 'Salmon Head',
                        description: 'Kepala salmon yang di masak garlic butter dan irisan daging ham sapi + nasi putih',
                        price: 'Rp 68.000',
                    },
                    {
                        name: 'Salmon Teppanyaki',
                        description: 'Fillet salmon segar yang dimasak langsung di atas pelat besi panas oleh chef ahli, hidangan ini menawarkan rasa gurih dan juicy yang memikat.',
                        price: 'Rp 160.000',
                    },
                ],
            },
            {
                category: 'Kids Meal',
                id: 'menu-kids-meal',
                items: [
                    {
                        name: 'Kids Meal A',
                        description: 'Nasi goreng salmon, nitamago, ebi tempura, acar',
                        price: 'Rp 60.000',
                    },
                    {
                        name: 'Kids Meal B',
                        description: 'Nasi putih Jepang, beef teriyaki, ebi tempura, acar',
                        price: 'Rp 65.000',
                    },
                ],
            },
            {
                category: 'Special Fried Rice',
                id: 'menu-special-fried-rice',
                items: [
                    {
                        name: 'Salmon Fried Rice',
                        description: 'Nasi goreng salmon & telur',
                        price: 'Rp 65.000',
                    },
                    {
                        name: 'Beef Fried Rice',
                        description: 'Nasi goreng daging & telur',
                        price: 'Rp 65.000',
                    },
                    {
                        name: 'Chicken Fried Rice',
                        description: 'Nasi goreng ayam & telur',
                        price: 'Rp 65.000',
                    },
                ],
            },
            {
                category: 'Snack',
                id: 'menu-snacks',
                items: [
                    {
                        name: 'Salmon Truffle',
                        description: 'Potongan salmon yang disajikan dengan minyak truffle sebagai saus',
                        price: 'Rp 58.000',
                    },
                    {
                        name: 'Nori Tempura',
                        description: 'Rumput laut goreng dilapisi tempura khas Okiru',
                        price: 'Rp 25.000',
                    },
                    {
                        name: 'Ebi Tempura',
                        description: 'Udang yang dilapisi dengan adonan tempura digoreng renyah',
                        price: 'Rp 35.000',
                    },
                    {
                        name: 'Ika Karage',
                        description: 'Potongan cumi-cumi yang digoreng dengan tepung hingga renyah di luar dan lembut di dalam',
                        price: 'Rp 30.000',
                    },
                    {
                        name: 'Chicken Karage',
                        description: 'Potongan ayam yang digoreng tepung mempunyai rasa renyah di luar dan juicy di dalam',
                        price: 'Rp 30.000',
                    },
                    {
                        name: 'Salmon Skin',
                        description: 'Kulit salmon di goreng tepung, mempunyai rasa renyah diluar juicy di dalam',
                        price: 'Rp 40.000',
                    },
                    {
                        name: 'Gyoza',
                        description: 'Pangsit Jepang yang diisi dengan daging ayam dan daun kucai',
                        price: 'Rp 35.000',
                    },
                ],
            },
            {
                category: 'Shusi and Desert',
                id: 'menu-shusi-and-desert',
                items: [
                    {
                        name: 'Unagi Roll',
                        description: 'Nori, beras sushi, kanimayo kyuri dan unagi',
                        price: 'Rp 40.000',
                    },
                    {
                        name: 'Aburi Salmon Roll',
                        description: 'Nori, beras sushi, kanimayo, salmon, saus mentai dan tobiko',
                        price: 'Rp 38.000',
                    },
                    {
                        name: 'Spicy Tuna Roll',
                        description: 'Nori, beras sushi, kanimayo timun dan tuna tar tar',
                        price: 'Rp 30.000',
                    },
                    {
                        name: 'Spicy Salmon Roll',
                        description: 'Nori, beras sushi, kanimayo kyuri, tobiko dan spicy salmon',
                        price: 'Rp 35.000',
                    },
                    {
                        name: 'Chesse Cake Green Tea',
                        price: 'Rp 58.000',
                    },
                    {
                        name: 'Chocolate Roulade',
                        price: 'Rp 45.000',
                    },
                    {
                        name: 'Milk Puding',
                        price: 'Rp 40.000',
                    },
                ],
            },
            {
                category: 'Signature Okiru',
                id: 'menu-signature-okiru',
                items: [
                    {
                        name: 'Nami Flower',
                        description: 'Sakura syrup, jasmine tea, lime juice, passion fruit syrup.',
                        price: 'Rp 35.000',
                    },
                    {
                        name: 'Yukari',
                        description: 'Fresh milk, strawberry syrup, lavender syrup, orange juice',
                        price: 'Rp 35.000',
                    },
                    {
                        name: 'Izumi',
                        description: 'Orange juice, almond syrup, rosemerry, cotton candy',
                        price: 'Rp 35.000',
                    },
                    {
                        name: 'Amai Ryokucha',
                        description: 'Matcha powder, freshmilk, earlgrey foam.',
                        price: 'Rp 35.000',
                    },
                ],
            },
            {
                category: 'Juice',
                id: 'menu-juice',
                items: [
                    {
                        name: 'Watermelon Juice',
                        price: 'Rp 25.000',
                    },
                    {
                        name: 'Melon Juice',
                        price: 'Rp 25.000',
                    },
                    {
                        name: 'Apple Juice',
                        price: 'Rp 25.000',
                    },
                    {
                        name: 'Strawberry Juice',
                        price: 'Rp 25.000',
                    },
                    {
                        name: 'Orange Juice',
                        price: 'Rp 25.000',
                    },
                    {
                        name: 'Banana Juice',
                        price: 'Rp 25.000',
                    },
                ],
            },
            {
                category: 'Tea',
                id: 'menu-tea',
                items: [
                    {
                        name: 'Tea (C/H)',
                        price: 'Rp 20.000',
                    },
                    {
                        name: 'Lychee Tea',
                        price: 'Rp 20.000',
                    },
                    {
                        name: 'Lemon Tea',
                        price: 'Rp 20.000',
                    },
                    {
                        name: 'Ocha (C/H)',
                        price: 'Rp 20.000',
                    },
                ],
            },
            {
                category: 'Coffee',
                id: 'menu-coffee',
                items: [
                    {
                        name: 'Americano (C/H)',
                        price: 'Rp 25.000',
                    },
                    {
                        name: 'Coffee Latte',
                        price: 'Rp 25.000',
                    },
                    {
                        name: 'Cappucino',
                        price: 'Rp 25.000',
                    },
                    {
                        name: 'Vanila',
                        price: 'Rp 25.000',
                    },
                    {
                        name: 'Hazelnut',
                        price: 'Rp 25.000',
                    },
                    {
                        name: 'Caramel',
                        price: 'Rp 25.000',
                    },
                    {
                        name: 'Affogato',
                        price: 'Rp 25.000',
                    },
                ],
            },
            {
                category: 'Soda & Mineral',
                id: 'menu-soda-mineral',
                items: [
                    {
                        name: 'Mineral',
                        price: 'Rp 15.000',
                    },
                    {
                        name: 'Cola',
                        price: 'Rp 20.000',
                    },
                    {
                        name: 'Sprite',
                        price: 'Rp 20.000',
                    },
                    {
                        name: 'Sparkling Water',
                        price: 'Rp 25.000',
                    },
                ],
            },
            {
                category: 'Upgrade & Add-On',
                id: 'menu-upgrade-addon',
                items: [
                    {
                        name: 'Upgrade Wagyu MB5',
                        price: '+ Rp 40.000',
                    },
                    {
                        name: 'Upgrade Wagyu MB5 (Beef Teppanyaki)',
                        price: '+ Rp 60.000',
                    },
                    {
                        name: 'Nitamago (Telur Omega 3)',
                        price: '+ Rp 10.000',
                    },
                    {
                        name: 'Shitake (Jamur Rebus)',
                        price: '+ Rp 10.000',
                    },
                    {
                        name: 'Gohan (Nasi Putih dengan Beras Jepang)',
                        price: '+ Rp 10.000',
                    },
                ],
            },
            {
                category: 'Promo Menu',
                id: 'menu-promo',
                items: [
                    {
                        name: 'Unagi Butter Rice',
                        description: 'Unagi Butter Rice has finally landed at Okiru. Comforting, rich, and ready to be enjoyed. (Excluding tax and service)',
                        price: 'Rp 175.000 (excl. tax & service)',
                    },
                    {
                        name: 'Unagi Butter Rice (Add on Beef Wagyu MB5)',
                        description: 'Our Unagi Butter Rice now comes with a premium upgrade add Wagyu MB5 beef on top for the ultimate flavor boost (Excluding tax and service)',
                        price: 'Rp 275.000 (excl. tax & service)',
                    },
                ],
            },
        ],
    },
    {
        id: 'burger-king-ijen-besar-malang',
        name: 'Burger King Ijen Besar Malang',
        category: 'Fast Food',
        cuisine: 'American / Burger',
        rating: 4.5,
        distance: 1.4,
        description: 'Restoran cepat saji Burger King di kawasan Jl. Besar Ijen Malang yang menyajikan burger panggang khas, aneka paket ayam, kentang goreng, dan hidangan penutup dengan fasilitas 24 jam dan drive-thru.',
        location: 'Jl. Besar Ijen No. 84, Oro-oro Dowo, Kec. Klojen, Kota Malang, Jawa Timur 65119',
        latitude: -7.96589,
        longitude: 112.62495,
        phone: '0819-1708-1121',
        website: 'https://bkdelivery.co.id/',
        maps_url: 'https://www.google.com/maps/search/?api=1&query=Burger+King+Ijen+Besar+Malang',
        instagram_url: 'https://www.instagram.com/burgerking.id/',
        external_menu_url: null,
        hero_image: 'assets/restaurants/burger-king-ijen-besar-malang/exterior/Screenshot_20261013_130205_Maps.jpg',
        hours: {
            Monday: '00:00 – 24:00',
            Tuesday: '00:00 – 24:00',
            Wednesday: '00:00 – 24:00',
            Thursday: '00:00 – 24:00',
            Friday: '00:00 – 24:00',
            Saturday: '00:00 – 24:00',
            Sunday: '00:00 – 24:00',
        },
        reservation_enabled: false,
        external_links: [
            {
                label: 'Kunjungi Website Resmi',
                url: 'https://bkdelivery.co.id/',
            },
            {
                label: 'Petunjuk Arah',
                url: 'https://www.google.com/maps/search/?api=1&query=Burger+King+Ijen+Besar+Malang',
            },
            {
                label: 'Instagram Resmi',
                url: 'https://www.instagram.com/burgerking.id/',
            },
        ],
        gallery: [
            {
                alt: 'Pintu masuk dan fasad depan Burger King Ijen Besar Malang',
                src: 'assets/restaurants/burger-king-ijen-besar-malang/exterior/Screenshot_20261013_130407_Maps.jpg',
            },
            {
                alt: 'Area pemesanan kasir dan dapur bersih Burger King Ijen Besar Malang',
                src: 'assets/restaurants/burger-king-ijen-besar-malang/interior/Screenshot_20261013_130233_Maps.jpg',
            },
            {
                alt: 'Es krim sundae vanilla Burger King dengan saus cokelat',
                src: 'assets/restaurants/burger-king-ijen-besar-malang/food/Food1.jpg',
            },
            {
                alt: 'Burger Whopper dengan roti wijen dan sayuran segar di Burger King Ijen',
                src: 'assets/restaurants/burger-king-ijen-besar-malang/food/Food2.jpg',
            },
            {
                alt: 'Burger ayam renyah dengan selada dan saus mayones di Burger King',
                src: 'assets/restaurants/burger-king-ijen-besar-malang/food/Food3.jpg',
            },
            {
                alt: 'Paket combo Burger King dengan kentang goreng, burger, dan minuman dingin',
                src: 'assets/restaurants/burger-king-ijen-besar-malang/food/Food4.jpg',
            },
        ],
        menu: [],
    },
    {
        id: 'dialogi-signature-malang',
        name: 'Dialoogi Signature Restaurant Malang',
        category: 'Restaurant',
        cuisine: 'Asian Fusion',
        rating: 4.7,
        distance: 1.1,
        description: 'Restoran casual dining dan lounge di Jl. Bandung No. 40 Malang yang menyajikan hidangan Asian fusion, aneka hidangan utama ayam, daging sapi, hidangan laut, pasta, pastry artisan, dan minuman racikan khas.',
        location: 'Jl. Bandung No.40, Penanggungan, Kec. Klojen, Kota Malang, Jawa Timur 65113',
        latitude: -7.95985,
        longitude: 112.62214,
        phone: '0812-3438-0800',
        website: 'https://linktr.ee/dialoogi.signature',
        maps_url: 'https://www.google.com/maps/search/?api=1&query=Dialoogi+Signature+Restaurant+Malang',
        instagram_url: 'https://www.instagram.com/dialoogi.signature/',
        external_menu_url: null,
        hero_image: 'assets/restaurants/dialogi-signature-malang/gallery/Profile8.jpg',
        hours: {
            Monday: '10:00 – 22:00',
            Tuesday: '10:00 – 22:00',
            Wednesday: '10:00 – 22:00',
            Thursday: '10:00 – 22:00',
            Friday: '10:00 – 23:00',
            Saturday: '10:00 – 23:00',
            Sunday: '10:00 – 23:00',
        },
        reservation_enabled: true,
        external_links: [
            {
                label: 'Linktree Resmi',
                url: 'https://linktr.ee/dialoogi.signature',
            },
            {
                label: 'Petunjuk Arah',
                url: 'https://www.google.com/maps/search/?api=1&query=Dialoogi+Signature+Restaurant+Malang',
            },
            {
                label: 'Instagram Resmi',
                url: 'https://www.instagram.com/dialoogi.signature/',
            },
        ],
        gallery: [
            {
                alt: 'Suasana ruang makan utama Dialoogi Signature dengan ornamen langit-langit kayu dan lambang kuningan di dinding marmer',
                src: 'assets/restaurants/dialogi-signature-malang/gallery/Profile8.jpg',
            },
            {
                alt: 'Penataan meja jamuan VIP dengan hiasan bunga dan tanaman hijau indoor di Dialoogi Signature',
                src: 'assets/restaurants/dialogi-signature-malang/gallery/Profile2.jpg',
            },
            {
                alt: 'Area santap semi-outdoor beratap kaca dengan rumput hijau dan pohon bonsai di Dialoogi Signature',
                src: 'assets/restaurants/dialogi-signature-malang/gallery/Profile4.jpg',
            },
            {
                alt: 'Meja makan kayu dan kursi rotan berlatar instalasi pohon dan lumut alami di Dialoogi Signature',
                src: 'assets/restaurants/dialogi-signature-malang/gallery/Profile6.jpg',
            },
            {
                alt: 'Tenderloin With Mango Salad disajikan dengan saus khas di atas meja kayu Dialoogi Signature',
                src: 'assets/restaurants/dialogi-signature-malang/food/Food8.jpg',
            },
            {
                alt: 'Salmon fillet panggang disajikan dengan mashed potato dan aneka sayuran segar di Dialoogi Signature',
                src: 'assets/restaurants/dialogi-signature-malang/food/Food6.jpg',
            },
        ],
        menu: [
            {
                category: 'Finger Licking Bites',
                id: 'menu-finger-licking-bites',
                items: [
                    {
                        name: 'Roti Goreng Udang',
                        description: 'Deep fried prawn toast, sesame seed, fish roe, mentai mayo',
                        price: 'Rp 50.000',
                    },
                    {
                        name: 'Handcut cheese fries',
                        description: 'Local \'kawi\' potato fries, scallion, parmesan cheese and tartar mayo',
                        price: 'Rp 50.000',
                    },
                    {
                        name: 'Truffle fries',
                        description: 'Straight cut fries tossed with truffle oil served with tartar mayo',
                        price: 'Rp 50.000',
                    },
                    {
                        name: 'Pangsit Goreng Sapi',
                        description: 'Fried dumplings filled with aromatic stir fried minced beef, served with mentai sauce',
                        price: 'Rp 50.000',
                    },
                    {
                        name: 'Fish n chips',
                        description: 'Deep fried fish with fries and tartar sauce',
                        price: 'Rp 74.000',
                    },
                ],
            },
            {
                category: 'Salad',
                id: 'menu-salad',
                items: [
                    {
                        name: 'Caesar Salad',
                        description: 'Romaine lettuce, caesar dressing, chicken fajita, onsen egg, shaved parmesan and grated cured egg',
                        price: 'Rp 55.000',
                    },
                    {
                        name: 'Salmon Salad',
                        description: 'Salmon fillet, mixed greens, kyuri & rice paper, drizzled with zesty citrus dressing & hint of spice',
                        price: 'Rp 65.000',
                    },
                    {
                        name: 'Vietnam Beef Salad',
                        description: 'Grilled beef with asian spice, peanut crumble, noodles, kyuri, carrot, tomato, coriander leaf and sweet spice tamarind dressing',
                        price: 'Rp 68.000',
                    },
                ],
            },
            {
                category: 'Soup',
                id: 'menu-soup',
                items: [
                    {
                        name: 'Buntut Kuah Mesanten',
                        description: 'Cooked beef oxtail with kuah kuning mesanten, eggplant, daun kelor, sweet corn served with steam rice and sambal',
                        price: 'Rp 95.000',
                    },
                    {
                        name: 'Iga Garang Asem "Bali"',
                        description: 'Braised beef ribs balinese style with belimbing wuluh, tomato served with steam rice and sambal',
                        price: 'Rp 93.000',
                    },
                ],
            },
            {
                category: 'Main Course Chicken',
                id: 'menu-main-course-chicken',
                items: [
                    {
                        name: 'Ayam Bakar Plecing',
                        description: 'Half spring chicken grilled with buleleng plecing sauce served with aromatic rice, beberuk tauge & umami spice broth',
                        price: 'Rp 90.000',
                    },
                    {
                        name: 'Steam Roast Chicken Betutu',
                        description: 'Balinese steam roast chicken with rice, jukut kalas, and trio of sambals',
                        price: 'Rp 90.000',
                    },
                    {
                        name: 'Nasi Bebek Jukut Kalas',
                        description: 'Tender fried duck served with rempah butter rice, jukut kalas, lalapan, and a trio sambal',
                        price: 'Rp 85.000',
                    },
                    {
                        name: 'Rolade Ala Mama',
                        description: 'Chicken roulade, fries, mama bistik sauce, cucumber coconut salad',
                        price: 'Rp 78.000',
                    },
                    {
                        name: 'Klodjen Chicken bowl',
                        description: 'Nori butter rice, chicken satay yakitori, edamame, sweet corn, fresh tomato, lokal tempe chips, onsen egg, scallion and grated parmesan cheese',
                        price: 'Rp 78.000',
                    },
                    {
                        name: 'Nasi Rames Ala Signature',
                        description: 'Nasi gurih tempe, ayam pelalah, sambal ijo, sambal matah, mustopa potato, jukut kalas',
                        price: 'Rp 75.000',
                    },
                    {
                        name: '"Ayam Kukus" inspired from ayam pop west sumatra',
                        description: 'Steam chicken leg with coconut milk, smashed baby potatoes, served with trio sambal and steam rice',
                        price: 'Rp 75.000',
                    },
                ],
            },
            {
                category: 'Main Course Beef',
                id: 'menu-main-course-beef',
                items: [
                    {
                        name: 'Tenderloin With Mango Salad',
                        description: 'Sous vide Tenderloin steak, mango salad, nanjim, coriander leaf, mint leaf served with corn aromatic rice',
                        price: 'Rp 235.000',
                    },
                    {
                        name: 'Kalio Iga Sapi',
                        description: 'Grilled beef ribs, dan ubi tumbuk, kalio sauce, potato chips, dabu dabu served with steam rice',
                        price: 'Rp 125.000',
                    },
                    {
                        name: 'Iga Bakar Rempah',
                        description: 'Iga bakar serundeng, salsa dabu-dabu, aromatic steamed rice, sambal terasi, & chips',
                        price: 'Rp 125.000',
                    },
                    {
                        name: 'Daging Bakar Meltique Bumbu Kluwek',
                        description: 'Grill meltique beef, perkedel mashed potatoes, tempe crumble, onion texture, coconut srundeng',
                        price: 'Rp 125.000',
                    },
                    {
                        name: 'Ribs Burger',
                        description: 'Homemade brioche bun, grilled beef ribs, iceberg lettuce, red onion pickles, american mayo, kemangi aioli, served with handcut kawi fries',
                        price: 'Rp 125.000',
                    },
                    {
                        name: 'Sate Manis Saikoro',
                        description: '150 gr saikoro meltique beef satay, maranggi sauce, peanut crumble, pickles, dabu dabu served with steamed rice',
                        price: 'Rp 95.000',
                    },
                ],
            },
            {
                category: 'Main Course Fish',
                id: 'menu-main-course-fish',
                items: [
                    {
                        name: 'Salmon Gulai Aceh',
                        description: 'Skin on salmon fillet, gulai aceh sauce, curry leaf, baked eggplant, rambak crackers served with steamed rice',
                        price: 'Rp 148.000',
                    },
                    {
                        name: 'Salmon Teriyaki',
                        description: 'Salmon fillet glazed with teriyaki sauce, served with seasonal vegetables, and mashed potato',
                        price: 'Rp 148.000',
                    },
                ],
            },
            {
                category: 'Pasta',
                id: 'menu-pasta',
                items: [
                    {
                        name: 'Balacan Seafood Noodles',
                        description: 'Stir-fried kwetiau rice noodles, bumbu balacan, prawn, calamary, fish balls, vegetables',
                        price: 'Rp 85.000',
                    },
                    {
                        name: 'Fettucine Kemangi Sauce',
                        description: 'Fettucine pasta, creamy kemangi sauce, pan seared chicken breast',
                        price: 'Rp 70.000',
                    },
                    {
                        name: 'Rigatoni With Creamy Korean Sauce',
                        description: 'Rigatoni pasta, gochujang, cheese, pan seared chicken breast',
                        price: 'Rp 70.000',
                    },
                ],
            },
            {
                category: 'Fried Rice',
                id: 'menu-fried-rice',
                items: [
                    {
                        name: 'Nasi Goreng Sapi Balado',
                        description: 'X.O fried rice, sapi balado, potato chips and lalapan',
                        price: 'Rp 80.000',
                    },
                    {
                        name: 'Nasi Goreng Rempah Sapi',
                        description: 'Spiced fried rice with beef, egg, crackers, and pickles',
                        price: 'Rp 80.000',
                    },
                    {
                        name: 'Legit Beef Fried Rice',
                        description: 'Fried rice with soy wagyu beef ragout',
                        price: 'Rp 75.000',
                    },
                    {
                        name: 'Butter Rice (Chicken/Beef)',
                        description: 'Fried rice with herb garlic butter & almond crumble',
                        price: 'Rp 75.000',
                    },
                ],
            },
            {
                category: 'Dessert',
                id: 'menu-dessert',
                items: [
                    {
                        name: 'Lemon Truffle Cremeux',
                        description: 'Creamy cheese cremeux and infused lemon served with berry compote',
                        price: 'Rp 47.000',
                    },
                    {
                        name: 'Raspberry Roses',
                        description: 'Raspberry confit, vanilla mousse, & berry sauce',
                        price: 'Rp 47.000',
                    },
                    {
                        name: 'Basque Burnt Cheese Cake',
                        description: 'Burnt cheese cake served with vanilla ice cream',
                        price: 'Rp 47.000',
                    },
                    {
                        name: 'Klappertart',
                        description: 'Coconut kue, raisin, almond, aren butter sauce',
                        price: 'Rp 45.000',
                    },
                ],
            },
            {
                category: 'Patisserie',
                id: 'menu-patisserie',
                items: [
                    {
                        name: 'Raspberry Apple Puff',
                        price: 'Rp 38.000',
                    },
                    {
                        name: 'Almond Croissant',
                        price: 'Rp 38.000',
                    },
                    {
                        name: 'Danish Strawberry',
                        price: 'Rp 38.000',
                    },
                    {
                        name: 'Danish Cheese',
                        price: 'Rp 38.000',
                    },
                    {
                        name: 'Soussie vaniglie Chocolalt',
                        price: 'Rp 38.000',
                    },
                    {
                        name: 'Croissant Butter',
                        price: 'Rp 30.000',
                    },
                ],
            },
            {
                category: 'Healthy Juice',
                id: 'menu-healthy-juice',
                items: [
                    {
                        name: 'Yellow Sunset',
                        description: 'Fresh pineapple, sunkist orange, cranberry juice, orange juice',
                        price: 'Rp 47.000',
                    },
                    {
                        name: 'Apple Fruvella',
                        description: 'Green apple, Dragon Fruit',
                        price: 'Rp 47.000',
                    },
                    {
                        name: 'Troppical Juice',
                        description: 'Fresh Strawberry, pineapple, Sunkist orange, cranberry juice',
                        price: 'Rp 47.000',
                    },
                    {
                        name: 'Bumi',
                        description: 'Fresh Hydroponic pokcoy, green apple, mixed with aromatic celery',
                        price: 'Rp 47.000',
                    },
                    {
                        name: 'Rona',
                        description: 'Watermelon, fresh Strawberry, mixed with lychee',
                        price: 'Rp 47.000',
                    },
                    {
                        name: 'Green Kyuri Refresh',
                        description: 'Fresh kyuri mixed with apple juice',
                        price: 'Rp 47.000',
                    },
                    {
                        name: 'Atma',
                        description: 'Fresh melon, Kyuri, mixied with apple juice',
                        price: 'Rp 47.000',
                    },
                ],
            },
            {
                category: 'Mocktails & Smoothies',
                id: 'menu-mocktails-smoothies',
                items: [
                    {
                        name: 'Lemongrass Fizz',
                        description: 'Aromatic mocktail with fragrant lemongrass, and lime, perfectly balanced with the sweetness of lychee flavour and apple juice',
                        price: 'Rp 49.000',
                    },
                    {
                        name: 'Sunkist Presso',
                        description: 'Fresh orange, vanilla syrup, orange juice & espresso',
                        price: 'Rp 55.000',
                    },
                    {
                        name: 'Berry Luxe',
                        description: 'Fresh strawberry, cranberry juice, mixed with fresh lemon, & coconut syrup',
                        price: 'Rp 50.000',
                    },
                    {
                        name: 'Senandung',
                        description: 'A sophisticated and refreshing fusion of calming chamomile tea and sweet cookie syrup',
                        price: 'Rp 49.000',
                    },
                    {
                        name: 'Pisang Rai',
                        description: 'Air tajin, pineapple juice, pandan, coconut milk, gula aren',
                        price: 'Rp 45.000',
                    },
                    {
                        name: 'Create Your Smoothies',
                        description: 'Banana, Dragon Fruit, Strawberry, Local Murbei Berry, Yogurt with fresh milk, honey, topped with Granola',
                        price: 'Rp 40.000',
                    },
                ],
            },
            {
                category: 'Coffee',
                id: 'menu-coffee',
                items: [
                    {
                        name: 'Kopi Berdialoogi',
                        description: 'Signature Coffee Bottle of Dialoogi',
                        price: 'Rp 45.000 (Ice)',
                    },
                    {
                        name: 'Mochaccino',
                        description: 'Espresso shoot mixed with chocolate & fresh milk',
                        price: 'Rp 35.000 (Hot) / Rp 42.000 (Ice)',
                    },
                    {
                        name: 'Caramel Macchiato',
                        description: 'Vanilla latte topped with caramel sauce & espresso',
                        price: 'Rp 42.000 (Ice)',
                    },
                    {
                        name: 'Aren Latte',
                        description: 'Cafe latte with palm sugar syrup',
                        price: 'Rp 40.000 (Ice)',
                    },
                    {
                        name: 'Cinnamon Dolce',
                        description: 'Cafe Latte with creamer & cinnamon',
                        price: 'Rp 40.000 (Ice)',
                    },
                    {
                        name: 'Caffe Latte',
                        description: 'Classic combination of fresh milk & espresso',
                        price: 'Rp 35.000 (Hot) / Rp 39.000 (Ice)',
                    },
                    {
                        name: 'Cappuccino',
                        description: 'Espresso shoot topped with steamed milk',
                        price: 'Rp 35.000 (Hot)',
                    },
                    {
                        name: 'Americano',
                        price: 'Rp 30.000 (Hot) / Rp 32.000 (Ice)',
                    },
                    {
                        name: 'Longblack',
                        price: 'Rp 30.000 (Hot) / Rp 34.000 (Ice)',
                    },
                    {
                        name: 'Espresso',
                        price: 'Rp 28.000 (Hot)',
                    },
                ],
            },
            {
                category: 'Tea & Other',
                id: 'menu-tea-other',
                items: [
                    {
                        name: 'Lychee Tea',
                        price: 'Rp 37.000 (Ice)',
                    },
                    {
                        name: 'Peach Tea',
                        price: 'Rp 37.000 (Ice)',
                    },
                    {
                        name: 'Chamomile Tea',
                        price: 'Rp 33.000 (Hot)',
                    },
                    {
                        name: 'Peppermint Tea',
                        price: 'Rp 33.000 (Hot)',
                    },
                    {
                        name: 'Lemon Tea',
                        price: 'Rp 33.000 (Hot) / Rp 35.000 (Ice)',
                    },
                    {
                        name: 'Black Tea',
                        price: 'Rp 27.000 (Hot) / Rp 29.000 (Ice)',
                    },
                    {
                        name: 'Mineral Water (750ml)',
                        price: 'Rp 30.000',
                    },
                ],
            },
            {
                category: 'Upgrade & Add-On',
                id: 'menu-upgrade-addon',
                items: [
                    {
                        name: 'Nasi Sela Ungu',
                        description: 'Inspired from karangasem bali mix rice with ubi sela ungu',
                        price: '+ Rp 17.500',
                    },
                    {
                        name: 'Nasi Daun Jeruk',
                        description: 'Aromatic steam rice mix with kaffir lime leaf',
                        price: '+ Rp 17.500',
                    },
                    {
                        name: 'Nasi Gurih Tempe',
                        description: 'Special chef creation mix local tempe with rice and lime leaf',
                        price: '+ Rp 17.500',
                    },
                    {
                        name: 'Rempah Butter Rice',
                        description: 'Coconut butter stirred fried rice with local aromatic n spice',
                        price: '+ Rp 17.500',
                    },
                    {
                        name: 'Aromatic Steamed Rice',
                        price: '+ Rp 17.500',
                    },
                ],
            },
        ],
    },
];

// ==========================================
// M3.3A: Centralized Frontend Catalog Store
// ==========================================

const DEFAULT_LARAVEL_API_BASE = '/backend/api/restaurants/';

function resolveCatalogApiUrl(configuredBase = null) {
    const raw = (configuredBase !== null && configuredBase !== undefined)
        ? String(configuredBase).trim()
        : (
            (typeof window !== 'undefined' && (window.BITEMAP_API_BASE || (window.BITEMAP_CONFIG && window.BITEMAP_CONFIG.apiBase))) ||
            DEFAULT_LARAVEL_API_BASE
        );

    const target = String(raw || DEFAULT_LARAVEL_API_BASE).trim();
    if (
        target.startsWith('http://') ||
        target.startsWith('https://') ||
        target.startsWith('//') ||
        target.startsWith('/')
    ) {
        return target;
    }

    return getAssetPath(target);
}

function normalizeCatalogNumber(value) {
    if (value === null || value === undefined) return value;
    if (typeof value === 'number') return Number.isFinite(value) ? value : null;
    if (typeof value === 'string') {
        const trimmed = value.trim();
        if (trimmed === '') return value;
        const parsed = Number(trimmed);
        return Number.isFinite(parsed) ? parsed : value;
    }
    return value;
}

function normalizeCatalogRestaurant(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;

    const rawId = typeof raw.id === 'string' && raw.id.trim()
        ? raw.id.trim()
        : (typeof raw.slug === 'string' && raw.slug.trim() ? raw.slug.trim() : '');
    const rawName = typeof raw.name === 'string' ? raw.name.trim() : '';

    if (!rawId || !rawName) return null;

    const normalized = {
        ...raw,
        id: rawId,
        name: rawName,
    };

    if (raw.slug !== undefined && raw.slug !== null) {
        normalized.slug = String(raw.slug).trim();
    }
    if (raw.db_id !== undefined && raw.db_id !== null) {
        const parsedDbId = Number(raw.db_id);
        if (Number.isFinite(parsedDbId)) normalized.db_id = parsedDbId;
    }
    if ('latitude' in raw) normalized.latitude = normalizeCatalogNumber(raw.latitude);
    if ('longitude' in raw) normalized.longitude = normalizeCatalogNumber(raw.longitude);
    if ('rating' in raw) normalized.rating = normalizeCatalogNumber(raw.rating);
    if ('distance' in raw) normalized.distance = normalizeCatalogNumber(raw.distance);
    if ('reservation_enabled' in raw && typeof raw.reservation_enabled !== 'boolean') {
        if (raw.reservation_enabled === 1 || raw.reservation_enabled === '1' || raw.reservation_enabled === 'true') {
            normalized.reservation_enabled = true;
        } else if (raw.reservation_enabled === 0 || raw.reservation_enabled === '0' || raw.reservation_enabled === 'false') {
            normalized.reservation_enabled = false;
        }
    }
    if (Array.isArray(raw.gallery)) {
        normalized.gallery = raw.gallery.map(item => (item && typeof item === 'object' ? { ...item } : item));
    }
    if (Array.isArray(raw.menu)) {
        normalized.menu = raw.menu.map(cat => (
            cat && typeof cat === 'object'
                ? {
                    ...cat,
                    items: Array.isArray(cat.items)
                        ? cat.items.map(it => (it && typeof it === 'object' ? { ...it } : it))
                        : cat.items
                }
                : cat
        ));
    }
    if (raw.hours && typeof raw.hours === 'object') {
        normalized.hours = Array.isArray(raw.hours) ? [...raw.hours] : { ...raw.hours };
    }
    if (Array.isArray(raw.external_links)) {
        normalized.external_links = raw.external_links.map(link => (link && typeof link === 'object' ? { ...link } : link));
    }
    if (typeof raw.image === 'string' && raw.image.trim()) {
        normalized.hero_image = raw.cover_image || raw.image_url || raw.image.trim();
    }

    return normalized;
}

function parseValidatedCatalogPayload(payload) {
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
        return null;
    }
    if (payload.status !== 'success') {
        return null;
    }
    if (!Array.isArray(payload.data) || payload.data.length === 0) {
        return null;
    }

    const normalized = [];
    for (let i = 0; i < payload.data.length; i++) {
        const item = normalizeCatalogRestaurant(payload.data[i]);
        if (!item) {
            return null;
        }
        normalized.push(item);
    }

    return normalized;
}

let ACTIVE_RESTAURANTS = BITEMAP_RESTAURANTS.map(r => normalizeCatalogRestaurant(r)).filter(Boolean);
let CATALOG_STATUS = 'initial';
let CATALOG_SOURCE = 'static-fallback';
let CATALOG_ERROR = null;
let CATALOG_HAS_REMOTE = false;
let CATALOG_VERSION = 0;
let CATALOG_READY = Promise.resolve([...ACTIVE_RESTAURANTS]);
let activeCatalogHydrationPromise = null;

/**
 * Hydrates the shared in-memory restaurant catalog once (with deduplicated in-flight promise)
 * using Laravel API first, then legacy PHP API, static JSON, and static canonical fallback.
 */
function hydrateRestaurantCatalog(options = {}) {
    const force = Boolean(options && options.force);

    if (activeCatalogHydrationPromise) {
        return activeCatalogHydrationPromise;
    }

    if (!force && CATALOG_STATUS === 'ready' && CATALOG_HAS_REMOTE) {
        return CATALOG_READY;
    }

    CATALOG_STATUS = 'loading';
    CATALOG_ERROR = null;

    const run = (async () => {
        try {
            if (typeof fetch !== 'function') {
                CATALOG_STATUS = 'error';
                if (!CATALOG_HAS_REMOTE) {
                    CATALOG_SOURCE = 'static-fallback';
                }
                CATALOG_ERROR = 'Fetch API is unavailable; retaining active fallback catalog.';
                return getRestaurants();
            }

            const candidates = [
                { source: 'laravel', url: resolveCatalogApiUrl() },
                { source: 'legacy-api', url: getAssetPath('api/restaurants.php') },
                { source: 'legacy-json', url: getAssetPath('api/restaurants.json') },
            ];

            const errors = [];

            for (let i = 0; i < candidates.length; i++) {
                if (options && options.signal && options.signal.aborted) {
                    errors.push('Catalog hydration aborted.');
                    break;
                }
                const candidate = candidates[i];
                try {
                    const fetchInit = {};
                    if (options && options.signal) {
                        fetchInit.signal = options.signal;
                    }
                    const response = await fetch(candidate.url, fetchInit);
                    if (!response || !response.ok) {
                        errors.push(`${candidate.source}: HTTP ${response ? response.status : 'unknown'}`);
                        continue;
                    }

                    const payload = await response.json();
                    const normalized = parseValidatedCatalogPayload(payload);
                    if (!normalized) {
                        errors.push(`${candidate.source}: Invalid or empty catalog payload`);
                        continue;
                    }

                    ACTIVE_RESTAURANTS = normalized;
                    CATALOG_SOURCE = candidate.source;
                    CATALOG_STATUS = 'ready';
                    CATALOG_ERROR = null;
                    CATALOG_HAS_REMOTE = true;
                    CATALOG_VERSION += 1;
                    return getRestaurants();
                } catch (err) {
                    errors.push(`${candidate.source}: ${(err && err.message) ? err.message : 'Request failed'}`);
                    if (options && options.signal && options.signal.aborted) {
                        break;
                    }
                }
            }

            CATALOG_STATUS = 'error';
            if (!CATALOG_HAS_REMOTE) {
                CATALOG_SOURCE = 'static-fallback';
            }
            CATALOG_ERROR = errors.join(' | ') || 'All remote catalog endpoints failed.';
            if (typeof console !== 'undefined' && typeof console.warn === 'function') {
                console.warn('BiteMap catalog hydration retained fallback catalog:', CATALOG_ERROR);
            }
            return getRestaurants();
        } finally {
            if (activeCatalogHydrationPromise === run) {
                activeCatalogHydrationPromise = null;
            }
        }
    })();

    activeCatalogHydrationPromise = run;
    CATALOG_READY = run;

    return run;
}

function getCatalogStatus() {
    return CATALOG_STATUS;
}

function getCatalogSource() {
    return CATALOG_SOURCE;
}

function getCatalogError() {
    return CATALOG_ERROR;
}

function getCatalogReady() {
    return CATALOG_READY;
}

function getCatalogVersion() {
    return CATALOG_VERSION;
}

/**
 * Returns a shallow copy of the active restaurant dataset.
 * Does not mutate BITEMAP_RESTAURANTS or internal store state.
 */
function getRestaurants() {
    return [...ACTIVE_RESTAURANTS];
}

/**
 * Finds a single restaurant by its canonical slug ID (or slug property).
 * Returns the restaurant object, or null if not found.
 */
function getRestaurantById(id) {
    if (id === null || id === undefined) return null;
    const target = typeof id === 'number'
        ? (Number.isFinite(id) ? String(Math.trunc(id)) : '')
        : (typeof id === 'string' ? id.trim() : '');
    if (!target) return null;
    const bySlug = ACTIVE_RESTAURANTS.find(r => r.id === target || (r.slug && r.slug === target));
    if (bySlug) return bySlug;
    if (/^\d+$/.test(target)) {
        const numericTarget = Number(target);
        return ACTIVE_RESTAURANTS.find(r => Number.isFinite(r.db_id) && r.db_id === numericTarget) || null;
    }
    return null;
}

/**
 * Retrieves the menu data from a canonical restaurant object.
 * Returns an array of menu categories, or an empty array if none exist.
 */
function getRestaurantMenu(restaurant) {
    return (restaurant && Array.isArray(restaurant.menu)) ? restaurant.menu : [];
}

/**
 * Retrieves the verified location/address of a restaurant.
 * Returns the address string or null if unavailable.
 */
function getRestaurantLocation(restaurant) {
    return (restaurant && typeof restaurant.location === 'string' && restaurant.location.trim().length > 0)
        ? restaurant.location
        : null;
}

/**
 * Retrieves the verified opening hours of a restaurant.
 * Returns the hours record or null if unavailable.
 */
function getRestaurantHours(restaurant) {
    return (restaurant && restaurant.hours && typeof restaurant.hours === 'object' && Object.keys(restaurant.hours).length > 0)
        ? restaurant.hours
        : null;
}

/**
 * Returns Asia/Jakarta weekday name and minutes since midnight (matching PHP backend semantics).
 * @param {Date} [now]
 * @returns {{ dayName: string, currentMins: number }}
 */
function getJakartaDateParts(now = new Date()) {
    const safeDate = (now instanceof Date && !Number.isNaN(now.getTime())) ? now : new Date();
    const fallbackDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    if (typeof Intl !== 'undefined' && typeof Intl.DateTimeFormat === 'function') {
        try {
            const parts = new Intl.DateTimeFormat('en-US', {
                timeZone: 'Asia/Jakarta',
                weekday: 'long',
                hour: '2-digit',
                minute: '2-digit',
                hourCycle: 'h23',
            }).formatToParts(safeDate);
            const map = {};
            parts.forEach(p => { map[p.type] = p.value; });
            const dayName = map.weekday || fallbackDays[safeDate.getDay()];
            const hour = Number(map.hour);
            const minute = Number(map.minute);
            if (Number.isFinite(hour) && Number.isFinite(minute)) {
                return {
                    dayName,
                    currentMins: ((hour % 24) * 60) + minute,
                };
            }
        } catch (_) {}
    }
    const jakartaDate = new Date(safeDate.getTime() + (7 * 60 * 60 * 1000));
    return {
        dayName: fallbackDays[jakartaDate.getUTCDay()],
        currentMins: jakartaDate.getUTCHours() * 60 + jakartaDate.getUTCMinutes(),
    };
}

/**
 * Returns today's calendar date string (YYYY-MM-DD) in Asia/Jakarta timezone.
 * Prevents UTC rollover drift between 00:00 and 06:59 WIB.
 * @param {Date} [now]
 * @returns {string}
 */
function getJakartaTodayDateString(now = new Date()) {
    const safeDate = (now instanceof Date && !Number.isNaN(now.getTime())) ? now : new Date();
    if (typeof Intl !== 'undefined' && typeof Intl.DateTimeFormat === 'function') {
        try {
            const parts = new Intl.DateTimeFormat('en-US', {
                timeZone: 'Asia/Jakarta',
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
            }).formatToParts(safeDate);
            const map = {};
            parts.forEach(p => { map[p.type] = p.value; });
            if (map.year && map.month && map.day) {
                return `${map.year}-${map.month}-${map.day}`;
            }
        } catch (_) {}
    }
    const jakartaDate = new Date(safeDate.getTime() + (7 * 60 * 60 * 1000));
    const y = jakartaDate.getUTCFullYear();
    const m = String(jakartaDate.getUTCMonth() + 1).padStart(2, '0');
    const d = String(jakartaDate.getUTCDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

const ORDERED_WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function parseHoursIntervalEntry(rawEntry) {
    if (rawEntry === undefined || rawEntry === null) return { type: 'missing' };
    if (typeof rawEntry !== 'string') return { type: 'invalid' };
    const clean = rawEntry.trim();
    if (!clean || /^(closed|tutup)$/i.test(clean)) {
        return { type: 'closed' };
    }
    if (/24\s*(jam|hours?)/i.test(clean) || /00:00\s*[\u2013\u2014-]\s*24:00/.test(clean)) {
        return { type: '24h' };
    }
    const timeMatch = clean.match(/(\d{1,2}):(\d{2})\s*[\u2013\u2014-]\s*(\d{1,2}):(\d{2})/);
    if (!timeMatch) return { type: 'invalid' };
    const openMins = parseInt(timeMatch[1], 10) * 60 + parseInt(timeMatch[2], 10);
    const closeMins = parseInt(timeMatch[3], 10) * 60 + parseInt(timeMatch[4], 10);
    if (openMins === 0 && closeMins === 1440) {
        return { type: '24h' };
    }
    return {
        type: 'range',
        openMins,
        closeMins,
        crossesMidnight: closeMins < openMins,
    };
}

/**
 * Computes structured today open-status metadata from verified operating hours.
 * Preserves Asia/Jakarta time, 24-hour intervals, previous-day cross-midnight
 * spillover past 00:00, Closing Soon detection (<= 30 mins), and consistent missing-day handling.
 * Returns null when hours are absent/empty or contain unparseable non-schedule text.
 * @param {object} restaurant
 * @param {Date} [now]
 * @returns {{ dayName: string, isOpen: boolean, is24h: boolean, isClosingSoon: boolean, label: string, detailLabel: string, detailBadgeClass: string }|null}
 */
function getRestaurantTodayStatus(restaurant, now = new Date()) {
    const hours = getRestaurantHours(restaurant);
    if (!hours) return null;
    const { dayName, currentMins } = getJakartaDateParts(now);
    const dayIdx = ORDERED_WEEKDAYS.indexOf(dayName);
    const prevDayName = dayIdx !== -1 ? ORDERED_WEEKDAYS[(dayIdx + 6) % 7] : null;
    const todayParsed = parseHoursIntervalEntry(hours[dayName]);

    // 1. Continuous 24h schedule on today takes precedence cleanly
    if (todayParsed.type === '24h') {
        return {
            dayName,
            isOpen: true,
            is24h: true,
            isClosingSoon: false,
            label: 'Open 24 hours',
            detailLabel: 'Open 24 hours',
            detailBadgeClass: 'badge badge-success',
        };
    }

    // 2. Check previous-day cross-midnight schedule continuing past 00:00 into today
    if (prevDayName && Object.prototype.hasOwnProperty.call(hours, prevDayName)) {
        const prevParsed = parseHoursIntervalEntry(hours[prevDayName]);
        if (prevParsed.type === 'range' && prevParsed.crossesMidnight && currentMins < prevParsed.closeMins) {
            const remainingMins = prevParsed.closeMins - currentMins;
            const isClosingSoon = remainingMins > 0 && remainingMins <= 30;
            return {
                dayName,
                isOpen: true,
                is24h: false,
                isClosingSoon,
                label: 'Open now',
                detailLabel: isClosingSoon ? 'Closing soon' : 'Open now',
                detailBadgeClass: isClosingSoon ? 'badge badge-primary' : 'badge badge-success',
            };
        }
    }

    // 3. Evaluate today's entry when not already in yesterday's spillover window
    if (todayParsed.type === 'invalid') return null;

    if (todayParsed.type === 'missing' || todayParsed.type === 'closed') {
        return {
            dayName,
            isOpen: false,
            is24h: false,
            isClosingSoon: false,
            label: 'Closed',
            detailLabel: 'Closed',
            detailBadgeClass: 'badge badge-neutral',
        };
    }

    const { openMins, closeMins, crossesMidnight } = todayParsed;
    const isOpen = crossesMidnight
        ? currentMins >= openMins
        : (currentMins >= openMins && currentMins < closeMins);

    let remainingMins = 0;
    if (isOpen) {
        remainingMins = crossesMidnight
            ? (1440 - currentMins + closeMins)
            : (closeMins - currentMins);
    }
    const isClosingSoon = isOpen && remainingMins > 0 && remainingMins <= 30;
    const label = isOpen ? 'Open now' : 'Closed';
    const detailLabel = isClosingSoon ? 'Closing soon' : label;
    const detailBadgeClass = isClosingSoon
        ? 'badge badge-primary'
        : (isOpen ? 'badge badge-success' : 'badge badge-neutral');

    return {
        dayName,
        isOpen,
        is24h: false,
        isClosingSoon,
        label,
        detailLabel,
        detailBadgeClass,
    };
}

/**
 * Determines whether a restaurant is currently open based on verified operating hours.
 * Safely handles missing, invalid, or closed schedules.
 * @param {object} restaurant
 * @param {Date} [now]
 * @returns {boolean}
 */
function isRestaurantOpenNow(restaurant, now = new Date()) {
    const status = getRestaurantTodayStatus(restaurant, now);
    return Boolean(status && status.isOpen);
}

/**
 * Safely determines whether a restaurant has reservation capability enabled.
 * Returns a boolean.
 */
function hasReservationCapability(restaurant) {
    return !!(restaurant && restaurant.reservation_enabled === true);
}

// ==========================================
// Centralized Favorite State & Helpers
// ==========================================

const FAVORITES_STORAGE_KEY = 'bitemap_favorites';
const BITEMAP_FAVORITES = new Set();

/**
 * Validates whether a candidate favorite ID is a safe, non-empty identifier string
 * (canonical slugs, DB slugs, or geo- IDs) without requiring catalog presence yet.
 * Rejects non-strings, whitespace-only values, XSS/path characters, and overly long strings.
 * @param {unknown} id
 * @returns {boolean}
 */
function isValidFavoriteId(id) {
    if (typeof id !== 'string') return false;
    const trimmed = id.trim();
    if (trimmed.length === 0 || trimmed.length > 128) return false;
    return /^[a-z0-9][a-z0-9_.:-]{0,127}$/i.test(trimmed);
}

/**
 * Safely parses raw favorites JSON string and returns deduplicated, syntactically valid IDs.
 * Does NOT prune valid IDs merely because they are absent from the initial or fallback catalog.
 * @param {string|null} raw
 * @returns {Array<string>}
 */
function parseFavoritesString(raw) {
    if (!raw || typeof raw !== 'string') return [];
    try {
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        const seen = new Set();
        const validIds = [];
        parsed.forEach(entry => {
            if (typeof entry !== 'string') return;
            const trimmed = entry.trim();
            if (!isValidFavoriteId(trimmed) || seen.has(trimmed)) return;
            seen.add(trimmed);
            validIds.push(trimmed);
        });
        return validIds;
    } catch (_) {
        return [];
    }
}

/**
 * Loads persisted favorite restaurant IDs from browser localStorage.
 * Handles missing, empty, malformed, or restricted storage gracefully.
 */
function loadFavoritesFromStorage() {
    try {
        if (typeof window === 'undefined' || !window.localStorage) return;
        const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
        BITEMAP_FAVORITES.clear();
        if (raw) {
            const validIds = parseFavoritesString(raw);
            validIds.forEach(id => {
                BITEMAP_FAVORITES.add(id);
            });
        }
    } catch (e) {
        // Handle SecurityError, JSON parse errors, or quota exceptions safely
        console.warn('Unable to load favorites from localStorage:', e);
    }
}

/**
 * Persists the current active favorite IDs to browser localStorage.
 * Saves only an array of canonical/valid string IDs — never full objects.
 */
function saveFavoritesToStorage() {
    try {
        if (typeof window === 'undefined' || !window.localStorage) return;
        const ids = Array.from(BITEMAP_FAVORITES);
        window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(ids));
    } catch (e) {
        console.warn('Unable to save favorites to localStorage:', e);
    }
}

// Hydrate stored favorites on initial script evaluation
loadFavoritesFromStorage();

/**
 * Checks if a restaurant is currently in the favorites set.
 * @param {string} restaurantId
 * @returns {boolean}
 */
function isFavorite(restaurantId) {
    if (!isValidFavoriteId(restaurantId)) return false;
    return BITEMAP_FAVORITES.has(restaurantId.trim());
}

/**
 * Toggles a restaurant in the centralized favorites set and persists changes.
 * Preserves any other saved valid IDs (including temporarily unresolved IDs).
 * Returns the new active state (true = saved, false = removed).
 * @param {string} restaurantId
 * @returns {boolean}
 */
function toggleFavorite(restaurantId) {
    if (!isValidFavoriteId(restaurantId)) return false;
    const targetId = restaurantId.trim();
    let newState = false;
    if (BITEMAP_FAVORITES.has(targetId)) {
        BITEMAP_FAVORITES.delete(targetId);
        newState = false;
    } else {
        BITEMAP_FAVORITES.add(targetId);
        newState = true;
    }
    saveFavoritesToStorage();
    if (newState && typeof recordQuestAction === 'function') {
        recordQuestAction('fav:' + targetId, 'Saved restaurant to Favorites!');
    }
    return newState;
}

/**
 * Retrieves the catalog restaurant objects for resolved favorites only (display-safe).
 * Does not mutate BITEMAP_FAVORITES or remove unresolved IDs from storage.
 * @returns {Array<object>}
 */
function getFavoriteRestaurants() {
    return [...BITEMAP_FAVORITES]
        .map(id => getRestaurantById(id))
        .filter(Boolean);
}

/**
 * Returns saved favorite IDs that are syntactically valid but not currently present
 * in the active catalog (e.g. before async hydration finishes or during fallback).
 * @returns {Array<string>}
 */
function getUnresolvedFavoriteIds() {
    return [...BITEMAP_FAVORITES].filter(id => !getRestaurantById(id));
}

/**
 * Synchronizes visual and ARIA attributes for a favorite button.
 * Works seamlessly for both card buttons (.btn-favorite) and detail page buttons ([data-detail="save-btn"]).
 * @param {HTMLButtonElement} button
 * @param {string|object} restaurantOrId
 */
function syncFavoriteButton(button, restaurantOrId) {
    if (!button) return;
    const restaurant = typeof restaurantOrId === 'string' ? getRestaurantById(restaurantOrId) : restaurantOrId;
    const id = typeof restaurantOrId === 'string' ? restaurantOrId : (restaurant ? restaurant.id : null);
    if (!id) return;

    const active = isFavorite(id);
    const restaurantName = restaurant
        ? restaurant.name
        : (button.dataset && button.dataset.restaurantName ? button.dataset.restaurantName : 'restaurant');
    const isCardFav = button.classList.contains('btn-favorite');

    button.setAttribute('aria-pressed', active ? 'true' : 'false');

    if (isCardFav) {
        if (active) {
            button.classList.add('is-active');
            button.setAttribute('aria-label', `Remove ${restaurantName} from favorites`);
        } else {
            button.classList.remove('is-active');
            button.setAttribute('aria-label', `Save ${restaurantName} to favorites`);
        }
    } else {
        if (active) {
            button.classList.remove('btn-outline');
            button.classList.add('btn-primary');
            button.textContent = 'Saved';
            button.setAttribute('aria-label', `Remove ${restaurantName} from favorites`);
        } else {
            button.classList.remove('btn-primary');
            button.classList.add('btn-outline');
            button.textContent = 'Save';
            button.setAttribute('aria-label', `Save ${restaurantName} to favorites`);
        }
    }
}

// ==========================================
// Utilities
// ==========================================

function $(selector, parent = document) {
    if (!parent || typeof parent.querySelector !== 'function') return null;
    return parent.querySelector(selector);
}

function $$(selector, parent = document) {
    if (!parent || typeof parent.querySelectorAll !== 'function') return [];
    return [...parent.querySelectorAll(selector)];
}

/**
 * Escapes HTML special characters for safe template & Leaflet popup rendering.
 * @param {string} str
 * @returns {string}
 */
function escapeMapHtml(str) {
    if (!str || typeof str !== 'string') return '';
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

/**
 * Validates an external URL and only permits explicit http:// or https:// protocols.
 * Rejects javascript:, data:, vbscript:, file:, protocol-relative, and control characters.
 * @param {unknown} rawUrl
 * @returns {string|null}
 */
function sanitizeSafeHttpUrl(rawUrl) {
    if (typeof rawUrl !== 'string') return null;
    const trimmed = rawUrl.trim();
    if (!trimmed || /[\u0000-\u001F\u007F]/.test(trimmed)) return null;
    if (!/^https?:\/\//i.test(trimmed)) return null;
    try {
        const parsed = new URL(trimmed);
        if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
            return parsed.href;
        }
        return null;
    } catch (_) {
        return /^https?:\/\/[^\s"'<>]+$/i.test(trimmed) ? trimmed : null;
    }
}

/**
 * Sanitizes a phone number string for safe tel: anchor href usage.
 * @param {unknown} rawPhone
 * @returns {string|null}
 */
function sanitizeTelHref(rawPhone) {
    if (typeof rawPhone !== 'string') return null;
    const cleaned = rawPhone.replace(/[^0-9+\-().\s]/g, '').trim();
    if (!/[0-9]/.test(cleaned)) return null;
    return 'tel:' + cleaned.replace(/\s+/g, '');
}

/**
 * Validates relative image asset paths and remote image URLs safely for src / backgroundImage.
 * @param {unknown} rawPath
 * @returns {string}
 */
function sanitizeDetailAssetUrl(rawPath) {
    if (typeof rawPath !== 'string') return '';
    const trimmed = rawPath.trim();
    if (!trimmed || /[\u0000-\u001F\u007F]/.test(trimmed)) return '';
    if (/^(javascript|vbscript|file):/i.test(trimmed) || trimmed.startsWith('//')) return '';
    if (/^data:/i.test(trimmed) && !/^data:image\/(?:png|jpeg|jpg|gif|webp|avif);base64,/i.test(trimmed)) {
        return '';
    }
    if (/^https?:\/\//i.test(trimmed)) {
        return sanitizeSafeHttpUrl(trimmed) || '';
    }
    return getAssetPath(trimmed);
}

/**
 * Resolves the card grid or rail container inside a Home discovery section.
 * Supports both legacy `.content-rail` and current `.grid` Home layouts.
 * @param {HTMLElement|null} section
 * @returns {HTMLElement|null}
 */
function resolveHomeSectionContainer(section) {
    if (!section || typeof section.querySelector !== 'function') return null;
    return section.querySelector('.content-rail') || section.querySelector('.grid');
}

// ==========================================
// Page Detection
// ==========================================

function getCurrentPage() {
    const path = window.location.pathname;
    const page = path.split('/').pop().replace('.html', '');
    return page || 'index';
}

// ==========================================
// Mobile Navigation
// ==========================================

function initMobileNavigation() {
    const navToggle = $('.nav-toggle');
    const navLinks = $('#nav-links');

    if (!navToggle || !navLinks) return;
    if (navToggle.dataset.navBound) return;
    navToggle.dataset.navBound = 'true';

    function toggleMenu() {
        const isOpen = navLinks.classList.toggle('nav-open');
        navToggle.setAttribute('aria-expanded', isOpen);
        navToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    }

    function closeMenu() {
        if (navLinks.classList.contains('nav-open')) {
            navLinks.classList.remove('nav-open');
            navToggle.setAttribute('aria-expanded', 'false');
            navToggle.setAttribute('aria-label', 'Open navigation menu');
        }
    }

    navToggle.addEventListener('click', toggleMenu);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks.classList.contains('nav-open')) {
            closeMenu();
            navToggle.focus();
        }
    });
    navLinks.addEventListener('click', (e) => {
        if (e.target.closest('a') || e.target.closest('button')) closeMenu();
    });
}

/**
 * Resolves relative asset paths depending on whether the current page is
 * in /pages/ or at the root level.
 */
function getAssetPath(relativePath) {
    if (!relativePath || typeof relativePath !== 'string') return '';
    if (
        relativePath.startsWith('http://') ||
        relativePath.startsWith('https://') ||
        relativePath.startsWith('data:') ||
        (relativePath.startsWith('/') && !relativePath.startsWith('//'))
    ) {
        return relativePath;
    }
    const path = window.location.pathname.replace(/\\/g, '/');
    const isInPages = path.includes('/pages/');
    if (isInPages) {
        return relativePath.startsWith('../') ? relativePath : '../' + relativePath;
    } else {
        return relativePath.startsWith('../') ? relativePath.substring(3) : relativePath;
    }
}

/**
 * Detects whether the current page context is PHP or static HTML.
 */
function getPageExtension() {
    const path = (typeof window !== 'undefined' && window.location && window.location.pathname) ? window.location.pathname.toLowerCase() : '';
    if (path.endsWith('.php') || path.includes('.php')) return '.php';
    if (typeof document !== 'undefined') {
        if (document.documentElement && document.documentElement.dataset && document.documentElement.dataset.runtime === 'php') {
            return '.php';
        }
        const logoLink = document.querySelector('.nav-logo[href*="index.php"]');
        if (logoLink) return '.php';
    }
    return '.html';
}

/**
 * Resolves the active navigation extension ('.php' or '.html') for Explore/Detail links
 * even when currently standing on static HTML-only subpages (reservation, ticket, dashboard).
 * @returns {'.php'|'.html'}
 */
function getDetailAndExploreExtension() {
    const directExt = getPageExtension();
    if (directExt === '.php') return '.php';
    try {
        if (typeof window !== 'undefined' && window.location && window.location.search) {
            const params = new URLSearchParams(window.location.search);
            const rt = (params.get('runtime') || '').trim().toLowerCase();
            if (rt === 'php') return '.php';
            if (rt === 'html') return '.html';
        }
        if (typeof document !== 'undefined' && typeof document.referrer === 'string' && /\.php(?:$|[?#])/i.test(document.referrer)) {
            return '.php';
        }
        if (typeof window !== 'undefined' && window.sessionStorage) {
            if (window.sessionStorage.getItem('bitemap_runtime_ext') === '.php') return '.php';
        }
    } catch (_) {}
    return '.html';
}

// ==========================================
// Home Canonical Ordering & Atlas Stop Metadata
// ==========================================

const CANONICAL_ATLAS_STOPS = {
    'okiru-ramen': { order: 1, code: 'STOP 01' },
    'dialogi-signature-malang': { order: 2, code: 'STOP 02' },
    'burger-king-ijen-besar-malang': { order: 3, code: 'STOP 03' },
};

/**
 * Resolves numeric Atlas stop order when defined via API/model metadata
 * or the canonical Malang trail fallback. Returns null when unset.
 * @param {object|null} restaurant
 * @returns {number|null}
 */
function getAtlasStopOrder(restaurant) {
    if (!restaurant || typeof restaurant !== 'object') return null;
    if (restaurant.atlas_stop_order !== undefined && restaurant.atlas_stop_order !== null && restaurant.atlas_stop_order !== '') {
        const parsed = Number(restaurant.atlas_stop_order);
        if (Number.isFinite(parsed) && parsed > 0) {
            return Math.trunc(parsed);
        }
    }
    if (typeof restaurant.atlas_stop_code === 'string' && restaurant.atlas_stop_code.trim()) {
        const match = restaurant.atlas_stop_code.trim().match(/(\d+)/);
        if (match) {
            const parsed = Number(match[1]);
            if (Number.isFinite(parsed) && parsed > 0) {
                return Math.trunc(parsed);
            }
        }
    }
    const slug = String(restaurant.slug || restaurant.id || '').trim();
    if (slug && Object.prototype.hasOwnProperty.call(CANONICAL_ATLAS_STOPS, slug)) {
        return CANONICAL_ATLAS_STOPS[slug].order;
    }
    return null;
}

/**
 * Resolves the Atlas stop badge code (e.g. 'STOP 01') without fabricating
 * STOP metadata for restaurants that do not define an Atlas stop.
 * @param {object|null} restaurant
 * @returns {string}
 */
function getAtlasStopCode(restaurant) {
    if (!restaurant || typeof restaurant !== 'object') return '';
    if (typeof restaurant.atlas_stop_code === 'string' && restaurant.atlas_stop_code.trim()) {
        return restaurant.atlas_stop_code.trim().toUpperCase();
    }
    const order = getAtlasStopOrder(restaurant);
    if (order !== null) {
        return 'STOP ' + String(order).padStart(2, '0');
    }
    const slug = String(restaurant.slug || restaurant.id || '').trim();
    if (slug && Object.prototype.hasOwnProperty.call(CANONICAL_ATLAS_STOPS, slug)) {
        return CANONICAL_ATLAS_STOPS[slug].code;
    }
    return '';
}

/**
 * Deduplicates a list of restaurant records by canonical slug/ID while preserving order.
 * @param {Array<object>} restaurants
 * @returns {Array<object>}
 */
function deduplicateRestaurantsById(restaurants) {
    if (!Array.isArray(restaurants)) return [];
    const seen = new Set();
    const unique = [];
    restaurants.forEach(restaurant => {
        if (!restaurant || typeof restaurant !== 'object') return;
        const key = String(restaurant.id || restaurant.slug || '').trim();
        if (!key || seen.has(key)) return;
        seen.add(key);
        unique.push(restaurant);
    });
    return unique;
}

/**
 * Orders restaurants for Home discovery so canonical STOP 01 -> 02 -> 03 trails
 * appear first, followed by numbered stops and newly created catalog additions.
 * @param {Array<object>} [restaurants]
 * @returns {Array<object>}
 */
function getOrderedHomeRestaurants(restaurants = getRestaurants()) {
    if (!Array.isArray(restaurants)) return [];
    return deduplicateRestaurantsById(restaurants)
        .map((restaurant, index) => ({
            restaurant,
            index,
            order: getAtlasStopOrder(restaurant),
        }))
        .sort((a, b) => {
            if (a.order !== null && b.order !== null) {
                if (a.order !== b.order) return a.order - b.order;
                return a.index - b.index;
            }
            if (a.order !== null) return -1;
            if (b.order !== null) return 1;
            return a.index - b.index;
        })
        .map(entry => entry.restaurant);
}

// ==========================================
// Dynamic Restaurant Card Rendering
// ==========================================

/**
 * Creates a single restaurant card DOM element from a data object.
 * Mirrors the exact markup of the existing static cards in home/explore views.
 */
function createRestaurantCard(restaurant, linkBase = null, isActiveFavorite = null, customDistance = null) {
    if (!linkBase) {
        linkBase = 'restaurant' + getPageExtension();
    }
    const esc = (typeof escapeMapHtml === 'function') ? escapeMapHtml : (v => String(v || ''));
    const safeName = esc(restaurant.name || '');
    const safeId = esc(restaurant.id || '');
    const safeCategory = esc(restaurant.category || '');
    const href = esc(linkBase + '?id=' + encodeURIComponent(restaurant.id));
    const article = document.createElement('article');
    article.className = 'restaurant-card group transition-all duration-200';
    article.dataset.id = restaurant.id;
    article.dataset.restaurantId = restaurant.id;

    const ratingHtml = (typeof restaurant.rating === 'number' && Number.isFinite(restaurant.rating))
        ? `<span aria-hidden="true">&#9733;</span> ${restaurant.rating.toFixed(1)}`
        : '<span>Verified menu</span>';

    let distanceText = null;
    if (customDistance != null) {
        distanceText = formatDistance(customDistance) || null;
    } else if (restaurant.distance != null) {
        distanceText = typeof restaurant.distance === 'number'
            ? restaurant.distance.toFixed(1) + ' km'
            : (String(restaurant.distance).trim() || null);
    }

    const metaParts = [ratingHtml];
    if (distanceText) {
        metaParts.push(esc(distanceText));
    }
    if ((typeof restaurant.rating === 'number' && Number.isFinite(restaurant.rating)) || distanceText) {
        metaParts.push('<span class="text-[11px] text-dark/45">Demo/Est.</span>');
    }
    const metaHtml = metaParts.join(' &middot; ');

    const isFav = (typeof isActiveFavorite === 'boolean') ? isActiveFavorite : isFavorite(restaurant.id);
    const favClass = isFav ? 'btn-favorite is-active' : 'btn-favorite';
    const favLabel = esc(isFav ? `Remove ${restaurant.name} from favorites` : `Save ${restaurant.name} to favorites`);
    const favPressed = isFav ? 'true' : 'false';

    const cardImg = (restaurant.hero_image || restaurant.image) ? getAssetPath(restaurant.hero_image || restaurant.image) : '';
    const imgStyle = cardImg ? ` style="background-image: url('${esc(cardImg)}'); background-size: cover; background-position: center;"` : '';
    if (typeof restaurant.latitude === 'number') article.dataset.lat = String(restaurant.latitude);
    if (typeof restaurant.longitude === 'number') article.dataset.lon = String(restaurant.longitude);
    article.dataset.name = restaurant.name || '';
    article.dataset.category = restaurant.category || '';

    const catText = restaurant.cuisine ? `${safeCategory} &middot; ${esc(restaurant.cuisine)}` : safeCategory;
    const todayStatus = (typeof getRestaurantTodayStatus === 'function') ? getRestaurantTodayStatus(restaurant) : null;
    const statusBadgeHtml = todayStatus
        ? `<span class="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/95 backdrop-blur-xs text-dark shadow-2xs"><span class="w-1.5 h-1.5 rounded-full ${todayStatus.isOpen ? 'bg-[#6F8064]' : 'bg-dark/40'}"></span>${esc(todayStatus.label)}</span>`
        : '';
    const stopCode = (typeof getAtlasStopCode === 'function') ? getAtlasStopCode(restaurant) : '';
    const stopBadgeHtml = stopCode ? `<span class="absolute top-3 right-3 inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold tracking-wider bg-dark/90 backdrop-blur-xs text-white uppercase shadow-2xs">${esc(stopCode)}</span>` : '';

    article.innerHTML = `<div class="restaurant-card-media relative">
        <a href="${href}" class="block" aria-label="View ${safeName}" tabindex="-1">
          <div class="restaurant-card-image relative" aria-hidden="true"${imgStyle}>
            ${statusBadgeHtml}${stopBadgeHtml}
          </div>
        </a>
        <button type="button" class="${favClass}" aria-label="${favLabel}" aria-pressed="${favPressed}"><span aria-hidden="true">&hearts;</span></button>
      </div>
      <a href="${href}" class="card-link-wrapper" aria-label="View ${safeName}">
        <div class="restaurant-card-content">
          <h3 class="text-lead">${safeName}</h3>
          <p class="text-xs text-dark/65 mb-1">${catText}</p>
          <p class="text-meta text-muted">${metaHtml}</p>
        </div>
      </a>
      <div class="px-4 py-2.5 border-t border-dark/8 flex items-center justify-between gap-2">
        <button type="button" class="btn-focus-map text-xs font-medium text-dark/70 hover:text-terracotta transition-colors cursor-pointer bg-transparent border-0 p-0" data-focus-restaurant="${safeId}" aria-label="Locate ${safeName} on map">
          Focus on Map
        </button>
        <button type="button" class="btn-quest-checkin inline-flex items-center px-2.5 py-1 rounded-full bg-dark/[0.04] hover:bg-terracotta hover:text-white hover:border-terracotta text-dark/80 text-[11px] font-medium transition-colors cursor-pointer border border-dark/12" data-checkin-restaurant="${safeId}" data-restaurant-name="${safeName}">
          <span>Check In &middot; +25 XP</span>
        </button>
      </div>`;

    return article;
}

/**
 * Renders all restaurants from the canonical dataset into the target .restaurant-grid.
 * Clears any previous content to prevent duplication.
 */
function renderRestaurantCards(restaurants, grid) {
    if (!grid) return;

    // Fragment for efficient single-reflow insertion
    const fragment = document.createDocumentFragment();
    const linkBase = 'restaurant' + getPageExtension();
    restaurants.forEach(restaurant => {
        fragment.appendChild(createRestaurantCard(restaurant, linkBase));
    });

    // Clear only the injected comment placeholder — safe even if already empty
    grid.innerHTML = '';
    grid.appendChild(fragment);
}

// ==========================================
// Homepage Rail Rendering
// ==========================================

// ==========================================
// Phase 03 / Task 02: Geoapify Places API Integration
// ==========================================

const GEOAPIFY_API_KEY = (typeof window !== 'undefined' && (window.GEOAPIFY_API_KEY || (window.BITEMAP_CONFIG && window.BITEMAP_CONFIG.GEOAPIFY_API_KEY))) || 'YOUR_API_KEY';
const GEOAPIFY_PLACES_ENDPOINT = 'https://api.geoapify.com/v2/places';
const GEOAPIFY_AUTOCOMPLETE_ENDPOINT = 'https://api.geoapify.com/v1/geocode/autocomplete';
const GEOAPIFY_PLACE_DETAILS_ENDPOINT = 'https://api.geoapify.com/v2/place-details';

/**
 * Normalizes a Geoapify GeoJSON feature into a BiteMap discovery card object.
 * Maps available properties and applies graceful fallbacks for missing data.
 * @param {object} feature - GeoJSON feature from Geoapify Places API
 * @returns {object|null}
 */
function normalizeGeoapifyPlace(feature) {
    if (!feature || typeof feature !== 'object') return null;
    const props = feature.properties;
    if (!props || typeof props !== 'object') return null;

    // Feature must have at least a place name or address to be considered valid
    const name = props.name || props.address_line1;
    if (!name || typeof name !== 'string' || !name.trim()) return null;
    const cleanName = name.trim();

    const placeId = props.place_id ? `geo-${props.place_id}` : `geo-${Math.random().toString(36).slice(2, 9)}`;

    // Category detection from Geoapify hierarchical categories
    let category = 'Restaurant';
    let cuisine = null;
    const cats = Array.isArray(props.categories) ? props.categories : [];

    if (cats.some(c => c === 'catering.cafe' || c.startsWith('catering.cafe.'))) {
        category = 'Cafe & Coffee';
    } else if (cats.some(c => c === 'catering.fast_food' || c.startsWith('catering.fast_food.'))) {
        category = 'Fast Food';
    } else if (cats.some(c => c.includes('asian') || c.includes('noodle') || c.includes('japanese') || c.includes('chinese'))) {
        category = 'Asian Food';
    } else if (cats.some(c => c.includes('bakery') || c.includes('dessert'))) {
        category = 'Dessert & Bakery';
    } else if (cats.some(c => c === 'catering.restaurant' || c.startsWith('catering.restaurant.'))) {
        category = 'Restaurant';
    }

    const cuisineCat = cats.find(c => c.startsWith('catering.restaurant.') && c !== 'catering.restaurant');
    if (cuisineCat) {
        const raw = cuisineCat.replace('catering.restaurant.', '');
        cuisine = raw.charAt(0).toUpperCase() + raw.slice(1).replace(/_/g, ' ');
    }

    // Keyword fallback when categories array is empty or default
    if (category === 'Restaurant') {
        const lowerName = cleanName.toLowerCase();
        if (/ramen|sushi|udon|noodle|mie|bakmi|dimsum|bento|japanese|chinese|thai|korean/.test(lowerName)) {
            category = 'Asian Food';
            if (lowerName.includes('ramen') || lowerName.includes('sushi') || lowerName.includes('bento')) {
                cuisine = 'Japanese';
            }
        } else if (/kopi|coffee|cafe|kafe|espresso/.test(lowerName)) {
            category = 'Cafe & Coffee';
        } else if (/burger|pizza|fried chicken|fast food/.test(lowerName)) {
            category = 'Fast Food';
        } else if (/bakery|roti|cake|pastry|dessert|gelato|ice cream/.test(lowerName)) {
            category = 'Dessert & Bakery';
        }
    }

    // Distance conversion: distance < 1000m -> "350 m", >= 1000m -> "1.2 km"
    let distance = null;
    if (typeof props.distance === 'number' && !isNaN(props.distance)) {
        if (props.distance < 1000) {
            distance = `${Math.round(props.distance)} m`;
        } else {
            distance = `${(props.distance / 1000).toFixed(1)} km`;
        }
    }

    const location = props.formatted || props.address_line1 || props.city || 'Location unavailable';

    return {
        id: placeId,
        name: cleanName,
        category,
        cuisine,
        distance,
        rating: null, // OpenStreetMap does not provide review star ratings
        description: props.description || 'Description unavailable.',
        location,
        hours: props.opening_hours || null,
        gallery: [],
        menu: [],
        reservation_enabled: false,
        isExternal: true
    };
}

/**
 * Processes an array of Geoapify GeoJSON features, normalizes them,
 * and renders up to 5 discovery cards into the target rail.
 * @param {Array<object>} features - Array of GeoJSON features
 * @param {HTMLElement} rail - Container element (.content-rail)
 * @returns {number} Number of cards successfully rendered
 */
function renderGeoapifyPlaces(features, rail) {
    if (!rail || !Array.isArray(features)) return 0;
    const places = features
        .map(normalizeGeoapifyPlace)
        .filter(Boolean);

    if (places.length === 0) return 0;

    const fragment = document.createDocumentFragment();
    const linkBase = 'pages/restaurant' + getPageExtension();
    places.slice(0, 5).forEach(place => {
        fragment.appendChild(createRestaurantCard(place, linkBase));
    });

    rail.innerHTML = '';
    rail.appendChild(fragment);
    initFavorites(rail);
    return places.length;
}

/**
 * Controlled sample GeoJSON FeatureCollection used strictly for verifying
 * the normalization, DOM transformation, and rendering pipeline without
 * exposing or requiring a real API key.
 * Never added to BITEMAP_RESTAURANTS.
 */
const SAMPLE_GEOAPIFY_PLACES = {
    type: 'FeatureCollection',
    features: [
        {
            type: 'Feature',
            properties: {
                name: 'Kopi Nostalgia Menteng',
                formatted: 'Jl. HOS Cokroaminoto No. 42, Menteng, Jakarta Pusat',
                categories: ['catering', 'catering.cafe', 'catering.cafe.coffee'],
                distance: 350,
                place_id: 'sample-cafe-001'
            },
            geometry: {
                type: 'Point',
                coordinates: [106.8294, -6.1962]
            }
        },
        {
            type: 'Feature',
            properties: {
                name: 'Sinar Minang Nusantara',
                formatted: 'Jl. Sabang No. 18, Kebon Sirih, Jakarta Pusat',
                categories: ['catering', 'catering.restaurant', 'catering.restaurant.indonesian'],
                distance: 1200,
                place_id: 'sample-rest-002'
            },
            geometry: {
                type: 'Point',
                coordinates: [106.8251, -6.1865]
            }
        },
        {
            type: 'Feature',
            properties: {
                name: 'Tokyo Noodle Bar',
                formatted: 'Jl. Wahid Hasyim No. 84, Gondangdia, Jakarta Pusat',
                categories: ['catering', 'catering.restaurant', 'catering.restaurant.japanese', 'catering.restaurant.asian'],
                distance: 2450,
                place_id: 'sample-asian-003'
            },
            geometry: {
                type: 'Point',
                coordinates: [106.8335, -6.1887]
            }
        }
    ]
};

/**
 * Renders skeleton placeholder cards in the rail during asynchronous API loading.
 * @param {HTMLElement} rail
 * @param {number} [count=5]
 */
function renderRailLoading(rail, count = 5) {
    if (!rail) return;
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
        const skeleton = document.createElement('div');
        skeleton.className = 'restaurant-card animate-pulse';
        skeleton.setAttribute('aria-hidden', 'true');
        skeleton.innerHTML = `
            <div class="restaurant-card-image" style="background: rgba(36,33,29,0.06);"></div>
            <div class="restaurant-card-content">
                <div style="height: 1.25rem; background: rgba(36,33,29,0.08); border-radius: 4px; margin-bottom: 0.5rem; width: 75%;"></div>
                <div style="height: 0.875rem; background: rgba(36,33,29,0.05); border-radius: 4px; margin-bottom: 0.5rem; width: 50%;"></div>
                <div style="height: 0.75rem; background: rgba(36,33,29,0.04); border-radius: 4px; width: 65%;"></div>
            </div>
        `;
        fragment.appendChild(skeleton);
    }
    rail.innerHTML = '';
    rail.appendChild(fragment);
}

/**
 * Returns a deduplicated copy of restaurants sorted by descending numeric rating.
 * Safely places restaurants lacking numeric ratings at the end without NaN issues.
 * @param {Array<object>} restaurants
 * @returns {Array<object>}
 */
function sortRestaurantsByRatingDescending(restaurants) {
    return deduplicateRestaurantsById(restaurants)
        .slice()
        .sort((a, b) => {
            const ratingA = (typeof a.rating === 'number' && Number.isFinite(a.rating)) ? a.rating : -1;
            const ratingB = (typeof b.rating === 'number' && Number.isFinite(b.rating)) ? b.rating : -1;
            return ratingB - ratingA;
        });
}

/**
 * Fallback renderer for "Popular Near You" rail.
 * Restores active BiteMap discovery cards sorted by rating if external/remote fetch fails.
 * @param {HTMLElement} [rail]
 */
function renderCanonicalPopularRail(rail) {
    if (!rail) {
        const section = document.querySelector('[aria-labelledby="popular-heading"]');
        if (section) rail = resolveHomeSectionContainer(section);
    }
    if (!rail) return;

    const subset = sortRestaurantsByRatingDescending(getRestaurants()).slice(0, 5);
    const fragment = document.createDocumentFragment();
    const linkBase = 'pages/restaurant' + getPageExtension();
    subset.forEach(r => fragment.appendChild(createRestaurantCard(r, linkBase)));
    rail.innerHTML = '';
    rail.appendChild(fragment);
    initFavorites(rail);
    if (typeof renderQuestUI === 'function') {
        renderQuestUI();
    }
}

/**
 * Fetches discovery places from Geoapify Places API for the "Popular Near You" rail,
 * or hydrates from the centralized Catalog Store (Laravel -> Legacy API -> JSON -> static)
 * when Geoapify API key is not configured.
 * Preserves top-5 descending rating sorting and existing card presentation.
 * @param {HTMLElement} rail
 * @param {{ lon?: number, lat?: number, longitude?: number, latitude?: number, radius?: number }|null} [coords=null]
 * @returns {Promise<number>} Number of places rendered
 */
async function fetchPopularNearYou(rail, coords = null) {
    if (!rail) return 0;

    // 1. Show loading skeleton cards while request is in flight
    renderRailLoading(rail);

    // Zero-cost Catalog Store path (Laravel primary with legacy/static fallbacks) when Geoapify API key is not configured
    const hasGeoKey = Boolean(GEOAPIFY_API_KEY && GEOAPIFY_API_KEY !== 'YOUR_API_KEY');
    if (!hasGeoKey) {
        try {
            const hydrated = await hydrateRestaurantCatalog();
            const items = sortRestaurantsByRatingDescending(Array.isArray(hydrated) ? hydrated : getRestaurants());
            if (items.length === 0) {
                renderNearbyEmptyState(rail);
                return 0;
            }
            const topItems = items.slice(0, 5);
            const linkBase = 'pages/restaurant' + getPageExtension();
            const fragment = document.createDocumentFragment();
            topItems.forEach(r => fragment.appendChild(createRestaurantCard(r, linkBase)));
            rail.innerHTML = '';
            rail.appendChild(fragment);
            initFavorites(rail);
            if (typeof renderQuestUI === 'function') {
                renderQuestUI();
            }
            return topItems.length;
        } catch (localErr) {
            renderCanonicalPopularRail(rail);
            throw localErr;
        }
    }

    const isCustomCoords = !!(coords && (typeof coords.lon === 'number' || typeof coords.longitude === 'number') && (typeof coords.lat === 'number' || typeof coords.latitude === 'number'));
    const targetLon = isCustomCoords ? (coords.lon ?? coords.longitude) : 106.8456;
    const targetLat = isCustomCoords ? (coords.lat ?? coords.latitude) : -6.2088;
    const radius = coords && typeof coords.radius === 'number' ? coords.radius : 5000;

    const params = new URLSearchParams({
        categories: 'catering.restaurant,catering.cafe',
        filter: `circle:${targetLon},${targetLat},${radius}`,
        bias: `proximity:${targetLon},${targetLat}`,
        limit: '10',
        apiKey: GEOAPIFY_API_KEY
    });
    const url = `${GEOAPIFY_PLACES_ENDPOINT}?${params.toString()}`;

    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 6000) : null;
    let isCommitted = false;

    try {
        const response = await fetch(url, controller ? { signal: controller.signal } : {});
        if (timeoutId) clearTimeout(timeoutId);

        if (!response.ok) {
            throw new Error(`Geoapify API responded with status ${response.status}`);
        }

        const data = await response.json();
        if (!data || typeof data !== 'object' || !Array.isArray(data.features) || data.features.length === 0) {
            if (isCustomCoords) {
                renderNearbyEmptyState(rail);
                isCommitted = true;
                return 0;
            }
            throw new Error('Invalid or empty GeoJSON FeatureCollection');
        }

        const count = renderGeoapifyPlaces(data.features, rail);
        if (count === 0) {
            if (isCustomCoords) {
                renderNearbyEmptyState(rail);
                isCommitted = true;
                return 0;
            }
            throw new Error('No valid places after normalization');
        }
        isCommitted = true;
        return count;
    } catch (error) {
        if (timeoutId) clearTimeout(timeoutId);
        if (!isCommitted) {
            // Graceful error fallback: restore canonical BiteMap discovery rail
            renderCanonicalPopularRail(rail);
            isCommitted = true;
        }
        throw error;
    }
}

// ==========================================
// Step C1 & C2: Location Autocomplete & Resolution
// ==========================================

let currentSelectedLocation = null;

/**
 * Defensive validator for selected location objects.
 * Verifies that coordinates are finite numbers within valid geographic ranges
 * (-90 <= lat <= 90, -180 <= lon <= 180), and that label or formatted address exists.
 * @param {object|null} loc
 * @returns {boolean}
 */
function isValidSelectedLocation(loc) {
    if (!loc || typeof loc !== 'object') return false;

    // Check latitude and longitude numeric finiteness
    const lat = loc.lat;
    const lon = loc.lon;
    if (typeof lat !== 'number' || typeof lon !== 'number' || !Number.isFinite(lat) || !Number.isFinite(lon)) {
        return false;
    }

    // Latitude must be between -90 and 90 degrees
    if (lat < -90 || lat > 90) return false;

    // Longitude must be between -180 and 180 degrees
    if (lon < -180 || lon > 180) return false;

    // Non-empty label or formatted string
    const label = (loc.label || loc.name || '').trim();
    const formatted = (loc.formatted || '').trim();
    if (!label && !formatted) return false;

    return true;
}

/**
 * Returns a shallow copy of the currently selected transient location state, or null.
 * Strictly transient in memory — never persisted in localStorage, sessionStorage, cookies, or indexedDB.
 * @returns {{ id: string, label: string, formatted: string, address_line1: string, address_line2: string, city: string, state: string, postcode: string, lat: number, lon: number, result_type: string, confidence: number|null }|null}
 */
function getSelectedLocation() {
    return currentSelectedLocation ? { ...currentSelectedLocation } : null;
}

/**
 * Normalizes and stores the transient selected location context in memory.
 * Strictly verifies coordinates via isValidSelectedLocation before accepting.
 * Rejects invalid coordinate records without mutating or corrupting active state.
 * @param {object|null} loc - Candidate location object
 * @returns {boolean} True if successfully stored or cleared, false if rejected
 */
function setSelectedLocation(loc) {
    if (!loc) {
        currentSelectedLocation = null;
        return true;
    }

    // Build canonical structured candidate
    const id = loc.id || (loc.place_id ? `loc-${loc.place_id}` : `loc-${Math.random().toString(36).slice(2, 9)}`);
    const label = (loc.label || loc.name || loc.address_line1 || loc.formatted || '').trim();
    const formatted = (loc.formatted || label).trim();
    const address_line1 = (loc.address_line1 || '').trim();
    const address_line2 = (loc.address_line2 || '').trim();
    const city = (loc.city || '').trim();
    const state = (loc.state || '').trim();
    const postcode = (loc.postcode || '').trim();
    const lat = (typeof loc.lat === 'number' && Number.isFinite(loc.lat)) ? loc.lat : null;
    const lon = (typeof loc.lon === 'number' && Number.isFinite(loc.lon)) ? loc.lon : null;
    const result_type = loc.result_type || 'unknown';
    const confidence = (typeof loc.confidence === 'number' && Number.isFinite(loc.confidence))
        ? loc.confidence
        : (loc.rank && typeof loc.rank.confidence === 'number' && Number.isFinite(loc.rank.confidence) ? loc.rank.confidence : null);

    const candidate = {
        id,
        label,
        formatted,
        address_line1,
        address_line2,
        city,
        state,
        postcode,
        lat,
        lon,
        result_type,
        confidence
    };

    if (!isValidSelectedLocation(candidate)) {
        // Defensive: reject invalid selection without corrupting existing state
        return false;
    }

    currentSelectedLocation = candidate;
    return true;
}

/**
 * Normalizes a raw Geoapify autocomplete result into a structured BiteMap location suggestion object.
 * Maps available properties and applies graceful fallbacks for missing data.
 * @param {object} item - Raw Geoapify autocomplete item
 * @returns {object|null}
 */
function normalizeGeoapifyAutocomplete(item) {
    if (!item || typeof item !== 'object') return null;
    const props = item.properties || item;

    const name = (props.name || props.address_line1 || props.formatted || '').trim();
    const formatted = (props.formatted || name).trim();
    if (!formatted && !name) return null;

    const id = props.place_id ? `loc-${props.place_id}` : `loc-${Math.random().toString(36).slice(2, 9)}`;

    let lat = null;
    let lon = null;
    if (typeof props.lat === 'number' && Number.isFinite(props.lat)) lat = props.lat;
    if (typeof props.lon === 'number' && Number.isFinite(props.lon)) lon = props.lon;
    if ((lat === null || lon === null) && item.geometry && Array.isArray(item.geometry.coordinates)) {
        if (typeof item.geometry.coordinates[0] === 'number' && Number.isFinite(item.geometry.coordinates[0])) {
            lon = item.geometry.coordinates[0];
        }
        if (typeof item.geometry.coordinates[1] === 'number' && Number.isFinite(item.geometry.coordinates[1])) {
            lat = item.geometry.coordinates[1];
        }
    }

    const confidence = (props.rank && typeof props.rank.confidence === 'number' && Number.isFinite(props.rank.confidence))
        ? props.rank.confidence
        : (typeof props.confidence === 'number' && Number.isFinite(props.confidence) ? props.confidence : null);

    return {
        id,
        name,
        label: name || formatted,
        formatted,
        address_line1: (props.address_line1 || '').trim(),
        address_line2: (props.address_line2 || '').trim(),
        city: (props.city || props.county || '').trim(),
        state: (props.state || '').trim(),
        postcode: (props.postcode || '').trim(),
        lat,
        lon,
        result_type: props.result_type || 'unknown',
        confidence
    };
}

/**
 * Queries Geoapify Address Autocomplete API for up to 5 location suggestions in Indonesia.
 * Debounced, cancellable via AbortSignal, and strictly transient.
 * @param {string} query - Location search text (minimum 2 chars)
 * @param {AbortSignal} [signal] - Optional abort signal
 * @returns {Promise<Array<object>>} Normalized suggestions
 */
async function fetchLocationAutocomplete(query, signal = null) {
    const cleanQuery = (query || '').trim();
    if (cleanQuery.length < 2) return [];

    const apiKey = (typeof window !== 'undefined' && window.GEOAPIFY_API_KEY) || GEOAPIFY_API_KEY;
    if (!apiKey || apiKey === 'YOUR_API_KEY') {
        const localUrl = `${getAssetPath('api/restaurants.php')}?autocomplete=${encodeURIComponent(cleanQuery)}`;
        const localRes = await fetch(localUrl, signal ? { signal } : {});
        if (!localRes.ok) {
            throw new Error(`BiteMap Autocomplete API responded with status ${localRes.status}`);
        }
        const localData = await localRes.json();
        return Array.isArray(localData.results) ? localData.results.slice(0, 5) : [];
    }

    const params = new URLSearchParams({
        text: cleanQuery,
        format: 'json',
        limit: '5',
        filter: 'countrycode:id',
        lang: 'en',
        apiKey: apiKey
    });
    const url = `${GEOAPIFY_AUTOCOMPLETE_ENDPOINT}?${params.toString()}`;

    const response = await fetch(url, signal ? { signal } : {});
    if (!response.ok) {
        throw new Error(`Geoapify Autocomplete API responded with status ${response.status}`);
    }

    const data = await response.json();
    const rawItems = Array.isArray(data.results)
        ? data.results
        : (Array.isArray(data.features) ? data.features : []);

    return rawItems
        .map(normalizeGeoapifyAutocomplete)
        .filter(Boolean)
        .slice(0, 5);
}

/**
 * Initializes the debounced location autocomplete experience on .location-input elements
 * (#hero-location on homepage and #explore-location on explore page).
 * Manages 6 distinct states: Idle, Searching, Suggestions, Empty, Error, Selected.
 * Supports keyboard navigation (ArrowDown, ArrowUp, Enter, Escape) and click outside dismissal.
 */
function initLocationAutocomplete() {
    const inputs = document.querySelectorAll('.location-input, #hero-location, #explore-location');
    if (!inputs.length) return;

    inputs.forEach(input => {
        if (!input || input.dataset.autocompleteBound) return;
        input.dataset.autocompleteBound = 'true';

        // 1. Wrap input dynamically if not already wrapped
        let wrapper = input.parentElement;
        if (!wrapper || !wrapper.classList.contains('location-input-wrapper')) {
            wrapper = document.createElement('div');
            wrapper.className = 'location-input-wrapper relative flex-1 min-w-0';
            input.parentNode.insertBefore(wrapper, input);
            wrapper.appendChild(input);
            input.classList.remove('flex-1');
            input.classList.add('w-full');
        }

        // 2. Setup ARIA and autocomplete attributes on input
        const dropdownId = `${input.id || 'location'}-autocomplete-dropdown`;
        input.setAttribute('role', 'combobox');
        input.setAttribute('aria-autocomplete', 'list');
        input.setAttribute('aria-expanded', 'false');
        input.setAttribute('aria-haspopup', 'listbox');
        input.setAttribute('aria-controls', dropdownId);
        input.setAttribute('autocomplete', 'off');

        // 3. Create dropdown element
        let dropdown = wrapper.querySelector('.location-dropdown');
        if (!dropdown) {
            dropdown = document.createElement('ul');
            dropdown.className = 'location-dropdown hidden';
            dropdown.id = dropdownId;
            dropdown.setAttribute('role', 'listbox');
            dropdown.setAttribute('aria-label', 'Location suggestions');
            dropdown.style.display = 'none';
            wrapper.appendChild(dropdown);
        }

        let debounceTimer = null;
        let activeController = null;
        let currentSuggestions = [];
        let activeIndex = -1;

        function openDropdown() {
            dropdown.classList.remove('hidden');
            dropdown.style.display = 'block';
            input.setAttribute('aria-expanded', 'true');
        }

        function closeDropdown() {
            dropdown.classList.add('hidden');
            dropdown.style.display = 'none';
            input.setAttribute('aria-expanded', 'false');
            activeIndex = -1;
            input.removeAttribute('aria-activedescendant');
        }

        function renderLoading() {
            openDropdown();
            dropdown.innerHTML = `
                <li class="location-dropdown-status" role="status">
                    <span class="location-dropdown-spinner" aria-hidden="true">&#9687;</span>
                    <span>Searching locations...</span>
                </li>
            `;
        }

        function renderEmpty() {
            openDropdown();
            dropdown.innerHTML = `
                <li class="location-dropdown-status" role="status">
                    <span style="opacity: 0.5;" aria-hidden="true">&#128269;</span>
                    <span>No locations found.</span>
                </li>
            `;
        }

        function renderError(message) {
            openDropdown();
            dropdown.innerHTML = `
                <li class="location-dropdown-status is-error" role="alert">
                    <span aria-hidden="true">&#9888;</span>
                    <span>${message || 'Location search is temporarily unavailable.'}</span>
                </li>
            `;
        }

        function selectItem(item) {
            if (!item) return;
            const success = setSelectedLocation(item);
            if (!success) {
                renderError('Selected location has invalid coordinates.');
                return;
            }
            input.value = item.formatted || item.label || item.name;
            closeDropdown();
            // Dispatch native change event in case other listeners need to know
            input.dispatchEvent(new Event('change', { bubbles: true }));
        }

        function highlightOption(index) {
            const options = dropdown.querySelectorAll('.location-dropdown-item');
            options.forEach((opt, idx) => {
                if (idx === index) {
                    opt.classList.add('is-active');
                    opt.setAttribute('aria-selected', 'true');
                    input.setAttribute('aria-activedescendant', opt.id);
                    opt.scrollIntoView({ block: 'nearest' });
                } else {
                    opt.classList.remove('is-active');
                    opt.setAttribute('aria-selected', 'false');
                }
            });
        }

        function renderSuggestions(items) {
            currentSuggestions = items;
            activeIndex = -1;
            input.removeAttribute('aria-activedescendant');

            if (!items || items.length === 0) {
                renderEmpty();
                return;
            }

            openDropdown();
            dropdown.innerHTML = '';

            items.forEach((item, idx) => {
                const li = document.createElement('li');
                li.className = 'location-dropdown-item';
                li.id = `${dropdownId}-opt-${idx}`;
                li.setAttribute('role', 'option');
                li.setAttribute('aria-selected', 'false');

                const iconSpan = document.createElement('span');
                iconSpan.className = 'location-item-icon';
                iconSpan.setAttribute('aria-hidden', 'true');
                iconSpan.innerHTML = '&#128205;';

                const contentDiv = document.createElement('div');
                contentDiv.className = 'location-item-content';

                const titleSpan = document.createElement('span');
                titleSpan.className = 'location-item-title';
                titleSpan.textContent = item.name || item.formatted;
                contentDiv.appendChild(titleSpan);

                const subtitle = item.address_line2 || [item.city, item.state].filter(Boolean).join(', ');
                if (subtitle && subtitle !== item.name) {
                    const subSpan = document.createElement('span');
                    subSpan.className = 'location-item-subtitle';
                    subSpan.textContent = subtitle;
                    contentDiv.appendChild(subSpan);
                }

                li.appendChild(iconSpan);
                li.appendChild(contentDiv);

                li.addEventListener('mousedown', (e) => {
                    // Prevent blur before selection completes
                    e.preventDefault();
                    selectItem(item);
                });

                dropdown.appendChild(li);
            });
        }

        async function handleSearch(query) {
            const trimmed = (query || '').trim();
            if (trimmed.length < 2) {
                if (activeController) {
                    activeController.abort();
                    activeController = null;
                }
                currentSuggestions = [];
                closeDropdown();
                if (!trimmed) {
                    setSelectedLocation(null);
                }
                return;
            }

            if (activeController) {
                activeController.abort();
            }
            activeController = new AbortController();
            const signal = activeController.signal;

            renderLoading();

            try {
                const results = await fetchLocationAutocomplete(trimmed, signal);
                if (signal.aborted) return;
                renderSuggestions(results);
            } catch (err) {
                if (signal.aborted) return;
                renderError('Location search is temporarily unavailable.');
            } finally {
                if (activeController && activeController.signal === signal) {
                    activeController = null;
                }
            }
        }

        // Input event with 350ms debounce
        input.addEventListener('input', () => {
            // Check if user edited text away from the active selected location
            if (currentSelectedLocation) {
                const currentVal = input.value.trim();
                const selFormatted = (currentSelectedLocation.formatted || '').trim();
                const selLabel = (currentSelectedLocation.label || '').trim();
                if (currentVal !== selFormatted && currentVal !== selLabel) {
                    // Invalidate previous coordinate context immediately
                    setSelectedLocation(null);
                }
            }

            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => {
                handleSearch(input.value);
            }, 350);
        });

        // Keydown keyboard navigation
        input.addEventListener('keydown', (e) => {
            const isDropdownOpen = dropdown.style.display !== 'none' && !dropdown.classList.contains('hidden');

            if (e.key === 'ArrowDown') {
                if (!isDropdownOpen && currentSuggestions.length > 0) {
                    e.preventDefault();
                    openDropdown();
                    activeIndex = 0;
                    highlightOption(activeIndex);
                } else if (isDropdownOpen && currentSuggestions.length > 0) {
                    e.preventDefault();
                    activeIndex = (activeIndex + 1) % currentSuggestions.length;
                    highlightOption(activeIndex);
                }
            } else if (e.key === 'ArrowUp') {
                if (isDropdownOpen && currentSuggestions.length > 0) {
                    e.preventDefault();
                    activeIndex = (activeIndex - 1 + currentSuggestions.length) % currentSuggestions.length;
                    highlightOption(activeIndex);
                }
            } else if (e.key === 'Enter') {
                if (isDropdownOpen && activeIndex >= 0 && activeIndex < currentSuggestions.length) {
                    e.preventDefault();
                    selectItem(currentSuggestions[activeIndex]);
                }
            } else if (e.key === 'Escape') {
                if (isDropdownOpen) {
                    e.preventDefault();
                    closeDropdown();
                }
            } else if (e.key === 'Tab') {
                closeDropdown();
            }
        });

        // Focus event: re-open if input has valid query & cached suggestions
        input.addEventListener('focus', () => {
            if (input.value.trim().length >= 2 && currentSuggestions.length > 0) {
                openDropdown();
            }
        });

        // Dismiss dropdown on outside clicks
        document.addEventListener('click', (e) => {
            if (!wrapper.contains(e.target)) {
                closeDropdown();
            }
        });
    });
}

// ==========================================
// Step C3: Live Search Query -> Geoapify Places
// ==========================================

const GEOAPIFY_GEOCODE_SEARCH_ENDPOINT = 'https://api.geoapify.com/v1/geocode/search';

/**
 * Searches external culinary places using Geoapify Places API.
 * Primary strategy: v2/places with catering categories filtered by circle (50km).
 * Secondary fallback: v1/geocode/search for dish/cuisine terms (e.g. "ramen", "martabak") across Indonesia.
 * Normalizes all valid features via normalizeGeoapifyPlace() with isExternal: true.
 * AbortController signals are supported for real-time request cancellation.
 * 
 * Supports location context: uses coordinates from selectedLocation if present;
 * otherwise gracefully falls back to default proximity coordinates (Central Jakarta demo baseline).
 * 
 * @param {string} query - Search term entered by user (min 2 chars)
 * @param {AbortSignal} [signal] - Optional abort signal
 * @param {object|null} [locationContext=null] - Optional location object with { lat, lon, label }
 * @returns {Promise<{ ok: boolean, query: string, places: Array<object>, count: number, error?: string, status: number, sourceEndpoint?: string, locationContext?: object|null, searchCenter?: { lon: number, lat: number } }>}
 */
async function fetchGeoapifyPlacesSearch(query, signal = null, locationContext = null) {
    const cleanQuery = (typeof query === 'string' ? query.trim() : '');
    if (cleanQuery.length < 2) {
        return { ok: true, query: cleanQuery, places: [], count: 0, status: 200, locationContext: null, searchCenter: null };
    }

    const apiKey = (typeof window !== 'undefined' && window.GEOAPIFY_API_KEY) || GEOAPIFY_API_KEY;
    if (!apiKey || apiKey === 'YOUR_API_KEY') {
        return { ok: false, query: cleanQuery, places: [], count: 0, error: 'API_KEY_UNAUTHENTICATED', status: 401, locationContext: null, searchCenter: null };
    }

    // Determine location context: explicit locationContext argument, or canonical getSelectedLocation()
    const loc = locationContext || (typeof getSelectedLocation === 'function' ? getSelectedLocation() : null);
    const hasValidLocation = isValidSelectedLocation(loc);

    // If valid selectedLocation exists, use its coordinates; otherwise fallback to C3 Central Jakarta demo baseline
    const targetLon = hasValidLocation ? loc.lon : 106.8456;
    const targetLat = hasValidLocation ? loc.lat : -6.2088;
    const radius = 50000;

    // 1. Primary endpoint: v2/places filtered by catering categories with target coordinates
    const placesParams = new URLSearchParams({
        categories: 'catering.restaurant,catering.cafe,catering.fast_food',
        name: cleanQuery,
        filter: `circle:${targetLon},${targetLat},${radius}`,
        bias: `proximity:${targetLon},${targetLat}`,
        limit: '12',
        apiKey: apiKey
    });
    const placesUrl = `${GEOAPIFY_PLACES_ENDPOINT}?${placesParams.toString()}`;

    try {
        const placesRes = await fetch(placesUrl, signal ? { signal } : {});
        if (!placesRes.ok) {
            return {
                ok: false,
                query: cleanQuery,
                places: [],
                count: 0,
                error: `HTTP_${placesRes.status}`,
                status: placesRes.status,
                locationContext: hasValidLocation ? { ...loc } : null,
                searchCenter: { lon: targetLon, lat: targetLat }
            };
        }

        const placesData = await placesRes.json();
        let features = Array.isArray(placesData.features) ? placesData.features : [];
        let sourceEndpoint = 'v2/places';

        // 2. Secondary fallback for dish or broad cuisine terms (e.g. "ramen") if v2/places returns 0 features
        if (features.length === 0) {
            const geocodeParams = new URLSearchParams({
                text: cleanQuery,
                filter: 'countrycode:id',
                bias: `proximity:${targetLon},${targetLat}`,
                limit: '12',
                apiKey: apiKey
            });
            const geocodeUrl = `${GEOAPIFY_GEOCODE_SEARCH_ENDPOINT}?${geocodeParams.toString()}`;
            const geocodeRes = await fetch(geocodeUrl, signal ? { signal } : {});
            if (!geocodeRes.ok) {
                return {
                    ok: false,
                    query: cleanQuery,
                    places: [],
                    count: 0,
                    error: `HTTP_${geocodeRes.status}`,
                    status: geocodeRes.status,
                    locationContext: hasValidLocation ? { ...loc } : null,
                    searchCenter: { lon: targetLon, lat: targetLat }
                };
            }
            const geocodeData = await geocodeRes.json();
            features = Array.isArray(geocodeData.features) ? geocodeData.features : [];
            sourceEndpoint = 'v1/geocode/search';
        }

        // 3. Normalize external features into BiteMap discovery card objects
        const places = features
            .map(normalizeGeoapifyPlace)
            .filter(Boolean);

        return {
            ok: true,
            query: cleanQuery,
            places,
            count: places.length,
            status: 200,
            sourceEndpoint,
            locationContext: hasValidLocation ? { ...loc } : null,
            searchCenter: { lon: targetLon, lat: targetLat }
        };
    } catch (err) {
        if (err.name === 'AbortError' || (signal && signal.aborted)) {
            throw err;
        }
        return {
            ok: false,
            query: cleanQuery,
            places: [],
            count: 0,
            error: err.message || 'NETWORK_ERROR',
            status: 0,
            locationContext: hasValidLocation ? { ...loc } : null,
            searchCenter: { lon: targetLon, lat: targetLat }
        };
    }
}

/**
 * Safely parses raw OpenStreetMap opening_hours string into BiteMap canonical hours format.
 * Maps standard day expressions (e.g. "Mo-Su 08:00-22:00") into day-keyed records.
 * Returns null if format is unparseable or empty.
 * @param {string} raw - Raw OSM opening_hours string
 * @returns {object|null}
 */
function parseOsmOpeningHours(raw) {
    if (!raw || typeof raw !== 'string') return null;
    const str = raw.trim();
    if (!str) return null;

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const dayMap = {
        'mo': 'Monday', 'tu': 'Tuesday', 'we': 'Wednesday', 'th': 'Thursday',
        'fr': 'Friday', 'sa': 'Saturday', 'su': 'Sunday'
    };

    const result = {};

    if (str === '24/7') {
        days.forEach(d => { result[d] = '00:00 – 24:00'; });
        return result;
    }

    // Pattern like: "10:00-22:00"
    const simpleTime = str.match(/^(\d{1,2}:\d{2})\s*-\s*(\d{1,2}:\d{2})$/);
    if (simpleTime) {
        const formatted = `${simpleTime[1]} – ${simpleTime[2]}`;
        days.forEach(d => { result[d] = formatted; });
        return result;
    }

    // Split segments by semicolon
    const segments = str.split(';');
    let parsedAny = false;

    for (const seg of segments) {
        const trimmed = seg.trim();
        const match = trimmed.match(/([a-zA-Z,\s-]+)\s+(\d{1,2}:\d{2})\s*-\s*(\d{1,2}:\d{2})/i);
        if (match) {
            const dayPart = match[1].trim().toLowerCase();
            const timePart = `${match[2]} – ${match[3]}`;

            const rangeMatch = dayPart.match(/([a-z]{2})\s*-\s*([a-z]{2})/);
            if (rangeMatch) {
                const startDayKey = rangeMatch[1];
                const endDayKey = rangeMatch[2];
                const keys = ['mo', 'tu', 'we', 'th', 'fr', 'sa', 'su'];
                const sIdx = keys.indexOf(startDayKey);
                const eIdx = keys.indexOf(endDayKey);
                if (sIdx !== -1 && eIdx !== -1) {
                    for (let i = sIdx; i <= (eIdx >= sIdx ? eIdx : eIdx + 7); i++) {
                        const k = keys[i % 7];
                        result[dayMap[k]] = timePart;
                        parsedAny = true;
                    }
                }
            } else {
                const list = dayPart.split(',').map(s => s.trim().slice(0, 2));
                list.forEach(k => {
                    if (dayMap[k]) {
                        result[dayMap[k]] = timePart;
                        parsedAny = true;
                    }
                });
            }
        }
    }

    return parsedAny ? result : null;
}

/**
 * Normalizes a Geoapify Place Details GeoJSON feature into a safe BiteMap restaurant detail object.
 * Strictly adheres to verified API capability: never invents fake ratings, reviews, photos, or menus.
 *
 * @param {object} feature - GeoJSON feature from v2/place-details
 * @param {string} rawPlaceId - Raw Geoapify place identifier
 * @returns {object|null}
 */
function normalizeGeoapifyPlaceDetails(feature, rawPlaceId) {
    if (!feature || typeof feature !== 'object') return null;
    const props = feature.properties || {};

    const cleanName = (props.name || props.address_line1 || 'Restaurant').trim();
    const placeId = `geo-${rawPlaceId || props.place_id}`;

    // Category and cuisine detection
    const cats = Array.isArray(props.categories) ? props.categories : [];
    let category = 'Restaurant';
    let cuisine = null;

    if (cats.some(c => c.includes('cafe') || c.includes('coffee'))) {
        category = 'Cafe & Coffee';
    } else if (cats.some(c => c.includes('fast_food'))) {
        category = 'Fast Food';
    } else if (cats.some(c => c.includes('japanese') || c.includes('asian') || c.includes('chinese') || c.includes('korean') || c.includes('noodle'))) {
        category = 'Asian Food';
    } else if (cats.some(c => c.includes('bakery') || c.includes('dessert'))) {
        category = 'Dessert & Bakery';
    }

    // Cuisine detection from categories or catering object
    const cuisineCat = cats.find(c => c.startsWith('catering.restaurant.') && c !== 'catering.restaurant');
    if (cuisineCat) {
        const raw = cuisineCat.replace('catering.restaurant.', '');
        cuisine = raw.charAt(0).toUpperCase() + raw.slice(1).replace(/_/g, ' ');
    } else if (props.catering && props.catering.cuisine) {
        const raw = String(props.catering.cuisine);
        cuisine = raw.charAt(0).toUpperCase() + raw.slice(1).replace(/_/g, ' ');
    } else if (props.datasource?.raw?.cuisine) {
        const raw = String(props.datasource.raw.cuisine);
        cuisine = raw.charAt(0).toUpperCase() + raw.slice(1).replace(/_/g, ' ');
    }

    // Keyword fallback when category is still generic
    if (category === 'Restaurant') {
        const lowerName = cleanName.toLowerCase();
        if (/ramen|sushi|udon|noodle|mie|bakmi|dimsum|bento|japanese|chinese|thai|korean/.test(lowerName)) {
            category = 'Asian Food';
            if (lowerName.includes('ramen') || lowerName.includes('sushi') || lowerName.includes('bento')) {
                cuisine = cuisine || 'Japanese';
            }
        } else if (/kopi|coffee|cafe|kafe|espresso/.test(lowerName)) {
            category = 'Cafe & Coffee';
        } else if (/burger|pizza|fried chicken|fast food/.test(lowerName)) {
            category = 'Fast Food';
        } else if (/bakery|roti|cake|pastry|dessert|gelato|ice cream/.test(lowerName)) {
            category = 'Dessert & Bakery';
        }
    }

    // Description: only use if genuine text is provided
    const description = (props.description && typeof props.description === 'string' && props.description.trim())
        ? props.description.trim()
        : null;

    // Location / formatted address
    const location = props.formatted || props.address_line2 || [props.street, props.city, props.state, props.postcode].filter(Boolean).join(', ') || 'Location unavailable';

    // Coordinates
    const latitude = (typeof props.lat === 'number' && Number.isFinite(props.lat)) ? props.lat : (feature.geometry?.coordinates ? feature.geometry.coordinates[1] : null);
    const longitude = (typeof props.lon === 'number' && Number.isFinite(props.lon)) ? props.lon : (feature.geometry?.coordinates ? feature.geometry.coordinates[0] : null);

    // Distance if provided
    let distance = null;
    if (typeof props.distance === 'number' && !isNaN(props.distance)) {
        if (props.distance < 1000) {
            distance = `${Math.round(props.distance)} m`;
        } else {
            distance = `${(props.distance / 1000).toFixed(1)} km`;
        }
    }

    // Hours: parsed from OSM opening_hours string if available
    const hours = parseOsmOpeningHours(props.opening_hours);

    // Contact: website and phone
    const website = props.website || props.datasource?.raw?.website || null;
    const phone = props.phone || props.datasource?.raw?.phone || null;

    return {
        id: placeId,
        name: cleanName,
        category,
        cuisine,
        rating: null, // OpenStreetMap / Geoapify does not provide star review ratings
        description,
        location,
        latitude,
        longitude,
        distance,
        hours,
        website,
        phone,
        gallery: [], // No remote photos to avoid fake images; triggers existing warm placeholder
        menu: [], // OpenStreetMap has no restaurant menu data; triggers existing empty state
        reservation_enabled: false, // External places have no table reservation engine
        isExternal: true
    };
}

/**
 * Fetches verified external place details from Geoapify Place Details API (v2/place-details).
 * Supports request cancellation via AbortSignal.
 * Strictly avoids persisting data into storage or canonical arrays.
 *
 * @param {string} placeId - External place ID (e.g. "geo-..." or raw place ID)
 * @param {AbortSignal} [signal] - Optional abort signal
 * @returns {Promise<{ ok: boolean, status: number, restaurant: object|null, error?: string }>}
 */
async function fetchGeoapifyPlaceDetails(placeId, signal = null) {
    if (!placeId || typeof placeId !== 'string') {
        return { ok: false, status: 400, restaurant: null, error: 'INVALID_PLACE_ID' };
    }

    const rawPlaceId = placeId.startsWith('geo-') ? placeId.slice(4).trim() : placeId.trim();
    if (!rawPlaceId) {
        return { ok: false, status: 400, restaurant: null, error: 'INVALID_PLACE_ID' };
    }

    const apiKey = (typeof window !== 'undefined' && window.GEOAPIFY_API_KEY) || GEOAPIFY_API_KEY;
    if (!apiKey || apiKey === 'YOUR_API_KEY') {
        return { ok: false, status: 401, restaurant: null, error: 'API_KEY_UNAUTHENTICATED' };
    }

    const params = new URLSearchParams({
        id: rawPlaceId,
        apiKey: apiKey
    });
    const url = `${GEOAPIFY_PLACE_DETAILS_ENDPOINT}?${params.toString()}`;

    try {
        const res = await fetch(url, signal ? { signal } : {});
        if (!res.ok) {
            return {
                ok: false,
                status: res.status,
                restaurant: null,
                error: `HTTP_${res.status}`
            };
        }

        const data = await res.json();
        const features = Array.isArray(data.features) ? data.features : [];
        if (features.length === 0) {
            return {
                ok: false,
                status: 404,
                restaurant: null,
                error: 'PLACE_NOT_FOUND'
            };
        }

        const restaurant = normalizeGeoapifyPlaceDetails(features[0], rawPlaceId);
        return {
            ok: true,
            status: 200,
            restaurant
        };
    } catch (err) {
        if (err.name === 'AbortError' || (signal && signal.aborted)) {
            throw err;
        }
        return {
            ok: false,
            status: 0,
            restaurant: null,
            error: err.message || 'NETWORK_ERROR'
        };
    }
}

// Expose API test fixtures and processing methods safely for testing verification
if (typeof window !== 'undefined') {
    window.BiteMapApi = {
        normalizeGeoapifyPlace,
        renderGeoapifyPlaces,
        fetchPopularNearYou,
        initNearbyDiscovery,
        SAMPLE_GEOAPIFY_PLACES,
        // Step C1 & C2: Location Autocomplete Foundation & Selected Location Resolution
        normalizeGeoapifyAutocomplete,
        fetchLocationAutocomplete,
        initLocationAutocomplete,
        isValidSelectedLocation,
        getSelectedLocation,
        setSelectedLocation,
        // Step C3 & C4: External Places Search & Canonical Audit
        fetchGeoapifyPlacesSearch,
        getRestaurants,
        getRestaurantById,
        getOrderedHomeRestaurants,
        getAtlasStopOrder,
        getAtlasStopCode,
        getRestaurantTodayStatus,
        hydrateRestaurantCatalog,
        getCatalogStatus,
        getCatalogSource,
        getCatalogError,
        getCatalogReady,
        getCatalogVersion,
        resolveCatalogApiUrl,
        filterRestaurants,
        syncExploreMapMarkers,
        refreshExploreAfterCatalogHydration,
        getActiveExploreDiscoveryMap: () => (typeof activeExploreDiscoveryMap !== 'undefined' ? activeExploreDiscoveryMap : null),
        renderHomepageRails,
        refreshHomeAfterCatalogHydration,
        getActiveHomeDiscoveryMap: () => (typeof activeHomeDiscoveryMap !== 'undefined' ? activeHomeDiscoveryMap : null),
        isValidFavoriteId,
        isFavorite,
        toggleFavorite,
        getFavoriteRestaurants,
        getUnresolvedFavoriteIds,
        loadFavoritesFromStorage,
        saveFavoritesToStorage,
        BITEMAP_RESTAURANTS,
        BITEMAP_FAVORITES,
        parseFavoritesString,
        refreshAllFavoriteButtons,
        initFavoritesCrossTabSync,
        renderDashboardFavoritesGrid,
        // M3.3C3: Restaurant Detail Integration & Security Helpers
        initRestaurantDetail,
        refreshDetailAfterCatalogHydration,
        renderRestaurantContent,
        renderRestaurantGallery,
        renderRestaurantMenu,
        renderRestaurantLocation,
        renderRestaurantHours,
        renderRestaurantReservationCTA,
        showRestaurantNotFound,
        sanitizeSafeHttpUrl,
        sanitizeTelHref,
        sanitizeDetailAssetUrl,
        getJakartaDateParts,
        getJakartaTodayDateString,
        getDetailAndExploreExtension,
        // M3.3C4 & M3.3C5 Step 03: Reservation API, Guest Token Wallet & Dashboard Integration
        initReservation,
        initReservationTicket,
        reconcileReservationAfterHydration,
        reconcileTicketAfterHydration,
        initDashboard,
        reconcileDashboardReservationPreview,
        isReservationSchedulePast,
        classifyDashboardReservation,
        hasReservationCapability,
        resolveReservationsApiUrl,
        isValidPublicBookingCode,
        isValidReservationAccessToken,
        isValidReservationIdempotencyKey,
        loadReservationWallet,
        saveReservationWallet,
        getReservationWalletEntry,
        findWalletEntryByIdempotencyKey,
        upsertReservationWalletEntry,
        removeReservationWalletEntry,
        resolveLogicalIdempotencyKey,
        clearLogicalIdempotencyKey,
        getActiveLogicalIdempotencyKey,
        fetchReservationByCodeFromApi,
        cancelReservationViaApi,
        lookupReservationsBatchFromApi,
        // M4.1: Laravel Session Authentication & Authorization
        resolveAuthApiUrl,
        fetchAuthCsrfToken,
        fetchCurrentAuthUser,
        loginViaApi,
        registerViaApi,
        logoutViaApi,
        initAuth,
        reconcileDashboardAuthState,
        getActiveAuthenticatedUser: () => activeAuthenticatedUser,
        // M4.2: Staff/Admin Reservation Operations Portal
        resolveAdminReservationsApiUrl,
        fetchAdminReservationsFromApi,
        updateAdminReservationStatusViaApi,
        initAdmin,
        getAdminDashboardState: () => ({
            initialized: adminPortalState.initialized,
            user: adminPortalState.user,
            scope: adminPortalState.scope,
            summary: adminPortalState.summary,
            meta: adminPortalState.meta,
            filters: { ...adminPortalState.filters },
            reservations: adminPortalState.reservations,
            selectedBookingCode: adminPortalState.selectedBookingCode,
        }),
        // Step C5: Place Details & External Detail Resolution
        parseOsmOpeningHours,
        normalizeGeoapifyPlaceDetails,
        fetchGeoapifyPlaceDetails,
        // Step C6 & C7: Geoapify Maps / Location Visualization & Lazy Loading
        isValidRestaurantCoordinate,
        initRestaurantMap,
        initLazyRestaurantMap,
        destroyRestaurantMap,
        getActiveRestaurantMap: () => activeRestaurantMap,
        getActiveLazyObserver: () => activeLazyObserver,
        getLazyMapStatus: () => lazyMapStatus
    };
}

/**
 * Renders up to 5 cards per homepage discovery section/rail from the active Catalog Store.
 * Preserves canonical STOP 01 -> STOP 02 -> STOP 03 ordering first, prevents duplicate cards,
 * and supports post-hydration refreshing (`force: true`).
 * @param {{ force?: boolean }} [options]
 */
function renderHomepageRails(options = {}) {
    const force = Boolean(options && options.force);
    const all = deduplicateRestaurantsById(getOrderedHomeRestaurants(getRestaurants()));
    const MAX = 5;
    const linkBase = 'pages/restaurant' + getPageExtension();

    function fillRail(sectionId, filterFn, sortFn, preserveIfEmpty = false) {
        const section = document.querySelector('[aria-labelledby="' + sectionId + '"]');
        if (!section) return;
        const rail = resolveHomeSectionContainer(section);
        if (!rail) return;

        const existingCards = rail.querySelectorAll('.restaurant-card');
        // On initial synchronous render, preserve SSR cards cleanly without layout flash and bind favorites
        if (!force && existingCards.length > 0) {
            initFavorites(rail);
            return;
        }

        let subset = filterFn ? all.filter(filterFn) : [...all];
        if (sortFn) subset = subset.sort(sortFn);
        subset = subset.slice(0, MAX);

        if (force && subset.length === 0 && preserveIfEmpty && existingCards.length > 0) {
            initFavorites(rail);
            return;
        }

        rail.innerHTML = '';
        if (subset.length === 0) {
            const emptyEl = document.createElement('div');
            emptyEl.className = 'rail-empty-state w-full py-6 px-4 text-center bg-white/80 rounded-2xl border border-dark/10 flex flex-col items-center justify-center gap-1.5 shadow-sm';
            emptyEl.setAttribute('role', 'status');
            emptyEl.innerHTML = `
                <div class="w-8 h-8 rounded-full bg-terracotta/10 text-terracotta flex items-center justify-center text-sm font-semibold mb-0.5" aria-hidden="true">&#10022;</div>
                <p class="text-sm font-semibold text-dark">Curating New Spots</p>
                <p class="text-xs text-dark/65 max-w-[320px]">We are hand-verifying dining spots and authentic menus in this category.</p>
            `;
            rail.appendChild(emptyEl);
            return;
        }

        const fragment = document.createDocumentFragment();
        subset.forEach(r => fragment.appendChild(createRestaurantCard(r, linkBase)));
        rail.appendChild(fragment);
        initFavorites(rail);
    }

    // Featured Malang Restaurants — renders active catalog in canonical STOP 01 -> 02 -> 03 order
    fillRail('popular-heading', null, null, true);

    // Optional legacy homepage category rails (preserved when present in DOM)
    fillRail('cafe-heading', r => r.category === 'Asian Food' || r.category === 'Restaurant', null, false);
    fillRail('curated-heading', r => r.category === 'Fast Food', null, false);
}

// ==========================================
// Location & Nearby Discovery
// ==========================================

/**
 * Calculates the great-circle distance between two points on the Earth's surface
 * using the Haversine formula.
 * @param {number} lat1 - Latitude of point 1 in degrees
 * @param {number} lon1 - Longitude of point 1 in degrees
 * @param {number} lat2 - Latitude of point 2 in degrees
 * @param {number} lon2 - Longitude of point 2 in degrees
 * @returns {number|null} Distance in kilometers, or null if coordinates are invalid
 */
function calculateDistanceKm(lat1, lon1, lat2, lon2) {
    if (typeof lat1 !== 'number' || typeof lon1 !== 'number' ||
        typeof lat2 !== 'number' || typeof lon2 !== 'number' ||
        isNaN(lat1) || isNaN(lon1) || isNaN(lat2) || isNaN(lon2)) {
        return null;
    }

    const toRad = deg => (deg * Math.PI) / 180;
    const R = 6371; // Earth's mean radius in km

    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
}

/**
 * Formats distance in kilometers into a user-friendly string.
 * @param {number} distanceKm - Distance in kilometers
 * @returns {string|null} Formatted distance string (e.g., '800 m away', '1.4 km away')
 */
function formatDistance(distanceKm) {
    if (distanceKm == null || typeof distanceKm !== 'number' || isNaN(distanceKm)) {
        return null;
    }
    if (distanceKm < 1) {
        const meters = Math.round(distanceKm * 1000);
        return meters < 50 ? 'Nearby' : `${meters} m away`;
    }
    return `${distanceKm.toFixed(1)} km away`;
}

/**
 * Renders designed empty state when nearby discovery yields zero places.
 * @param {HTMLElement} rail
 */
function renderNearbyEmptyState(rail) {
    if (!rail) return;
    rail.innerHTML = `
        <div class="nearby-empty-state w-full text-center py-8 px-4 bg-white rounded-[20px] border border-dashed border-dark/15 flex flex-col items-center justify-center gap-2" role="status">
            <span class="text-2xl" aria-hidden="true">&#128269;</span>
            <p class="text-lead text-dark font-semibold">No nearby places found.</p>
            <p class="text-small text-muted text-dark/65 max-w-[360px]">We couldn't find restaurants or cafes within 5 km of your current location.</p>
            <a href="pages/explore.html" class="btn btn-outline inline-flex items-center justify-center gap-2 py-2 px-5 border-2 border-dark rounded-full text-xs font-semibold text-dark hover:bg-dark hover:text-white transition-colors duration-200 mt-2">Explore All Restaurants</a>
        </div>
    `;
}

/**
 * Initializes the frontend location-aware discovery experience for the "Popular Near You" section.
 * Manages geolocation permission via navigator.geolocation.getCurrentPosition, queries the
 * existing Geoapify Places API using real transient user coordinates, and updates the rail UI.
 * Never requests location automatically on page load. Never persists coordinates.
 */
function initNearbyDiscovery() {
    const section = document.querySelector('[aria-labelledby="popular-heading"]');
    if (!section) return;

    const rail = resolveHomeSectionContainer(section);
    if (!rail) return;

    const sectionActions = section.querySelector('.section-actions');
    let btnLocation = document.getElementById('btn-nearby-location');
    if (!btnLocation && sectionActions) {
        btnLocation = document.createElement('button');
        btnLocation.type = 'button';
        btnLocation.id = 'btn-nearby-location';
        btnLocation.className = 'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-dark/15 bg-white hover:border-terracotta hover:text-terracotta text-xs font-medium text-dark/80 transition-colors cursor-pointer shadow-2xs';
        btnLocation.innerHTML = '<span aria-hidden="true">&#9678;</span> Find near me';
        sectionActions.insertBefore(btnLocation, sectionActions.firstChild);
    }

    let statusEl = document.getElementById('nearby-status');
    if (!statusEl && section) {
        statusEl = document.createElement('p');
        statusEl.id = 'nearby-status';
        statusEl.className = 'text-xs text-dark/65 mb-3 hidden';
        statusEl.setAttribute('role', 'status');
        statusEl.setAttribute('aria-live', 'polite');
        rail.parentNode.insertBefore(statusEl, rail);
    }

    const subtitle = document.getElementById('popular-subtitle');

    if (!btnLocation || !rail) return;

    function setStatus(message) {
        if (!statusEl) return;
        if (message) {
            statusEl.textContent = message;
            statusEl.classList.remove('hidden');
            statusEl.style.display = 'block';
        } else {
            statusEl.textContent = '';
            statusEl.classList.add('hidden');
            statusEl.style.display = 'none';
        }
    }

    if (btnLocation.dataset.nearbyBound) return;
    btnLocation.dataset.nearbyBound = 'true';

    let isLocating = false;

    btnLocation.addEventListener('click', () => {
        // Prevent duplicate concurrent requests
        if (isLocating) return;
        isLocating = true;

        // 1. Immediate user feedback: disable button & show loading state
        btnLocation.disabled = true;
        btnLocation.setAttribute('aria-busy', 'true');
        btnLocation.innerHTML = '<span class="inline-block animate-spin" aria-hidden="true">&#9687;</span> Finding nearby places...';
        setStatus('Finding places near you...');
        renderRailLoading(rail);

        // 2. Check if Geolocation API is available in browser
        if (!navigator.geolocation) {
            isLocating = false;
            btnLocation.disabled = false;
            btnLocation.removeAttribute('aria-busy');
            btnLocation.innerHTML = '<span aria-hidden="true">&#9678;</span> Find near me';
            setStatus("Location isn't supported on this browser.");
            renderCanonicalPopularRail(rail);
            return;
        }

        // 3. Request browser location explicitly
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const userLat = position.coords.latitude;
                const userLng = position.coords.longitude;

                // Coordinates are strictly transient — never persisted in storage or cookies
                try {
                    const count = await fetchPopularNearYou(rail, { lon: userLng, lat: userLat });
                    if (count > 0) {
                        if (subtitle) subtitle.textContent = 'Restaurants near your location.';
                        setStatus('Showing restaurants near your location.');
                        btnLocation.innerHTML = '<span aria-hidden="true">&#9678;</span> Location active';
                    } else {
                        if (subtitle) subtitle.textContent = 'No nearby places found.';
                        setStatus('No nearby places found within 5 km.');
                        btnLocation.innerHTML = '<span aria-hidden="true">&#9678;</span> Try again';
                    }
                } catch (apiError) {
                    // Handled gracefully: canonical fallback already rendered by fetchPopularNearYou
                    if (subtitle) subtitle.textContent = 'Restaurants people are loving right now.';
                    setStatus('Unable to load nearby places. Showing popular places instead.');
                    btnLocation.innerHTML = '<span aria-hidden="true">&#9678;</span> Find near me';
                } finally {
                    isLocating = false;
                    btnLocation.disabled = false;
                    btnLocation.removeAttribute('aria-busy');
                }
            },
            (err) => {
                isLocating = false;
                btnLocation.disabled = false;
                btnLocation.removeAttribute('aria-busy');
                btnLocation.innerHTML = '<span aria-hidden="true">&#9678;</span> Find near me';

                if (err && err.code === 1) {
                    // PERMISSION_DENIED
                    setStatus('Location access was denied. Explore restaurants by area instead.');
                } else if (err && err.code === 2) {
                    // POSITION_UNAVAILABLE
                    setStatus("We couldn't determine your location. Showing popular places instead.");
                } else if (err && err.code === 3) {
                    // TIMEOUT
                    setStatus('Finding your location took too long. Showing popular places instead.');
                } else {
                    setStatus('Unable to find your location. Showing popular places instead.');
                }

                // Preserve or restore popular rail content
                if (!rail.children.length || rail.querySelector('.animate-pulse')) {
                    renderCanonicalPopularRail(rail);
                }
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 30000
            }
        );
    });
}

/// ==========================================
// Homepage Hero Search
// ==========================================

function initHeroSearch() {
    const heroSearch = $('#hero-search');
    if (!heroSearch) return;
    const form = heroSearch.closest('form');
    if (!form) return;
    if (form.dataset.heroBound) return;
    form.dataset.heroBound = 'true';

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const query = heroSearch.value.trim();
        const heroLoc = $('#hero-location');
        const loc = heroLoc ? heroLoc.value.trim() : 'Malang';
        const params = new URLSearchParams();
        if (query) params.set('q', query);
        if (loc) params.set('loc', loc);
        const qs = params.toString();
        const exploreUrl = 'pages/explore' + getPageExtension();
        window.location.href = qs ? exploreUrl + '?' + qs : exploreUrl;
    });
}

// ==========================================
// Unified Discovery Engine
// ==========================================

/**
 * Filters and sorts an array of restaurant objects using canonical data attributes.
 * Reusable across explore page and any search/discovery context.
 *
 * @param {Array<Object>} restaurants - Array of restaurant objects from BITEMAP_RESTAURANTS
 * @param {Object} options - Filtering and sorting criteria
 * @param {string} [options.query] - Free-text search term matching name, category, cuisine, description
 * @param {string} [options.chipCategory] - Category from active pill chip (e.g. "Asian Food", "Cafe & Coffee")
 * @param {string} [options.selectCategory] - Category from dropdown select (e.g. "Restaurant", "Cafe & Coffee")
 * @param {string} [options.selectCuisine] - Cuisine from dropdown select (e.g. "Japanese", "Indonesian")
 * @param {number} [options.minRating] - Minimum rating filter (e.g. 4.5, 4.0, 3.5)
 * @param {number} [options.maxDistance] - Maximum distance filter in km (e.g. 1, 2, 5, 10)
 * @param {string} [options.sort] - Sort criteria: 'Recommended' | 'Rating' | 'Distance' | 'Name'
 * @returns {Array<Object>} - Filtered and sorted restaurant objects
 */
/**
 * Normalizes a free-text Explore location/district filter into a searchable substring.
 * Treats empty values and the generic "Malang" city default as unrestricted so newly
 * added Malang restaurants remain visible unless a street or district is specified.
 * @param {string|null|undefined} rawLoc
 * @returns {string}
 */
function normalizeLocationFilterToken(rawLoc) {
    if (!rawLoc || typeof rawLoc !== 'string') return '';
    const trimmed = rawLoc.trim().toLowerCase();
    if (!trimmed || trimmed === 'malang' || trimmed === 'kota malang' || trimmed === 'malang, east java') {
        return '';
    }
    const stripped = trimmed
        .replace(/,\s*(kota\s+)?malang(\s*,\s*(east\s+java|jawa\s+timur))?$/i, '')
        .trim();
    if (!stripped || stripped === 'malang') return '';
    return stripped;
}

/**
 * Evaluates whether a restaurant matches a lowercase Explore search query
 * across name, category, cuisine, description, location, and menu items safely.
 * @param {object} restaurant
 * @param {string} queryLower
 * @returns {boolean}
 */
function restaurantMatchesQuery(restaurant, queryLower) {
    if (!restaurant || typeof restaurant !== 'object') return false;
    const textFields = [
        restaurant.name,
        restaurant.category,
        restaurant.cuisine,
        restaurant.description,
        restaurant.location,
    ];
    for (let i = 0; i < textFields.length; i++) {
        const val = textFields[i];
        if (typeof val === 'string' && val.toLowerCase().includes(queryLower)) {
            return true;
        }
    }
    if (Array.isArray(restaurant.menu)) {
        for (let i = 0; i < restaurant.menu.length; i++) {
            const cat = restaurant.menu[i];
            if (!cat || typeof cat !== 'object') continue;
            if (typeof cat.category === 'string' && cat.category.toLowerCase().includes(queryLower)) {
                return true;
            }
            if (Array.isArray(cat.items)) {
                for (let j = 0; j < cat.items.length; j++) {
                    const item = cat.items[j];
                    const itemName = item && typeof item === 'object' ? item.name : item;
                    if (typeof itemName === 'string' && itemName.toLowerCase().includes(queryLower)) {
                        return true;
                    }
                }
            }
        }
    }
    return false;
}

function filterRestaurants(restaurants, options = {}) {
    if (!Array.isArray(restaurants)) return [];

    const source = typeof deduplicateRestaurantsById === 'function'
        ? deduplicateRestaurantsById(restaurants)
        : restaurants;

    const query = (options.query || '').trim().toLowerCase();
    const locToken = normalizeLocationFilterToken(options.location || '');
    const chipCat = (options.chipCategory || '').trim().toLowerCase();
    const selectCat = (options.selectCategory || '').trim().toLowerCase();
    const selectCui = (options.selectCuisine || '').trim().toLowerCase();
    const minRating = typeof options.minRating === 'number' && Number.isFinite(options.minRating) ? options.minRating : 0;
    const maxDistance = typeof options.maxDistance === 'number' && Number.isFinite(options.maxDistance) ? options.maxDistance : 999;
    const openNow = Boolean(options.openNow);
    const sort = options.sort || 'Recommended';

    const results = source.filter(r => {
        // 1. Search query: matches name, category, cuisine, description, location, or menu items
        if (query && !restaurantMatchesQuery(r, query)) {
            return false;
        }

        // 2. Location / district filter when a specific district or street is entered
        if (locToken) {
            if (!r.location || typeof r.location !== 'string' || !r.location.toLowerCase().includes(locToken)) {
                return false;
            }
        }

        // 3. Category Chip: matches r.category safely
        if (chipCat) {
            if (!r.category || typeof r.category !== 'string' || !r.category.toLowerCase().includes(chipCat)) {
                return false;
            }
        }

        // 4. Category Select: matches r.category safely
        if (selectCat) {
            if (!r.category || typeof r.category !== 'string' || !r.category.toLowerCase().includes(selectCat)) {
                return false;
            }
        }

        // 5. Cuisine Select: matches r.cuisine safely
        if (selectCui) {
            if (!r.cuisine || typeof r.cuisine !== 'string' || !r.cuisine.toLowerCase().includes(selectCui)) {
                return false;
            }
        }

        // 6. Rating Filter: excludes null/missing ratings when minimum rating > 0
        if (minRating > 0) {
            if (typeof r.rating !== 'number' || !Number.isFinite(r.rating) || r.rating < minRating) {
                return false;
            }
        }

        // 7. Distance Filter: excludes null/missing distances when maximum distance < 999
        if (maxDistance < 999) {
            if (typeof r.distance !== 'number' || !Number.isFinite(r.distance) || r.distance > maxDistance) {
                return false;
            }
        }

        // 8. Open Now Filter: matches verified operating hours safely
        if (openNow) {
            if (!isRestaurantOpenNow(r)) {
                return false;
            }
        }

        return true;
    });

    // 9. Sorting (handles nullable ratings/distances and missing names safely)
    if (sort === 'Rating') {
        results.sort((a, b) => {
            const ra = (typeof a.rating === 'number' && Number.isFinite(a.rating)) ? a.rating : -1;
            const rb = (typeof b.rating === 'number' && Number.isFinite(b.rating)) ? b.rating : -1;
            if (rb !== ra) return rb - ra;
            return source.indexOf(a) - source.indexOf(b);
        });
    } else if (sort === 'Distance') {
        results.sort((a, b) => {
            const da = (typeof a.distance === 'number' && Number.isFinite(a.distance)) ? a.distance : 999999;
            const db = (typeof b.distance === 'number' && Number.isFinite(b.distance)) ? b.distance : 999999;
            if (da !== db) return da - db;
            return source.indexOf(a) - source.indexOf(b);
        });
    } else if (sort === 'Name') {
        results.sort((a, b) => {
            const na = String(a.name || '');
            const nb = String(b.name || '');
            return na.localeCompare(nb);
        });
    } else {
        // 'Recommended' / Default order preserves active catalog position
        results.sort((a, b) => source.indexOf(a) - source.indexOf(b));
    }

    return results;
}

// ==========================================
// Explore Filters & Sorting
// ==========================================

let activeExploreRefreshHandler = null;

/**
 * Refreshes Explore cards, active filters, map markers, and API status banner
 * once async Catalog Store hydration settles. No-op when not on Explore page.
 * @param {{ force?: boolean, preservePageLimit?: boolean }} [options]
 */
function refreshExploreAfterCatalogHydration(options = {}) {
    if (typeof activeExploreRefreshHandler === 'function') {
        return activeExploreRefreshHandler(options);
    }
    return undefined;
}

function initExploreFilters() {
    const searchInput = $('#explore-search');
    const categoryBadges = $$('.badge-category');

    // Select existing filter controls
    const filterCatSelect = $('select[aria-label="Category filter"]');
    const filterCuiSelect = $('select[aria-label="Cuisine filter"]');
    const filterDistSelect = $('select[aria-label="Distance filter"]');
    const filterRatSelect = $('select[aria-label="Rating filter"]');
    const sortSelect = $('#sort-results');

    if (!searchInput && categoryBadges.length === 0) return;
    const mainContent = (searchInput && typeof searchInput.closest === 'function' && searchInput.closest('main'))
        || (categoryBadges[0] && typeof categoryBadges[0].closest === 'function' && categoryBadges[0].closest('main'))
        || document;
    if (searchInput && searchInput.dataset && searchInput.dataset.filtersBound) return;
    if (mainContent && mainContent.dataset && mainContent.dataset.exploreFiltersBound) return;
    if (searchInput && searchInput.dataset) searchInput.dataset.filtersBound = 'true';
    if (mainContent && mainContent.dataset) mainContent.dataset.exploreFiltersBound = 'true';

    const restaurantGrid = $('.restaurant-grid', mainContent);
    const emptyState = $('.empty-state', mainContent);
    const resultsCountEl = $('#results-count', mainContent) || $('.restaurant-results .text-meta', mainContent);
    const loadMoreContainer = $('.load-more-container', mainContent);
    const btnResetFilters = $('#btn-reset-filters', mainContent);
    const btnClearFilters = $('#btn-clear-filters', mainContent);
    const locationInput = $('#explore-location', mainContent) || $('#explore-location');
    const btnFilterOpenNow = $('.filter-btn-open-now', mainContent);

    const PAGE_SIZE = 12;
    let currentLimit = PAGE_SIZE;

    const btnLoadMore = loadMoreContainer ? loadMoreContainer.querySelector('button') : null;
    if (btnLoadMore && !btnLoadMore.dataset.loadMoreBound) {
        btnLoadMore.dataset.loadMoreBound = 'true';
        btnLoadMore.addEventListener('click', (e) => {
            e.preventDefault();
            currentLimit += PAGE_SIZE;
            performCanonicalFilters(true);
        });
    }

    // Map DOM cards by restaurant ID for non-destructive DOM toggling & reordering
    const cardMap = new Map();
    function indexCanonicalCards() {
        cardMap.clear();
        const cards = $$('.restaurant-card', restaurantGrid);
        cards.forEach(card => {
            const hrefMatch = card.querySelector('a')?.getAttribute('href')?.match(/id=([^&]+)/)
                || card.querySelector('a')?.href?.match(/id=([^&]+)/);
            const id = (card.dataset && (card.dataset.id || card.dataset.restaurantId))
                || (hrefMatch && decodeURIComponent(hrefMatch[1]))
                || null;
            if (id) {
                cardMap.set(id, card);
            }
        });
    }
    indexCanonicalCards();

    function syncExploreCardsWithCatalog() {
        if (!restaurantGrid) return;
        const catalogList = typeof deduplicateRestaurantsById === 'function'
            ? deduplicateRestaurantsById(getRestaurants())
            : getRestaurants();
        renderRestaurantCards(catalogList, restaurantGrid);
        indexCanonicalCards();
        initFavorites(restaurantGrid);
        if (typeof renderQuestUI === 'function') {
            renderQuestUI();
        }
    }

    function restoreCanonicalGrid() {
        syncExploreCardsWithCatalog();
    }

    let debounceTimer = null;
    let locDebounceTimer = null;
    const urlSearchStr = (typeof window !== 'undefined' && window.location && typeof window.location.search === 'string')
        ? window.location.search
        : '';
    const urlParams = new URLSearchParams(urlSearchStr);
    const initialQuery = urlParams.get('q');
    const initialCategory = urlParams.get('category');
    const initialLoc = urlParams.get('loc');

    let currentCategory = '';

    if (searchInput && initialQuery && !searchInput.value) {
        searchInput.value = initialQuery;
    }

    if (locationInput) {
        locationInput.value = initialLoc || locationInput.value || 'Malang';
    }

    if (initialCategory) {
        currentCategory = initialCategory.trim().toLowerCase();
    }

    function getCategoryName(badge) {
        let text = '';
        if (badge.childNodes && badge.childNodes.length > 0) {
            badge.childNodes.forEach(node => {
                if (node.nodeType === 3) text += node.textContent;
            });
        }
        if (!text && typeof badge.textContent === 'string') {
            text = badge.textContent;
        }
        return text.trim().toLowerCase();
    }

    function updateCategoryUI() {
        categoryBadges.forEach(badge => {
            const badgeText = getCategoryName(badge);
            const isMatch = Boolean(currentCategory && badgeText === currentCategory);
            if (badge.tagName && badge.tagName.toLowerCase() === 'a' && badge.getAttribute('href') !== '#') {
                badge.classList.toggle('is-active', isMatch);
                badge.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
                return;
            }
            if (isMatch) {
                badge.classList.remove('badge-neutral');
                badge.classList.add('badge-primary');
                badge.setAttribute('aria-pressed', 'true');
            } else {
                badge.classList.remove('badge-primary');
                badge.classList.add('badge-neutral');
                badge.setAttribute('aria-pressed', 'false');
            }
        });
    }

    function performCanonicalFilters(isLoadMore = false) {
        if (!isLoadMore) {
            currentLimit = PAGE_SIZE;
        }

        const queryText = searchInput ? searchInput.value.trim() : '';
        const locText = locationInput ? locationInput.value.trim() : '';

        // Read native select states
        let selectCategory = '';
        if (filterCatSelect && filterCatSelect.value && filterCatSelect.value !== 'Category') {
            selectCategory = filterCatSelect.value.trim().toLowerCase();
        }

        let selectCuisine = '';
        if (filterCuiSelect && filterCuiSelect.value && filterCuiSelect.value !== 'Cuisine') {
            selectCuisine = filterCuiSelect.value.trim().toLowerCase();
        }

        // Extract numeric constraints (e.g. "< 5 km" -> 5)
        let maxDistance = 999;
        if (filterDistSelect && filterDistSelect.value && filterDistSelect.value !== 'Distance') {
            const match = filterDistSelect.value.match(/[\d.]+/);
            if (match) maxDistance = parseFloat(match[0]);
        }

        let minRating = 0;
        if (filterRatSelect && filterRatSelect.value && filterRatSelect.value !== 'Rating') {
            const match = filterRatSelect.value.match(/[\d.]+/);
            if (match) minRating = parseFloat(match[0]);
        }

        const sortVal = sortSelect ? sortSelect.value : 'Recommended';
        const isOpenNow = Boolean(btnFilterOpenNow && btnFilterOpenNow.classList.contains('is-active'));

        // Filter and sort active Catalog Store dataset
        const allRestaurants = typeof deduplicateRestaurantsById === 'function'
            ? deduplicateRestaurantsById(getRestaurants())
            : getRestaurants();
        const filtered = filterRestaurants(allRestaurants, {
            query: queryText,
            location: locText,
            chipCategory: currentCategory,
            selectCategory,
            selectCuisine,
            minRating,
            maxDistance,
            openNow: isOpenNow,
            sort: sortVal
        });

        const pagedResults = filtered.slice(0, currentLimit);
        const pagedIds = new Set(pagedResults.map(r => r.id));

        // Heal partial SSR grids or render initially empty grids when catalog contains matching entries
        if (restaurantGrid && (filtered.some(r => !cardMap.has(r.id)) || (allRestaurants.length > 0 && cardMap.size === 0))) {
            syncExploreCardsWithCatalog();
        }

        let visibleCount = 0;
        const currentCards = $$('.restaurant-card', restaurantGrid);
        if (cardMap.size !== currentCards.length) {
            indexCanonicalCards();
        }

        // Toggle card visibility in DOM
        currentCards.forEach(card => {
            const hrefMatch = card.querySelector('a')?.getAttribute('href')?.match(/id=([^&]+)/)
                || card.querySelector('a')?.href?.match(/id=([^&]+)/);
            const id = (card.dataset && (card.dataset.id || card.dataset.restaurantId))
                || (hrefMatch && decodeURIComponent(hrefMatch[1]))
                || null;
            if (id && pagedIds.has(id)) {
                card.hidden = false;
                card.style.display = '';
                visibleCount++;
            } else {
                card.hidden = true;
                card.style.display = 'none';
            }
        });

        // Reorder visible DOM cards to reflect sorted order
        if (restaurantGrid) {
            pagedResults.forEach(r => {
                const card = cardMap.get(r.id);
                if (card) {
                    restaurantGrid.appendChild(card);
                }
            });
            // Keep hidden cards in grid for subsequent filter passes
            currentCards.forEach(card => {
                if (card.hidden) {
                    restaurantGrid.appendChild(card);
                }
            });
        }

        // Determine if any non-default filter is currently active
        const hasCustomLoc = normalizeLocationFilterToken(locText) !== '';
        const hasActiveFilters = Boolean(
            queryText ||
            hasCustomLoc ||
            currentCategory ||
            selectCategory ||
            selectCuisine ||
            minRating > 0 ||
            maxDistance < 999 ||
            isOpenNow ||
            sortVal !== 'Recommended'
        );

        // Update Result Count text: dynamic ("1 restaurant", "0 restaurants", or "N restaurants")
        const totalMatches = filtered.length;
        if (resultsCountEl) {
            if (totalMatches === 1) {
                resultsCountEl.textContent = '1 restaurant';
            } else if (totalMatches === 0) {
                resultsCountEl.textContent = '0 restaurants';
            } else {
                resultsCountEl.textContent = `${totalMatches} restaurants`;
            }
        }

        // Empty State handling
        if (emptyState) {
            if (totalMatches === 0) {
                emptyState.style.display = 'flex';
                emptyState.classList.remove('hidden');
                emptyState.removeAttribute('aria-hidden');
                if (restaurantGrid) restaurantGrid.style.display = 'none';
            } else {
                emptyState.style.display = 'none';
                emptyState.classList.add('hidden');
                emptyState.setAttribute('aria-hidden', 'true');
                if (restaurantGrid) restaurantGrid.style.display = '';
            }
        }

        if (typeof syncExploreMapMarkers === 'function') {
            syncExploreMapMarkers(pagedResults);
        }

        // Load More handling: only visible when more results exist than currently displayed
        const hasMore = totalMatches > visibleCount;
        if (loadMoreContainer) {
            if (hasMore && visibleCount > 0) {
                loadMoreContainer.style.display = 'flex';
                loadMoreContainer.classList.remove('hidden');
                loadMoreContainer.removeAttribute('aria-hidden');
            } else {
                loadMoreContainer.style.display = 'none';
                loadMoreContainer.classList.add('hidden');
                loadMoreContainer.setAttribute('aria-hidden', 'true');
            }
        }

        // Clear Filters button in filter bar
        if (btnClearFilters) {
            if (hasActiveFilters) {
                btnClearFilters.style.display = 'inline-flex';
                btnClearFilters.classList.remove('hidden');
                btnClearFilters.removeAttribute('aria-hidden');
            } else {
                btnClearFilters.style.display = 'none';
                btnClearFilters.classList.add('hidden');
                btnClearFilters.setAttribute('aria-hidden', 'true');
            }
        }

        // URL synchronization (without reload)
        try {
            if (typeof window !== 'undefined' && window.history && typeof window.history.replaceState === 'function' && window.location && window.location.href) {
                const newUrl = new URL(window.location.href);
                if (queryText) {
                    newUrl.searchParams.set('q', queryText);
                } else {
                    newUrl.searchParams.delete('q');
                }
                if (hasCustomLoc) {
                    newUrl.searchParams.set('loc', locText);
                } else {
                    newUrl.searchParams.delete('loc');
                }
                if (currentCategory) {
                    newUrl.searchParams.set('category', currentCategory);
                } else {
                    newUrl.searchParams.delete('category');
                }
                window.history.replaceState({}, '', newUrl);
            }
        } catch (_) {}
    }

    function clearAllFilters() {
        currentLimit = PAGE_SIZE;
        if (debounceTimer) clearTimeout(debounceTimer);
        if (locDebounceTimer) clearTimeout(locDebounceTimer);
        if (searchInput) searchInput.value = '';
        if (locationInput) locationInput.value = 'Malang';
        if (typeof setSelectedLocation === 'function') {
            setSelectedLocation(null);
        }
        currentCategory = '';
        updateCategoryUI();
        if (btnFilterOpenNow) {
            btnFilterOpenNow.classList.remove('is-active');
            btnFilterOpenNow.setAttribute('aria-pressed', 'false');
        }
        if (filterCatSelect) filterCatSelect.selectedIndex = 0;
        if (filterCuiSelect) filterCuiSelect.selectedIndex = 0;
        if (filterDistSelect) filterDistSelect.selectedIndex = 0;
        if (filterRatSelect) filterRatSelect.selectedIndex = 0;
        if (sortSelect) sortSelect.selectedIndex = 0;

        restoreCanonicalGrid();
        performCanonicalFilters();
    }

    // Attach interaction listeners (guarded against duplicate binding)
    if (btnFilterOpenNow && !btnFilterOpenNow.dataset.openNowBound) {
        btnFilterOpenNow.dataset.openNowBound = 'true';
        btnFilterOpenNow.addEventListener('click', (e) => {
            e.preventDefault();
            const wasActive = btnFilterOpenNow.classList.contains('is-active');
            if (wasActive) {
                btnFilterOpenNow.classList.remove('is-active');
                btnFilterOpenNow.setAttribute('aria-pressed', 'false');
            } else {
                btnFilterOpenNow.classList.add('is-active');
                btnFilterOpenNow.setAttribute('aria-pressed', 'true');
            }
            performCanonicalFilters();
        });
    }

    if (searchInput && !searchInput.dataset.searchInputBound) {
        searchInput.dataset.searchInputBound = 'true';
        searchInput.addEventListener('input', () => {
            if (debounceTimer) clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => {
                performCanonicalFilters();
            }, 250);
        });

        const form = typeof searchInput.closest === 'function' ? searchInput.closest('form') : null;
        if (form && !form.dataset.searchFormBound) {
            form.dataset.searchFormBound = 'true';
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                if (debounceTimer) clearTimeout(debounceTimer);
                if (locDebounceTimer) clearTimeout(locDebounceTimer);
                performCanonicalFilters();
            });
        }
    }

    if (locationInput && !locationInput.dataset.locationBound) {
        locationInput.dataset.locationBound = 'true';
        locationInput.addEventListener('change', () => {
            if (locDebounceTimer) clearTimeout(locDebounceTimer);
            performCanonicalFilters();
        });
        locationInput.addEventListener('input', () => {
            if (locDebounceTimer) clearTimeout(locDebounceTimer);
            locDebounceTimer = setTimeout(() => {
                performCanonicalFilters();
            }, 250);
        });
    }

    const nativeControls = [filterCatSelect, filterCuiSelect, filterDistSelect, filterRatSelect, sortSelect];
    nativeControls.forEach(control => {
        if (control && !control.dataset.filterControlBound) {
            control.dataset.filterControlBound = 'true';
            control.addEventListener('change', () => {
                performCanonicalFilters();
            });
        }
    });

    categoryBadges.forEach(badge => {
        if (badge.tagName && badge.tagName.toLowerCase() === 'a' && badge.getAttribute('href') !== '#') {
            return;
        }
        if (badge.dataset && badge.dataset.catBadgeBound) return;
        if (badge.dataset) badge.dataset.catBadgeBound = 'true';

        badge.addEventListener('click', (e) => {
            e.preventDefault();
            const badgeText = getCategoryName(badge);
            if (currentCategory === badgeText) {
                currentCategory = '';
            } else {
                currentCategory = badgeText;
            }
            updateCategoryUI();
            performCanonicalFilters();
        });
    });

    if (btnResetFilters && !btnResetFilters.dataset.resetBound) {
        btnResetFilters.dataset.resetBound = 'true';
        btnResetFilters.addEventListener('click', (e) => {
            e.preventDefault();
            clearAllFilters();
        });
    }

    if (btnClearFilters && !btnClearFilters.dataset.clearBound) {
        btnClearFilters.dataset.clearBound = 'true';
        btnClearFilters.addEventListener('click', (e) => {
            e.preventDefault();
            clearAllFilters();
        });
    }

    if (currentCategory) updateCategoryUI();
    // 1. Synchronous initial render from currently available catalog without network blocking
    performCanonicalFilters();

    // ==========================================
    // Week 4 REST API & M3.3C2 Catalog Store Lifecycle Status Integration
    // ==========================================
    const resultsSection = $('.restaurant-results', mainContent);

    if (resultsSection && restaurantGrid) {
        let apiBar = document.getElementById('api-status-bar');
        if (!apiBar && restaurantGrid.parentNode) {
            apiBar = document.createElement('div');
            apiBar.id = 'api-status-bar';
            apiBar.className = 'mt-4 pt-3 border-t border-dark/8 flex flex-wrap items-center justify-between gap-2 text-[11px] text-dark/55';
            apiBar.innerHTML = `
                <span id="api-status-badge" class="inline-flex items-center gap-1.5 font-medium text-dark/60" role="status" aria-live="polite">
                    <span class="w-1.5 h-1.5 rounded-full bg-[#6F8064]" aria-hidden="true"></span>
                    <span>API Ready</span>
                </span>
                <div class="inline-flex items-center gap-2">
                    <button type="button" id="btn-api-refresh" class="hover:text-terracotta underline bg-transparent border-0 p-0 cursor-pointer text-[11px] text-dark/60">
                        Refresh API
                    </button>
                    <span class="text-dark/25" aria-hidden="true">&middot;</span>
                    <button type="button" id="btn-api-simulate-error" class="hover:text-terracotta underline bg-transparent border-0 p-0 cursor-pointer text-[11px] text-dark/60">
                        Test Error State
                    </button>
                </div>
            `;
            restaurantGrid.parentNode.appendChild(apiBar);
        }

        let createdLoadingEl = document.getElementById('api-loading-state');
        if (!createdLoadingEl) {
            createdLoadingEl = document.createElement('div');
            createdLoadingEl.id = 'api-loading-state';
            createdLoadingEl.className = 'hidden py-6 px-4 mb-4 bg-white rounded-xl border border-dark/10 text-center flex-col items-center justify-center gap-1.5';
            createdLoadingEl.style.display = 'none';
            createdLoadingEl.setAttribute('role', 'status');
            createdLoadingEl.setAttribute('aria-live', 'polite');
            createdLoadingEl.innerHTML = `
                <p class="text-xs font-medium text-dark m-0">Loading restaurants&hellip;</p>
            `;
            restaurantGrid.parentNode.insertBefore(createdLoadingEl, restaurantGrid);
        }

        let createdErrorEl = document.getElementById('api-error-state');
        if (!createdErrorEl) {
            createdErrorEl = document.createElement('div');
            createdErrorEl.id = 'api-error-state';
            createdErrorEl.className = 'hidden auth-status-banner mb-4 flex-col sm:flex-row items-start sm:items-center justify-between gap-3';
            createdErrorEl.style.display = 'none';
            createdErrorEl.setAttribute('role', 'alert');
            createdErrorEl.innerHTML = `
                <div>
                    <div class="font-semibold text-terracotta text-xs mb-0.5">API Request Failed</div>
                    <p id="api-error-message" class="text-xs text-dark/75 m-0">Unable to fetch live restaurant data. Showing local catalog as fallback.</p>
                </div>
                <button type="button" id="btn-api-retry" class="btn btn-primary py-1.5 px-3.5 text-xs shrink-0">Retry</button>
            `;
            restaurantGrid.parentNode.insertBefore(createdErrorEl, restaurantGrid);
        }
    }

    let lastHandledCatalogVersion = -1;
    let lastHandledCatalogStatus = null;
    let lastHandledReadyToken = null;
    let simulatedErrorActive = false;

    const statusBadge = document.getElementById('api-status-badge');
    const apiLoadingEl = document.getElementById('api-loading-state');
    const apiErrorEl = document.getElementById('api-error-state');
    const errorMsgEl = document.getElementById('api-error-message');

    function syncExploreApiStatusUi(mode, loadedCount = 0, errDetail = '') {
        if (apiLoadingEl) {
            if (mode === 'loading') {
                apiLoadingEl.classList.remove('hidden');
                apiLoadingEl.style.display = 'flex';
            } else {
                apiLoadingEl.classList.add('hidden');
                apiLoadingEl.style.display = 'none';
            }
        }
        if (apiErrorEl) {
            if (mode === 'error') {
                apiErrorEl.classList.remove('hidden');
                apiErrorEl.style.display = 'flex';
            } else {
                apiErrorEl.classList.add('hidden');
                apiErrorEl.style.display = 'none';
            }
        }
        if (mode === 'error' && errorMsgEl) {
            const detail = errDetail && typeof errDetail === 'string' ? errDetail : 'Unable to fetch live restaurant data.';
            errorMsgEl.textContent = `${detail} Showing local fallback catalog.`;
        }
        if (statusBadge) {
            if (mode === 'loading') {
                statusBadge.className = 'inline-flex items-center gap-1.5 font-medium text-dark/60';
                statusBadge.innerHTML = '<span>Syncing catalog&hellip;</span>';
            } else if (mode === 'error') {
                statusBadge.className = 'inline-flex items-center gap-1.5 font-medium text-terracotta';
                statusBadge.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-terracotta" aria-hidden="true"></span> <span>API Fallback Active</span>';
            } else {
                statusBadge.className = 'inline-flex items-center gap-1.5 font-medium text-dark/60';
                statusBadge.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-[#6F8064]" aria-hidden="true"></span> <span>API Connected (${loadedCount} loaded)</span>`;
            }
        }
    }

    activeExploreRefreshHandler = ({ force = false, preservePageLimit = true } = {}) => {
        const status = getCatalogStatus();
        const ver = getCatalogVersion();
        const readyToken = getCatalogReady();

        if (!force && !simulatedErrorActive && lastHandledReadyToken === readyToken && lastHandledCatalogVersion === ver && lastHandledCatalogStatus === status) {
            return;
        }
        lastHandledReadyToken = readyToken;
        lastHandledCatalogVersion = ver;
        lastHandledCatalogStatus = status;

        const catalogList = typeof deduplicateRestaurantsById === 'function'
            ? deduplicateRestaurantsById(getRestaurants())
            : getRestaurants();

        if (status === 'ready') {
            simulatedErrorActive = false;
            syncExploreCardsWithCatalog();
            performCanonicalFilters(preservePageLimit);
            syncExploreApiStatusUi('ready', catalogList.length);
        } else if (status === 'error') {
            performCanonicalFilters(preservePageLimit);
            syncExploreApiStatusUi('error', catalogList.length, getCatalogError() || 'Unable to fetch live restaurant data.');
        } else if (status === 'loading') {
            if (statusBadge) {
                statusBadge.className = 'inline-flex items-center gap-1.5 font-medium text-dark/60';
                statusBadge.innerHTML = '<span>Syncing catalog&hellip;</span>';
            }
        }
    };

    async function refreshExploreCatalogFromStore({ simulateError = false, showLoadingUi = true } = {}) {
        if (simulateError) {
            simulatedErrorActive = true;
            if (showLoadingUi) syncExploreApiStatusUi('loading');
            try {
                const primarySimUrl = resolveCatalogApiUrl() + '?simulate_error=1';
                let response = typeof fetch === 'function' ? await fetch(primarySimUrl) : null;
                if (!response || response.status === 404) {
                    response = typeof fetch === 'function' ? await fetch(getAssetPath('api/restaurants.php') + '?simulate_error=1') : null;
                }
                let errDetail = response ? `HTTP ${response.status}` : 'Network error while contacting REST API.';
                if (response) {
                    try {
                        const errJson = await response.json();
                        if (errJson && errJson.message) errDetail = errJson.message;
                    } catch (_) {}
                }
                throw new Error(errDetail);
            } catch (err) {
                performCanonicalFilters(true);
                syncExploreApiStatusUi('error', getRestaurants().length, err && err.message ? err.message : 'Network error while contacting REST API.');
                return;
            }
        }

        simulatedErrorActive = false;
        if (showLoadingUi) syncExploreApiStatusUi('loading');
        await hydrateRestaurantCatalog({ force: true });
        activeExploreRefreshHandler({ force: true, preservePageLimit: true });
    }

    const btnRefresh = document.getElementById('btn-api-refresh');
    const btnSimError = document.getElementById('btn-api-simulate-error');
    const btnRetry = document.getElementById('btn-api-retry');

    if (btnRefresh && !btnRefresh.dataset.apiBound) {
        btnRefresh.dataset.apiBound = 'true';
        btnRefresh.addEventListener('click', () => refreshExploreCatalogFromStore({ simulateError: false, showLoadingUi: true }));
    }
    if (btnSimError && !btnSimError.dataset.apiBound) {
        btnSimError.dataset.apiBound = 'true';
        btnSimError.addEventListener('click', () => refreshExploreCatalogFromStore({ simulateError: true, showLoadingUi: true }));
    }
    if (btnRetry && !btnRetry.dataset.apiBound) {
        btnRetry.dataset.apiBound = 'true';
        btnRetry.addEventListener('click', () => refreshExploreCatalogFromStore({ simulateError: false, showLoadingUi: true }));
    }

    const urlSimulatedError = urlParams.get('api_error') === '1';
    if (urlSimulatedError) {
        refreshExploreCatalogFromStore({ simulateError: true, showLoadingUi: false });
    } else {
        const currentStatus = getCatalogStatus();
        if (currentStatus === 'ready' || currentStatus === 'error') {
            activeExploreRefreshHandler({ force: false, preservePageLimit: true });
        } else if (currentStatus === 'loading') {
            activeExploreRefreshHandler({ force: false, preservePageLimit: true });
            const readyPromise = getCatalogReady();
            if (readyPromise && typeof readyPromise.then === 'function') {
                readyPromise.then(() => {
                    if (!simulatedErrorActive) {
                        activeExploreRefreshHandler({ force: false, preservePageLimit: true });
                    }
                });
            }
        } else {
            // Standalone initExploreFilters() invocation when catalog is still 'initial'
            const hydratePromise = hydrateRestaurantCatalog();
            if (hydratePromise && typeof hydratePromise.then === 'function') {
                hydratePromise.then(() => {
                    if (!simulatedErrorActive) {
                        activeExploreRefreshHandler({ force: false, preservePageLimit: true });
                    }
                });
            }
        }
    }
}

// ==========================================
// Favorites
// ==========================================

function resolveFavoriteButtonRestaurantId(btn) {
    if (!btn) return null;
    const card = typeof btn.closest === 'function' ? btn.closest('.restaurant-card') : null;
    let restaurantId = card && card.dataset ? (card.dataset.id || card.dataset.restaurantId) : null;
    if (!restaurantId && btn.dataset && btn.dataset.restaurantId) {
        restaurantId = btn.dataset.restaurantId;
    }
    if (!restaurantId && typeof window !== 'undefined' && window.location) {
        const params = new URLSearchParams(window.location.search);
        const pageId = params.get('id');
        const resolvedPageRestaurant = pageId ? getRestaurantById(pageId) : null;
        if (resolvedPageRestaurant && resolvedPageRestaurant.id) {
            restaurantId = resolvedPageRestaurant.id;
        }
    }
    return isValidFavoriteId(restaurantId) ? restaurantId.trim() : null;
}

function initFavorites(container = document) {
    initFavoritesCrossTabSync();
    const favButtons = $$('button[aria-label*="favorites"], [data-detail="save-btn"], .btn-favorite', container);
    
    if (favButtons.length === 0) return;

    favButtons.forEach(btn => {
        if (btn.dataset.favBound) return;
        btn.dataset.favBound = 'true';

        // Standardize ARIA pressed and visual state on initial bind
        const initialRestaurantId = resolveFavoriteButtonRestaurantId(btn);
        if (initialRestaurantId) {
            syncFavoriteButton(btn, initialRestaurantId);
        }

        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();

            const restaurantId = resolveFavoriteButtonRestaurantId(btn);
            if (!restaurantId) return;

            const isNowActive = toggleFavorite(restaurantId);

            // Sync all matching card buttons on the page
            const matchingCardButtons = $$(`.restaurant-card[data-id="${restaurantId}"] .btn-favorite, .restaurant-card[data-restaurant-id="${restaurantId}"] .btn-favorite`);
            matchingCardButtons.forEach(b => syncFavoriteButton(b, restaurantId));

            // Sync detail page save button if present
            const detailBtn = document.querySelector('[data-detail="save-btn"]');
            if (detailBtn) {
                const rawPageId = new URLSearchParams(window.location.search).get('id');
                const resolvedPageRest = rawPageId ? getRestaurantById(rawPageId) : null;
                const detailId = (detailBtn.dataset && detailBtn.dataset.restaurantId)
                    || (resolvedPageRest && resolvedPageRest.id)
                    || rawPageId;
                if (detailId === restaurantId) {
                    syncFavoriteButton(detailBtn, restaurantId);
                }
            }

            // Sync the clicked button directly
            syncFavoriteButton(btn, restaurantId);

            // If on Dashboard favorites grid and item was removed, remove the card from DOM
            const card = typeof btn.closest === 'function' ? btn.closest('.restaurant-card') : null;
            if (card && card.closest('[data-detail="dashboard-favorites-grid"]')) {
                if (!isNowActive) {
                    card.remove();
                    updateFavoritesState();
                }
            }
        });
    });
}

/**
 * Refreshes all favorite buttons across the document to match current BITEMAP_FAVORITES.
 * Synchronizes ARIA pressed attributes, accessible labels, button text, and active styling.
 * @param {Document|HTMLElement} [container=document]
 */
function refreshAllFavoriteButtons(container = document) {
    if (!container || typeof container.querySelectorAll !== 'function') return;
    const favButtons = $$('button[aria-label*="favorites"], [data-detail="save-btn"], .btn-favorite', container);
    favButtons.forEach(btn => {
        const restaurantId = resolveFavoriteButtonRestaurantId(btn);
        if (restaurantId) {
            syncFavoriteButton(btn, restaurantId);
        }
    });
}

/**
 * Initializes reactive cross-tab synchronization for favorites using the native storage event.
 * Listens for external changes to 'bitemap_favorites' from other tabs, validates canonical IDs,
 * updates BITEMAP_FAVORITES, and re-renders affected UI components in real time.
 */
function initFavoritesCrossTabSync() {
    if (typeof window === 'undefined' || !window.addEventListener) return;
    if (window._bitemapFavSyncBound) return;
    window._bitemapFavSyncBound = true;

    window.addEventListener('storage', (event) => {
        // Only react to changes on our key or full storage clear (key === null)
        if (event.key !== FAVORITES_STORAGE_KEY && event.key !== null) return;
        if (event.storageArea && event.storageArea !== window.localStorage) return;

        // Key removed or storage cleared
        if (event.newValue === null || event.newValue === '') {
            BITEMAP_FAVORITES.clear();
        } else {
            const validIds = parseFavoritesString(event.newValue);
            BITEMAP_FAVORITES.clear();
            validIds.forEach(id => BITEMAP_FAVORITES.add(id));
        }

        // 1. Synchronize all favorite buttons on current page (cards & detail page)
        refreshAllFavoriteButtons();

        // 2. If on dashboard, re-render favorites grid and toggle empty states
        renderDashboardFavoritesGrid();
    });
}

// ==========================================
// Dynamic Restaurant Gallery Rendering
// ==========================================

/**
 * Renders gallery figures into the gallery-grid from restaurant.gallery data.
 * Uses the canonical gallery descriptor format: { alt: string }.
 * No image src values exist in the current dataset — figures are CSS placeholder blocks
 * styled by .gallery-image-wrapper, exactly as the original static gallery.
 * If the restaurant has no gallery items, shows the existing empty-state fallback.
 */
function renderRestaurantGallery(restaurant) {
    const galleryGrid = document.querySelector('[data-detail="gallery-grid"]');
    const galleryEmpty = document.querySelector('[data-detail="gallery-empty"]');

    if (!galleryGrid) return;

    const rawItems = (restaurant && Array.isArray(restaurant.gallery)) ? restaurant.gallery : [];
    const fragment = document.createDocumentFragment();

    rawItems.forEach(function(item) {
        if (!item || typeof item !== 'object') return;
        const imgSrc = item.src || item.image || item.url;
        const safeSrc = sanitizeDetailAssetUrl(imgSrc);
        if (!safeSrc) return;

        const altText = (typeof item.alt === 'string' && item.alt.trim()) ? item.alt.trim() : 'Gallery photo';
        const li = document.createElement('li');
        const fig = document.createElement('figure');
        fig.className = 'gallery-image-wrapper overflow-hidden relative cursor-pointer';
        fig.setAttribute('aria-label', altText);
        fig.setAttribute('tabindex', '0');
        fig.setAttribute('role', 'button');

        const img = document.createElement('img');
        img.src = safeSrc;
        img.alt = altText;
        img.className = 'w-full h-full object-cover transition-transform duration-300 hover:scale-105';
        img.loading = 'lazy';
        fig.appendChild(img);

        li.appendChild(fig);
        fragment.appendChild(li);
    });

    if (fragment.children.length === 0) {
        galleryGrid.innerHTML = '';
        galleryGrid.style.display = 'none';
        galleryGrid.setAttribute('aria-hidden', 'true');
        if (galleryEmpty) {
            galleryEmpty.style.display = 'flex';
            galleryEmpty.removeAttribute('aria-hidden');
        }
        return;
    }

    galleryGrid.innerHTML = '';
    galleryGrid.style.display = '';
    galleryGrid.removeAttribute('aria-hidden');
    galleryGrid.appendChild(fragment);

    // Ensure empty-state remains hidden
    if (galleryEmpty) {
        galleryEmpty.style.display = 'none';
        galleryEmpty.setAttribute('aria-hidden', 'true');
    }
}

// ==========================================
// Dynamic Restaurant Menu Rendering
// ==========================================

/**
 * Renders menu categories and items into the menu-container.
 * Preserves the exact semantic hierarchy and CSS classes from Phase 01.
 * Shows empty-state fallback if menu is empty.
 */
function renderRestaurantMenu(restaurant) {
    const menuContainer = document.querySelector('[data-detail="menu-container"]');
    const menuEmpty = document.querySelector('[data-detail="menu-empty"]');
    const menuCategoryNav = document.querySelector('[data-detail="menu-category-nav"]');
    const menuCategoryPills = document.querySelector('[data-detail="menu-category-pills"]');
    const externalCta = document.querySelector('[data-detail="menu-external-cta"]');
    const externalLink = document.querySelector('[data-detail="menu-external-link"]');

    function syncExternalMenuCTA() {
        if (!externalCta || !externalLink) return;
        const safeMenuUrl = sanitizeSafeHttpUrl(restaurant && restaurant.external_menu_url);
        if (safeMenuUrl) {
            externalLink.setAttribute('href', safeMenuUrl);
            externalCta.style.display = 'block';
            externalCta.removeAttribute('aria-hidden');
        } else {
            externalLink.removeAttribute('href');
            externalCta.style.display = 'none';
            externalCta.setAttribute('aria-hidden', 'true');
        }
    }

    function hideCategoryNav() {
        if (menuCategoryPills) menuCategoryPills.innerHTML = '';
        if (menuCategoryNav) {
            menuCategoryNav.style.display = 'none';
            menuCategoryNav.setAttribute('aria-hidden', 'true');
        }
    }

    function getConciseCategoryLabel(categoryName) {
        return String(categoryName || '').replace(/\s*\([^)]*\)\s*$/, '').trim();
    }

    if (!menuContainer) return;

    const categories = getRestaurantMenu(restaurant);

    if (categories.length === 0) {
        menuContainer.innerHTML = '';
        menuContainer.style.display = 'none';
        menuContainer.setAttribute('aria-hidden', 'true');
        hideCategoryNav();
        if (menuEmpty) {
            menuEmpty.style.display = 'flex';
            menuEmpty.removeAttribute('aria-hidden');
        }
        syncExternalMenuCTA();
        return;
    }

    const fragment = document.createDocumentFragment();
    const pillsFragment = document.createDocumentFragment();
    let validCategoryIndex = 0;

    categories.forEach(function(cat) {
        if (!cat || typeof cat !== 'object' || !Array.isArray(cat.items)) return;

        const validItems = cat.items.filter(function(item) {
            return item && typeof item === 'object' && typeof item.name === 'string' && item.name.trim().length > 0;
        });
        if (validItems.length === 0) return;

        const categoryLabel = (typeof cat.category === 'string' && cat.category.trim()) ? cat.category.trim() : 'Menu';
        const rawSectionId = (typeof cat.id === 'string' && cat.id.trim()) ? cat.id.trim() : '';
        const slugPart = categoryLabel.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || ('section-' + (validCategoryIndex + 1));
        const sectionId = rawSectionId || ('menu-' + slugPart);
        const headingId = sectionId + '-title';

        const section = document.createElement('div');
        section.className = 'menu-section';
        section.id = sectionId;
        section.setAttribute('aria-labelledby', headingId);

        if (sectionId === 'menu-upgrade-addon') {
            section.classList.add('menu-section--addon');
            const badge = document.createElement('span');
            badge.className = 'menu-section-badge menu-section-badge--addon';
            badge.textContent = 'ADD-ONS & TOPPINGS';
            section.appendChild(badge);
        } else if (sectionId === 'menu-promo') {
            section.classList.add('menu-section--promo');
            const badge = document.createElement('span');
            badge.className = 'menu-section-badge menu-section-badge--promo';
            badge.textContent = 'SPECIAL PROMO';
            section.appendChild(badge);
        }

        const h3 = document.createElement('h3');
        h3.id = headingId;
        h3.className = 'menu-section-title';
        h3.textContent = categoryLabel;
        section.appendChild(h3);

        // Build category quick-navigation pill
        if (menuCategoryPills) {
            const pillLi = document.createElement('li');
            pillLi.className = 'menu-category-pill-item';
            const pillLink = document.createElement('a');
            pillLink.className = 'menu-category-pill';
            if (sectionId === 'menu-upgrade-addon') {
                pillLink.classList.add('menu-category-pill--addon');
            } else if (sectionId === 'menu-promo') {
                pillLink.classList.add('menu-category-pill--promo');
            }
            if (validCategoryIndex === 0) {
                pillLink.classList.add('is-active');
                pillLink.setAttribute('aria-current', 'location');
            }
            pillLink.href = '#' + sectionId;
            pillLink.setAttribute('data-target-id', sectionId);
            const conciseLabel = getConciseCategoryLabel(categoryLabel) || categoryLabel;
            pillLink.textContent = conciseLabel;
            if (conciseLabel !== categoryLabel) {
                pillLink.setAttribute('title', categoryLabel);
            }
            pillLi.appendChild(pillLink);
            pillsFragment.appendChild(pillLi);
        }
        validCategoryIndex++;

        validItems.forEach(function(item) {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'menu-item';

            const infoDiv = document.createElement('div');
            infoDiv.className = 'menu-item-info';

            const h4 = document.createElement('h4');
            h4.textContent = item.name.trim();
            infoDiv.appendChild(h4);

            if (typeof item.description === 'string' && item.description.trim()) {
                const p = document.createElement('p');
                p.className = 'text-small text-muted';
                p.style.marginTop = 'var(--space-1)';
                p.textContent = item.description.trim();
                infoDiv.appendChild(p);
            }

            itemDiv.appendChild(infoDiv);

            if (item.price !== undefined && item.price !== null && String(item.price).trim() !== '') {
                const priceDiv = document.createElement('div');
                priceDiv.className = 'menu-item-price';
                const priceStr = String(item.price).trim();
                const priceMatch = priceStr.match(/^(.*?)\s*(\([^)]+\))$/);
                if (priceMatch && priceMatch[1] && priceMatch[2]) {
                    const mainSpan = document.createElement('span');
                    mainSpan.className = 'menu-item-price-main';
                    mainSpan.textContent = priceMatch[1];
                    const noteSpan = document.createElement('span');
                    noteSpan.className = 'menu-item-price-note';
                    noteSpan.textContent = priceMatch[2];
                    priceDiv.appendChild(mainSpan);
                    priceDiv.appendChild(document.createTextNode(' '));
                    priceDiv.appendChild(noteSpan);
                } else {
                    priceDiv.textContent = priceStr;
                }
                itemDiv.appendChild(priceDiv);
            }

            section.appendChild(itemDiv);
        });

        fragment.appendChild(section);
    });

    if (fragment.children.length === 0) {
        menuContainer.innerHTML = '';
        menuContainer.style.display = 'none';
        menuContainer.setAttribute('aria-hidden', 'true');
        hideCategoryNav();
        if (menuEmpty) {
            menuEmpty.style.display = 'flex';
            menuEmpty.removeAttribute('aria-hidden');
        }
        syncExternalMenuCTA();
        return;
    }

    menuContainer.innerHTML = '';
    menuContainer.style.display = '';
    menuContainer.removeAttribute('aria-hidden');
    menuContainer.appendChild(fragment);

    if (menuCategoryNav && menuCategoryPills) {
        menuCategoryPills.innerHTML = '';
        menuCategoryPills.appendChild(pillsFragment);
        menuCategoryNav.style.display = 'block';
        menuCategoryNav.removeAttribute('aria-hidden');

        if (!menuCategoryPills.dataset.navBound) {
            menuCategoryPills.dataset.navBound = 'true';

            menuCategoryPills.addEventListener('click', function(e) {
                const link = e.target.closest('.menu-category-pill');
                if (!link) return;
                const allPills = menuCategoryPills.querySelectorAll('.menu-category-pill');
                allPills.forEach(function(p) {
                    p.classList.remove('is-active');
                    p.removeAttribute('aria-current');
                });
                link.classList.add('is-active');
                link.setAttribute('aria-current', 'location');
            });

            menuCategoryPills.addEventListener('keydown', function(e) {
                const link = e.target.closest('.menu-category-pill');
                if (!link) return;
                const pills = Array.from(menuCategoryPills.querySelectorAll('.menu-category-pill'));
                const idx = pills.indexOf(link);
                if (idx === -1) return;

                let nextIdx = -1;
                if (e.key === 'ArrowRight') {
                    nextIdx = (idx + 1) % pills.length;
                } else if (e.key === 'ArrowLeft') {
                    nextIdx = (idx - 1 + pills.length) % pills.length;
                } else if (e.key === 'Home') {
                    nextIdx = 0;
                } else if (e.key === 'End') {
                    nextIdx = pills.length - 1;
                }

                if (nextIdx !== -1) {
                    e.preventDefault();
                    pills[nextIdx].focus();
                }
            });
        }
    }

    if (menuEmpty) {
        menuEmpty.style.display = 'none';
        menuEmpty.setAttribute('aria-hidden', 'true');
    }

    syncExternalMenuCTA();
}

// ==========================================
// Dynamic Restaurant Location & Hours Rendering
// ==========================================

// ==========================================
// Geoapify Maps / Location Visualization (Step C6 & C7)
// ==========================================

let activeRestaurantMap = null;
let activeLazyObserver = null;
let activeLazyOptions = null;
let lazyMapStatus = 'idle'; // 'idle' | 'observing' | 'initializing' | 'initialized' | 'failed' | 'destroyed'

/**
 * Validates restaurant latitude and longitude coordinates.
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @returns {boolean} True if coordinates are valid finite numbers within bounds
 */
function isValidRestaurantCoordinate(lat, lon) {
    return typeof lat === 'number' && typeof lon === 'number' &&
           Number.isFinite(lat) && Number.isFinite(lon) &&
           lat >= -90 && lat <= 90 &&
           lon >= -180 && lon <= 180;
}

/**
 * Cleanly destroys any active restaurant map instance, disconnects lazy observer,
 * and resets the DOM container.
 * @param {HTMLElement|string} [container] - Map container element or selector
 */
function destroyRestaurantMap(container) {
    if (activeLazyObserver) {
        try {
            activeLazyObserver.disconnect();
        } catch (_) {}
        activeLazyObserver = null;
    }
    activeLazyOptions = null;
    if (activeRestaurantMap) {
        if (activeRestaurantMap.resizeObserver) {
            try {
                activeRestaurantMap.resizeObserver.disconnect();
            } catch (_) {}
        }
        if (activeRestaurantMap.map) {
            try {
                activeRestaurantMap.map.remove();
            } catch (_) {}
        }
        activeRestaurantMap = null;
    }
    lazyMapStatus = 'idle';
    const el = typeof container === 'string' ? document.querySelector(container) : (container || document.querySelector('[data-detail="location-map"]'));
    if (el) {
        try {
            delete el._leaflet_id;
        } catch (_) {}
        el.innerHTML = '<span class="text-muted text-dark/65">Map Placeholder</span>';
    }
}

/**
 * Initializes an interactive Leaflet map using Geoapify raster tiles
 * centered at the given restaurant coordinates with a single marker.
 *
 * @param {object} options
 * @param {HTMLElement|string} options.container - Container element or CSS selector
 * @param {number} options.latitude - Valid latitude
 * @param {number} options.longitude - Valid longitude
 * @param {string} [options.name] - Restaurant name for popup / accessibility
 * @param {string} [options.address] - Restaurant formatted address
 * @returns {object|null} Map state object or null if initialization failed
 */
function initRestaurantMap({ container, latitude, longitude, name, address } = {}) {
    const el = typeof container === 'string' ? document.querySelector(container) : container;
    if (!el) return null;

    // 1. Validate coordinates
    if (!isValidRestaurantCoordinate(latitude, longitude)) {
        destroyRestaurantMap(el);
        return null;
    }

    // 2. Clean up any previous map instance to prevent leaks and duplicate initialization errors
    destroyRestaurantMap(el);

    // 3. Check Leaflet library availability
    if (typeof L === 'undefined') {
        lazyMapStatus = 'failed';
        el.innerHTML = '<div class="map-fallback flex flex-col items-center justify-center h-full p-4 text-center"><p class="text-dark/65 text-sm">Map unavailable.</p></div>';
        return null;
    }

    // 4. Check API Key (use Geoapify tiles if configured, otherwise free OpenStreetMap tiles)
    const apiKey = (typeof window !== 'undefined' && (window.GEOAPIFY_API_KEY || (window.BITEMAP_CONFIG && window.BITEMAP_CONFIG.GEOAPIFY_API_KEY))) || GEOAPIFY_API_KEY;
    const hasGeoapifyKey = Boolean(apiKey && apiKey !== 'YOUR_API_KEY');

    // 5. Clear container contents
    el.innerHTML = '';
    el.removeAttribute('aria-hidden');

    try {
        lazyMapStatus = 'initializing';

        // Create Leaflet map instance
        const map = L.map(el, {
            center: [latitude, longitude],
            zoom: 16,
            scrollWheelZoom: false,
            zoomControl: true,
            attributionControl: true
        });

        // Use Geoapify raster tile layer when key is provided; otherwise free OpenStreetMap standard tiles
        const tileUrl = hasGeoapifyKey
            ? `https://maps.geoapify.com/v1/tile/osm-bright-smooth/{z}/{x}/{y}.png?apiKey=${apiKey}`
            : 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
        const tileAttribution = hasGeoapifyKey
            ? 'Powered by <a href="https://www.geoapify.com/" target="_blank" rel="noopener noreferrer">Geoapify</a> | &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors'
            : '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors';

        const tileLayer = L.tileLayer(tileUrl, {
            maxZoom: 19,
            attribution: tileAttribution
        });
        tileLayer.addTo(map);

        tileLayer.on('tileerror', function() {
            // Subtle fallback: if tile fails to load, map container still shows center
        });

        // Terracotta branded SVG pin icon (#C85C3A)
        const pinSvg = `
          <svg width="32" height="42" viewBox="0 0 32 42" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter: drop-shadow(0 2px 4px rgba(36,21,17,0.35));">
            <path d="M16 0C7.16344 0 0 7.16344 0 16C0 27.5 16 42 16 42C16 42 32 27.5 32 16C32 7.16344 24.8366 0 16 0Z" fill="#C85C3A"/>
            <circle cx="16" cy="15" r="6" fill="#F7F3EA"/>
          </svg>`;
        const pinIcon = L.divIcon({
            className: 'bitemap-marker-icon',
            html: pinSvg,
            iconSize: [32, 42],
            iconAnchor: [16, 42],
            popupAnchor: [0, -42]
        });

        const marker = L.marker([latitude, longitude], { icon: pinIcon, alt: name || 'Restaurant marker' }).addTo(map);

        if (name || address) {
            const safeName = name ? escapeMapHtml(name) : '';
            const safeAddress = address ? escapeMapHtml(address) : '';
            const popupTitle = safeName ? `<strong class="text-dark font-semibold text-sm block mb-1">${safeName}</strong>` : '';
            const popupAddress = safeAddress ? `<p class="text-dark/75 text-xs m-0 leading-relaxed">${safeAddress}</p>` : '';
            marker.bindPopup(`<div class="bitemap-map-popup p-1 font-sans">${popupTitle}${popupAddress}</div>`);
        }

        // Responsive resize observer to automatically adjust tile layout
        let resizeObserver = null;
        if (typeof ResizeObserver !== 'undefined') {
            resizeObserver = new ResizeObserver(() => {
                map.invalidateSize({ pan: false });
            });
            resizeObserver.observe(el);
        }

        // Invalidate size once rendered into layout and ensure center stays exact
        setTimeout(() => {
            try {
                map.invalidateSize({ pan: false });
                map.setView([latitude, longitude], 16, { animate: false });
            } catch (_) {}
        }, 150);

        activeRestaurantMap = {
            map,
            marker,
            tileLayer,
            resizeObserver,
            container: el,
            latitude,
            longitude,
            name: name || null,
            address: address || null
        };

        lazyMapStatus = 'initialized';
        return activeRestaurantMap;
    } catch (err) {
        console.warn('Map initialization error:', err);
        lazyMapStatus = 'failed';
        el.innerHTML = '<div class="map-fallback flex flex-col items-center justify-center h-full p-4 text-center"><p class="text-dark/65 text-sm">Map unavailable.</p></div>';
        return null;
    }
}

/**
 * Lazily initializes the restaurant map using IntersectionObserver.
 * Defers Leaflet initialization and Geoapify tile network requests until
 * the map container approaches the viewport (rootMargin: 300px 0px).
 *
 * @param {object} options
 * @param {HTMLElement|string} options.container - Map container element or selector
 * @param {number} options.latitude - Latitude
 * @param {number} options.longitude - Longitude
 * @param {string} [options.name] - Restaurant name
 * @param {string} [options.address] - Formatted address
 * @returns {string} Status of the lazy loader ('observing' | 'initialized' | 'failed')
 */
function initLazyRestaurantMap(options = {}) {
    const { container, latitude, longitude, name, address } = options;
    const el = typeof container === 'string' ? document.querySelector(container) : container;
    if (!el) return 'failed';

    // 1. Validate coordinates
    if (!isValidRestaurantCoordinate(latitude, longitude)) {
        destroyRestaurantMap(el);
        return 'failed';
    }

    // 2. Prevent duplicate initialization/observer teardown if coordinates match
    if (lazyMapStatus === 'initialized' && activeRestaurantMap && activeRestaurantMap.container === el) {
        if (activeRestaurantMap.latitude === latitude && activeRestaurantMap.longitude === longitude) {
            if (activeRestaurantMap.marker && (activeRestaurantMap.name !== (name || null) || activeRestaurantMap.address !== (address || null))) {
                const safeName = name ? escapeMapHtml(name) : '';
                const safeAddress = address ? escapeMapHtml(address) : '';
                const popupTitle = safeName ? `<strong class="text-dark font-semibold text-sm block mb-1">${safeName}</strong>` : '';
                const popupAddress = safeAddress ? `<p class="text-dark/75 text-xs m-0 leading-relaxed">${safeAddress}</p>` : '';
                if (typeof activeRestaurantMap.marker.setPopupContent === 'function') {
                    activeRestaurantMap.marker.setPopupContent(`<div class="bitemap-map-popup p-1 font-sans">${popupTitle}${popupAddress}</div>`);
                }
                activeRestaurantMap.name = name || null;
                activeRestaurantMap.address = address || null;
            }
            return 'initialized';
        }
    }
    if (lazyMapStatus === 'observing' && activeLazyObserver && activeLazyOptions && activeLazyOptions.container === el) {
        if (activeLazyOptions.latitude === latitude && activeLazyOptions.longitude === longitude) {
            activeLazyOptions.name = name;
            activeLazyOptions.address = address;
            return 'observing';
        }
    }

    // 3. Clean up any previous map or pending observer
    destroyRestaurantMap(el);

    // 4. Render lightweight placeholder (zero tile requests)
    el.innerHTML = `
      <div class="map-lazy-placeholder flex flex-col items-center justify-center w-full h-full text-dark/45 text-sm gap-2 select-none" data-detail="map-placeholder">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="text-terracotta/75">
          <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"/>
          <circle cx="12" cy="10" r="3"/>
        </svg>
        <span class="font-medium text-xs tracking-wide">Loading map…</span>
      </div>
    `;

    // 5. Check if IntersectionObserver is supported
    if (typeof IntersectionObserver === 'undefined') {
        // Graceful fallback: initialize map directly if IntersectionObserver is unavailable
        initRestaurantMap(options);
        return lazyMapStatus;
    }

    // 6. Set up IntersectionObserver with rootMargin: 300px 0px
    activeLazyOptions = { container: el, latitude, longitude, name, address };
    lazyMapStatus = 'observing';
    const observer = new IntersectionObserver((entries, obs) => {
        for (const entry of entries) {
            if (entry.isIntersecting) {
                // Disconnect immediately to prevent duplicate triggers
                obs.disconnect();
                activeLazyObserver = null;
                const latestOptions = activeLazyOptions || options;
                activeLazyOptions = null;
                // Initialize the real Leaflet map
                initRestaurantMap(latestOptions);
                break;
            }
        }
    }, {
        rootMargin: '300px 0px',
        threshold: 0.01
    });

    observer.observe(el);
    activeLazyObserver = observer;
    return 'observing';
}

/**
 * Renders the restaurant location and address.
 * Updates map placeholder aria-label to prevent data leakage.
 * Shows locked fallback "Location unavailable" if address is missing.
 * Initializes Geoapify map visualization lazily if valid coordinates are present.
 */
function createDetailExternalLinkIcon() {
    if (typeof document.createElementNS !== 'function') return null;
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'w-3.5 h-3.5 inline shrink-0');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('width', '14');
    svg.setAttribute('height', '14');
    const pathEl = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    pathEl.setAttribute('stroke-linecap', 'round');
    pathEl.setAttribute('stroke-linejoin', 'round');
    pathEl.setAttribute('stroke-width', '2');
    pathEl.setAttribute('d', 'M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14');
    svg.appendChild(pathEl);
    return svg;
}

function renderRestaurantLocation(restaurant) {
    const locationMap = document.querySelector('[data-detail="location-map"]');
    const addressText = document.querySelector('[data-detail="address-text"]');
    const locationAddress = document.querySelector('[data-detail="location-address"]');
    const locationEmpty = document.querySelector('[data-detail="location-empty"]');

    if (!addressText && !locationAddress && !locationEmpty) return;

    const location = getRestaurantLocation(restaurant);

    if (location) {
        if (locationMap) {
            locationMap.style.display = '';
            locationMap.removeAttribute('aria-hidden');
            locationMap.setAttribute('aria-label', 'Map showing location of ' + (restaurant && restaurant.name ? restaurant.name : 'restaurant'));

            // Step C7: Lazily initialize Geoapify map only if valid coordinates exist
            if (restaurant && isValidRestaurantCoordinate(restaurant.latitude, restaurant.longitude)) {
                initLazyRestaurantMap({
                    container: locationMap,
                    latitude: restaurant.latitude,
                    longitude: restaurant.longitude,
                    name: restaurant.name,
                    address: location
                });
            } else {
                // Canonical restaurant without coordinates or place without coordinates
                destroyRestaurantMap(locationMap);
            }
        }
        if (addressText) {
            addressText.textContent = location;
        } else if (locationAddress) {
            locationAddress.innerHTML = '';
            const pAddr = document.createElement('p');
            pAddr.className = 'text-lead';
            pAddr.setAttribute('data-detail', 'address-text');
            pAddr.textContent = location;
            locationAddress.appendChild(pAddr);
        }
        if (locationAddress) {
            locationAddress.style.display = '';
            locationAddress.removeAttribute('aria-hidden');

            // Render optional validated contact info cleanly using DOM APIs (zero raw innerHTML)
            const existingContact = locationAddress.querySelector('.location-contact-info');
            if (existingContact) existingContact.remove();

            const contactDiv = document.createElement('div');
            contactDiv.className = 'location-contact-info mt-3 pt-3 border-t border-dark/10 flex flex-col gap-1.5 text-sm text-dark/75 break-words';

            if (restaurant && typeof restaurant.phone === 'string' && restaurant.phone.trim()) {
                const rawPhone = restaurant.phone.trim();
                const safeTel = sanitizeTelHref(rawPhone);
                const pPhone = document.createElement('p');
                const strong = document.createElement('strong');
                strong.textContent = 'Phone: ';
                pPhone.appendChild(strong);
                if (safeTel) {
                    const telLink = document.createElement('a');
                    telLink.href = safeTel;
                    telLink.className = 'hover:underline text-dark';
                    telLink.textContent = rawPhone;
                    pPhone.appendChild(telLink);
                } else {
                    pPhone.appendChild(document.createTextNode(rawPhone));
                }
                contactDiv.appendChild(pPhone);
            }

            const renderedLinks = [];
            const seenUrls = new Set();

            if (restaurant && Array.isArray(restaurant.external_links)) {
                restaurant.external_links.forEach(link => {
                    if (!link || typeof link !== 'object') return;
                    const safeUrl = sanitizeSafeHttpUrl(link.url);
                    if (!safeUrl || seenUrls.has(safeUrl)) return;
                    seenUrls.add(safeUrl);
                    const label = (typeof link.label === 'string' && link.label.trim()) ? link.label.trim() : 'Tautan';
                    renderedLinks.push({ label, url: safeUrl, isWebsiteFallback: false });
                });
            }

            if (renderedLinks.length === 0 && restaurant) {
                const safeWebsite = sanitizeSafeHttpUrl(restaurant.website);
                if (safeWebsite && !seenUrls.has(safeWebsite)) {
                    seenUrls.add(safeWebsite);
                    renderedLinks.push({ label: safeWebsite, url: safeWebsite, isWebsiteFallback: true });
                }
                const safeMaps = sanitizeSafeHttpUrl(restaurant.maps_url);
                if (safeMaps && !seenUrls.has(safeMaps)) {
                    seenUrls.add(safeMaps);
                    renderedLinks.push({ label: 'Petunjuk Arah', url: safeMaps, isWebsiteFallback: false });
                }
                const safeInstagram = sanitizeSafeHttpUrl(restaurant.instagram_url);
                if (safeInstagram && !seenUrls.has(safeInstagram)) {
                    seenUrls.add(safeInstagram);
                    renderedLinks.push({ label: 'Instagram Resmi', url: safeInstagram, isWebsiteFallback: false });
                }
            }

            renderedLinks.forEach(entry => {
                const pLink = document.createElement('p');
                pLink.className = 'break-all';
                pLink.style.cssText = 'word-break: break-all; overflow-wrap: anywhere;';

                if (entry.isWebsiteFallback) {
                    const strongWeb = document.createElement('strong');
                    strongWeb.textContent = 'Selengkapnya ';
                    pLink.appendChild(strongWeb);

                    const webAnchor = document.createElement('a');
                    webAnchor.href = entry.url;
                    webAnchor.target = '_blank';
                    webAnchor.rel = 'noopener noreferrer';
                    webAnchor.className = 'hover:underline text-terracotta break-all';
                    webAnchor.style.cssText = 'word-break: break-all; overflow-wrap: anywhere;';
                    webAnchor.textContent = entry.label;
                    pLink.appendChild(webAnchor);
                } else {
                    const anchor = document.createElement('a');
                    anchor.href = entry.url;
                    anchor.target = '_blank';
                    anchor.rel = 'noopener noreferrer';
                    anchor.className = 'external-link hover:underline text-terracotta font-medium inline-flex items-center gap-1.5 break-all';
                    anchor.style.cssText = 'word-break: break-all; overflow-wrap: anywhere;';

                    const spanLabel = document.createElement('span');
                    spanLabel.textContent = entry.label;
                    anchor.appendChild(spanLabel);

                    const icon = createDetailExternalLinkIcon();
                    if (icon) anchor.appendChild(icon);
                    pLink.appendChild(anchor);
                }

                contactDiv.appendChild(pLink);
            });

            if (contactDiv.children.length > 0) {
                locationAddress.appendChild(contactDiv);
            }
        }
        if (locationEmpty) {
            locationEmpty.style.display = 'none';
            locationEmpty.setAttribute('aria-hidden', 'true');
        }
    } else {
        if (locationMap) {
            destroyRestaurantMap(locationMap);
            locationMap.style.display = 'none';
            locationMap.setAttribute('aria-hidden', 'true');
        }
        if (locationAddress) {
            const existingContact = locationAddress.querySelector('.location-contact-info');
            if (existingContact) existingContact.remove();
            locationAddress.style.display = 'none';
            locationAddress.setAttribute('aria-hidden', 'true');
        }
        if (addressText) {
            addressText.textContent = 'Location unavailable.';
        }
        if (locationEmpty) {
            locationEmpty.style.display = 'flex';
            locationEmpty.removeAttribute('aria-hidden');
        }
    }
}

/**
 * Renders the restaurant opening hours using verified Asia/Jakarta time semantics.
 * Uses the unified getRestaurantTodayStatus() parser with consistent missing-day handling.
 */
function renderRestaurantHours(restaurant) {
    const hoursList = document.querySelector('[data-detail="hours-list"]');
    const hoursEmpty = document.querySelector('[data-detail="hours-empty"]');
    const hoursHeading = document.getElementById('hours-heading');

    if (!hoursList) return;

    const hours = getRestaurantHours(restaurant);

    // Remove any previous status badge
    if (hoursHeading) {
        const existingStatus = hoursHeading.querySelector('.hours-status-badge');
        if (existingStatus) existingStatus.remove();
    }

    if (!hours) {
        hoursList.innerHTML = '';
        hoursList.style.display = 'none';
        hoursList.setAttribute('aria-hidden', 'true');
        if (hoursEmpty) {
            hoursEmpty.style.display = 'flex';
            hoursEmpty.removeAttribute('aria-hidden');
        }
        return;
    }

    const fragment = document.createDocumentFragment();
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const { dayName: todayName } = getJakartaDateParts();

    days.forEach(function(day) {
        const rawTime = hours[day];
        if (typeof rawTime !== 'string' || !rawTime.trim()) return;
        const isToday = day === todayName;

        const row = document.createElement('div');
        row.className = 'hours-row' + (isToday ? ' hours-today' : '');

        const dt = document.createElement('dt');
        dt.textContent = day + (isToday ? ' (Today)' : '');

        const dd = document.createElement('dd');
        dd.textContent = rawTime.trim();

        row.appendChild(dt);
        row.appendChild(dd);
        fragment.appendChild(row);
    });

    if (fragment.children.length === 0) {
        hoursList.innerHTML = '';
        hoursList.style.display = 'none';
        hoursList.setAttribute('aria-hidden', 'true');
        if (hoursEmpty) {
            hoursEmpty.style.display = 'flex';
            hoursEmpty.removeAttribute('aria-hidden');
        }
        return;
    }

    hoursList.innerHTML = '';
    hoursList.style.display = '';
    hoursList.removeAttribute('aria-hidden');
    hoursList.appendChild(fragment);

    if (hoursEmpty) {
        hoursEmpty.style.display = 'none';
        hoursEmpty.setAttribute('aria-hidden', 'true');
    }

    const status = getRestaurantTodayStatus(restaurant);
    if (hoursHeading && status) {
        const statusBadge = document.createElement('span');
        statusBadge.className = 'hours-status-badge ' + (status.detailBadgeClass || 'badge badge-neutral');
        statusBadge.style.marginLeft = 'var(--space-2)';
        statusBadge.style.fontSize = 'var(--font-size-xs)';
        statusBadge.style.verticalAlign = 'middle';
        statusBadge.textContent = status.detailLabel || status.label || 'Closed';
        hoursHeading.appendChild(statusBadge);
    }
}

// ==========================================
// Dynamic Restaurant Reservation CTA Rendering
// ==========================================

/**
 * Safely reconciles a Detail Reserve CTA between <a> (enabled) and disabled <button>
 * without ever setting href on a <button> element.
 */
function replaceDetailReserveElement(currentEl, canReserve, targetUrl, isCta) {
    if (!currentEl) return null;
    const detailAttr = isCta ? 'cta-reserve-btn' : 'reserve-btn';
    const enabledClass = isCta
        ? 'btn btn-primary inline-flex items-center justify-center gap-2 py-3 px-6 border-2 border-terracotta rounded-full text-sm font-semibold text-white bg-terracotta hover:bg-[#B25132] hover:border-[#B25132] focus-visible:bg-[#B25132] focus-visible:border-[#B25132] transition-colors duration-250 whitespace-nowrap cursor-pointer mt-2'
        : 'btn btn-primary inline-flex items-center justify-center gap-2 py-2.5 px-5 border-2 border-terracotta rounded-full text-sm font-semibold text-white bg-terracotta hover:bg-[#B25132] hover:border-[#B25132] focus-visible:bg-[#B25132] focus-visible:border-[#B25132] transition-colors whitespace-nowrap cursor-pointer flex-1 sm:flex-initial';
    const disabledClass = isCta
        ? 'btn btn-secondary inline-flex items-center justify-center gap-2 py-3 px-6 border-2 border-dark/20 rounded-full text-sm font-semibold text-dark/40 bg-dark/5 cursor-not-allowed mt-2'
        : 'btn btn-secondary inline-flex items-center justify-center gap-2 py-2.5 px-5 border border-dark/15 rounded-full text-sm font-medium text-dark/45 bg-dark/5 cursor-not-allowed flex-1 sm:flex-initial';

    const desiredTag = canReserve ? 'A' : 'BUTTON';
    let targetEl = currentEl;

    if (String(currentEl.tagName || '').toUpperCase() !== desiredTag) {
        const replacement = document.createElement(canReserve ? 'a' : 'button');
        replacement.setAttribute('data-detail', detailAttr);
        if (!canReserve) {
            replacement.setAttribute('type', 'button');
        }
        if (currentEl.parentNode && typeof currentEl.parentNode.replaceChild === 'function') {
            currentEl.parentNode.replaceChild(replacement, currentEl);
            targetEl = replacement;
        }
    }

    targetEl.style.display = '';
    targetEl.removeAttribute('aria-hidden');

    if (canReserve) {
        if (String(targetEl.tagName || '').toUpperCase() === 'A') {
            targetEl.setAttribute('href', targetUrl);
            targetEl.removeAttribute('disabled');
            targetEl.removeAttribute('aria-disabled');
            targetEl.disabled = false;
            targetEl.className = enabledClass;
            targetEl.textContent = 'Reserve a Table';
        } else {
            // Mock element fallback without replaceChild: never assign href to a <button>
            targetEl.removeAttribute('href');
            targetEl.style.display = 'none';
            targetEl.setAttribute('aria-hidden', 'true');
        }
    } else {
        targetEl.removeAttribute('href');
        targetEl.setAttribute('disabled', '');
        targetEl.setAttribute('aria-disabled', 'true');
        targetEl.disabled = true;
        targetEl.className = disabledClass;
        targetEl.textContent = 'Reservations Unavailable';
    }

    return targetEl;
}

/**
 * Renders the reservation call-to-action buttons/sections based on canonical capability.
 * Safely swaps disabled <button> and enabled <a href="reservation.html?id=..."> elements.
 */
function renderRestaurantReservationCTA(restaurant) {
    const heroReserveBtn = document.querySelector('[data-detail="reserve-btn"]');
    const ctaReserveBtn = document.querySelector('[data-detail="cta-reserve-btn"]');
    const ctaText = document.querySelector('[data-detail="reservation-cta-text"]');

    const canReserve = hasReservationCapability(restaurant);
    const targetUrl = restaurant && restaurant.id ? 'reservation.html?id=' + encodeURIComponent(restaurant.id) : 'reservation.html';

    replaceDetailReserveElement(heroReserveBtn, canReserve, targetUrl, false);
    replaceDetailReserveElement(ctaReserveBtn, canReserve, targetUrl, true);

    if (ctaText) {
        if (canReserve) {
            ctaText.textContent = 'Reserve your table before you arrive.';
        } else {
            ctaText.textContent = 'Online reservations are currently unavailable for this restaurant.';
        }
    }
}

// ==========================================
// Restaurant Gallery
// ==========================================

function initRestaurantGallery() {
    const dialog = $('#gallery-lightbox');
    const galleryGrid = $('.gallery-grid');
    const imageContainer = $('#lightbox-image-container');
    
    if (!dialog || !galleryGrid || !imageContainer) return;
    
    let lastFocusedElement = null;

    function openLightbox(trigger) {
        lastFocusedElement = document.activeElement;
        
        imageContainer.innerHTML = '';
        const clone = trigger.cloneNode(true);
        clone.removeAttribute('tabindex');
        clone.removeAttribute('role');
        imageContainer.appendChild(clone);
        if (typeof dialog.showModal === 'function') {
            dialog.showModal();
        } else {
            dialog.setAttribute('open', '');
        }
    }

    if (!galleryGrid.dataset.galleryBound) {
        galleryGrid.dataset.galleryBound = 'true';

        galleryGrid.addEventListener('click', (e) => {
            const trigger = e.target.closest('.gallery-image-wrapper');
            if (trigger) openLightbox(trigger);
        });

        galleryGrid.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                const trigger = e.target.closest('.gallery-image-wrapper');
                if (trigger) {
                    e.preventDefault();
                    openLightbox(trigger);
                }
            }
        });
    }

    if (!dialog.dataset.lightboxBound) {
        dialog.dataset.lightboxBound = 'true';
        const closeBtn = $('.lightbox-close', dialog);
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                if (typeof dialog.close === 'function') {
                    dialog.close();
                } else {
                    dialog.removeAttribute('open');
                    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
                        lastFocusedElement.focus();
                    }
                }
            });
        }

        dialog.addEventListener('click', (e) => {
            if (e.target === dialog) {
                if (typeof dialog.close === 'function') {
                    dialog.close();
                } else {
                    dialog.removeAttribute('open');
                    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
                        lastFocusedElement.focus();
                    }
                }
            }
        });

        dialog.addEventListener('close', () => {
            if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
                lastFocusedElement.focus();
            }
        });
    }
}

// ==========================================
// Reservation State & Flow Foundation (M3.3C5 Step 03 — Live Reservation API & Guest Token Wallet)
// ==========================================

const DEFAULT_LARAVEL_RESERVATIONS_API_BASE = '/backend/api/reservations';
const RESERVATION_WALLET_STORAGE_KEY = 'bitemap_reservation_wallet';
const RESERVATION_IDEMPOTENCY_STORAGE_KEY = 'bitemap_reservation_idempotency';
const RESERVATION_ACTIVE_CODE_STORAGE_KEY = 'bitemap_active_booking_code';
const RESERVATION_PREVIEW_STORAGE_KEY = 'bitemap_preview_reservation';
const MAX_RESERVATION_WALLET_ENTRIES = 25;
const VALID_RESERVATION_GUEST_VALUES = new Set(['1', '2', '3', '4', '5', '6', '7+']);

let activeReservationRestaurant = null;
let reservationLocalInputState = {
    date: '',
    time: '',
    guests: '',
    name: '',
    phone: '',
    notes: '',
};
let activeReservationIdempotencyState = null;
const reservationAbortRef = { controller: null };
const ticketAbortRef = { controller: null };
const dashboardAbortRef = { controller: null };
let ticketRequestSeq = 0;
let lastTicketCandidateKey = '';
let activeTicketRequestPromise = null;
let lastVerifiedTicketState = null;
let ticketCancelInFlight = false;
let dashboardLookupSeq = 0;
let dashboardInitialReconciled = false;
let lastDashboardWalletSignature = '';
let activeDashboardLookupPromise = null;
let lastDashboardVerifiedReservations = null;
const boundReservationCatalogPromises = typeof WeakSet === 'function' ? new WeakSet() : null;
const boundTicketCatalogPromises = typeof WeakSet === 'function' ? new WeakSet() : null;
const boundDashboardCatalogPromises = typeof WeakSet === 'function' ? new WeakSet() : null;

function resolveReservationsApiUrl(configuredBase = null) {
    let raw = configuredBase;
    if (raw === null || raw === undefined) {
        if (typeof window !== 'undefined') {
            if (window.BITEMAP_RESERVATIONS_API_BASE) {
                raw = window.BITEMAP_RESERVATIONS_API_BASE;
            } else if (window.BITEMAP_CONFIG && window.BITEMAP_CONFIG.reservationsApiBase) {
                raw = window.BITEMAP_CONFIG.reservationsApiBase;
            } else if (window.BITEMAP_API_BASE && typeof window.BITEMAP_API_BASE === 'string') {
                raw = window.BITEMAP_API_BASE.replace(/\/restaurants\/?$/i, '/reservations');
            }
        }
    }
    const target = String(raw || DEFAULT_LARAVEL_RESERVATIONS_API_BASE).trim().replace(/\/+$/, '');
    if (
        target.startsWith('http://') ||
        target.startsWith('https://') ||
        target.startsWith('//') ||
        target.startsWith('/')
    ) {
        return target;
    }
    return getAssetPath(target).replace(/\/+$/, '');
}

function isValidPublicBookingCode(rawCode) {
    if (typeof rawCode !== 'string') return false;
    const clean = rawCode.trim().toUpperCase();
    if (!clean || /^\d+$/.test(clean)) return false;
    return /^BM-\d{6}-[A-Z0-9]{6,8}$/.test(clean);
}

function isValidReservationAccessToken(rawToken) {
    if (typeof rawToken !== 'string') return false;
    const clean = rawToken.trim();
    if (clean.length < 16 || clean.length > 128) return false;
    return !/[\u0000-\u001F\u007F]/.test(clean);
}

function isValidReservationIdempotencyKey(rawKey) {
    if (typeof rawKey !== 'string') return false;
    const clean = rawKey.trim();
    if (clean.length < 1 || clean.length > 64) return false;
    return /^[A-Za-z0-9._:-]+$/.test(clean);
}

function normalizeReservationWalletEntry(raw, fallbackToken = null, fallbackIdempotencyKey = null) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    const rawCode = typeof raw.booking_code === 'string' ? raw.booking_code.trim().toUpperCase() : '';
    if (!isValidPublicBookingCode(rawCode)) return null;

    const candidateToken = typeof fallbackToken === 'string' && fallbackToken.trim()
        ? fallbackToken.trim()
        : (typeof raw.access_token === 'string' ? raw.access_token.trim() : '');
    if (!isValidReservationAccessToken(candidateToken)) return null;

    const restObj = (raw.restaurant && typeof raw.restaurant === 'object' && !Array.isArray(raw.restaurant))
        ? raw.restaurant
        : null;
    const restaurantId = (restObj && typeof restObj.slug === 'string' && restObj.slug.trim())
        ? restObj.slug.trim()
        : ((restObj && typeof restObj.id === 'string' && restObj.id.trim())
            ? restObj.id.trim()
            : (typeof raw.restaurant_id === 'string' ? raw.restaurant_id.trim() : ''));
    const restaurantName = (restObj && typeof restObj.name === 'string' && restObj.name.trim())
        ? restObj.name.trim()
        : (typeof raw.restaurant_name === 'string' && raw.restaurant_name.trim()
            ? raw.restaurant_name.trim()
            : restaurantId);
    const categoryParts = [];
    if (restObj) {
        if (typeof restObj.category === 'string' && restObj.category.trim()) categoryParts.push(restObj.category.trim());
        if (typeof restObj.cuisine === 'string' && restObj.cuisine.trim()) categoryParts.push(restObj.cuisine.trim());
    }
    const category = categoryParts.length > 0
        ? categoryParts.join(' · ')
        : (typeof raw.category === 'string' ? raw.category.trim() : '');

    const rawIdem = typeof fallbackIdempotencyKey === 'string' && fallbackIdempotencyKey.trim()
        ? fallbackIdempotencyKey.trim()
        : (typeof raw.idempotency_key === 'string' ? raw.idempotency_key.trim() : '');

    return {
        booking_code: rawCode,
        access_token: candidateToken,
        restaurant_id: restaurantId,
        restaurant_name: restaurantName,
        category,
        date: typeof raw.date === 'string' ? raw.date.trim() : '',
        time: typeof raw.time === 'string' ? raw.time.trim() : '',
        guests: typeof raw.guests === 'string' || typeof raw.guests === 'number' ? String(raw.guests).trim() : '',
        name: typeof raw.name === 'string' ? raw.name.trim() : '',
        phone: typeof raw.phone === 'string' ? raw.phone.trim() : '',
        notes: typeof raw.notes === 'string' ? raw.notes.trim() : '',
        status: typeof raw.status === 'string' && raw.status.trim() ? raw.status.trim().toLowerCase() : 'pending',
        cancelled_at: typeof raw.cancelled_at === 'string' ? raw.cancelled_at.trim() : null,
        cancelled_by: typeof raw.cancelled_by === 'string' ? raw.cancelled_by.trim() : null,
        cancellation_reason: typeof raw.cancellation_reason === 'string' ? raw.cancellation_reason.trim() : null,
        idempotency_key: isValidReservationIdempotencyKey(rawIdem) ? rawIdem : null,
        saved_at: typeof raw.saved_at === 'string' && raw.saved_at.trim()
            ? raw.saved_at.trim()
            : new Date().toISOString(),
    };
}

function loadReservationWallet() {
    try {
        if (typeof window === 'undefined' || !window.localStorage) return [];
        const raw = window.localStorage.getItem(RESERVATION_WALLET_STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        const seen = new Set();
        const entries = [];
        for (let i = 0; i < parsed.length; i++) {
            const normalized = normalizeReservationWalletEntry(parsed[i]);
            if (!normalized || seen.has(normalized.booking_code)) continue;
            seen.add(normalized.booking_code);
            entries.push(normalized);
            if (entries.length >= MAX_RESERVATION_WALLET_ENTRIES) break;
        }
        return entries;
    } catch (_) {
        return [];
    }
}

function saveReservationWallet(entries) {
    try {
        if (typeof window === 'undefined' || !window.localStorage) return false;
        const list = Array.isArray(entries) ? entries : [];
        const seen = new Set();
        const clean = [];
        for (let i = 0; i < list.length; i++) {
            const normalized = normalizeReservationWalletEntry(list[i]);
            if (!normalized || seen.has(normalized.booking_code)) continue;
            seen.add(normalized.booking_code);
            clean.push(normalized);
            if (clean.length >= MAX_RESERVATION_WALLET_ENTRIES) break;
        }
        window.localStorage.setItem(RESERVATION_WALLET_STORAGE_KEY, JSON.stringify(clean));
        return true;
    } catch (_) {
        return false;
    }
}

function getReservationWalletEntry(bookingCode) {
    if (typeof bookingCode !== 'string' || !bookingCode.trim()) return null;
    const target = bookingCode.trim().toUpperCase();
    if (!isValidPublicBookingCode(target)) return null;
    const wallet = loadReservationWallet();
    return wallet.find(entry => entry.booking_code === target) || null;
}

function findWalletEntryByIdempotencyKey(restaurantId, idempotencyKey) {
    const cleanRest = typeof restaurantId === 'string' ? restaurantId.trim() : '';
    const cleanKey = typeof idempotencyKey === 'string' ? idempotencyKey.trim() : '';
    if (!cleanRest || !isValidReservationIdempotencyKey(cleanKey)) return null;
    const wallet = loadReservationWallet();
    return wallet.find(entry => entry.restaurant_id === cleanRest && entry.idempotency_key === cleanKey) || null;
}

function upsertReservationWalletEntry(rawRecord, explicitToken = null, explicitIdempotencyKey = null) {
    if (!rawRecord || typeof rawRecord !== 'object') return null;
    const rawCode = typeof rawRecord.booking_code === 'string' ? rawRecord.booking_code.trim().toUpperCase() : '';
    if (!isValidPublicBookingCode(rawCode)) return null;

    const wallet = loadReservationWallet();
    const existing = wallet.find(entry => entry.booking_code === rawCode) || null;
    const tokenToUse = (typeof explicitToken === 'string' && explicitToken.trim())
        ? explicitToken.trim()
        : (typeof rawRecord.access_token === 'string' && rawRecord.access_token.trim()
            ? rawRecord.access_token.trim()
            : (existing ? existing.access_token : null));
    const idemToUse = (typeof explicitIdempotencyKey === 'string' && explicitIdempotencyKey.trim())
        ? explicitIdempotencyKey.trim()
        : (typeof rawRecord.idempotency_key === 'string' && rawRecord.idempotency_key.trim()
            ? rawRecord.idempotency_key.trim()
            : (existing ? existing.idempotency_key : null));

    const mergedRaw = existing ? { ...existing, ...rawRecord } : { ...rawRecord };
    const normalized = normalizeReservationWalletEntry(mergedRaw, tokenToUse, idemToUse);
    if (!normalized) return null;

    const remaining = wallet.filter(entry => entry.booking_code !== normalized.booking_code);
    const updated = [normalized, ...remaining].slice(0, MAX_RESERVATION_WALLET_ENTRIES);
    saveReservationWallet(updated);

    try {
        if (typeof window !== 'undefined' && window.sessionStorage) {
            window.sessionStorage.setItem(RESERVATION_ACTIVE_CODE_STORAGE_KEY, normalized.booking_code);
        }
    } catch (_) {}

    return normalized;
}

function removeReservationWalletEntry(bookingCode) {
    if (typeof bookingCode !== 'string' || !bookingCode.trim()) return false;
    const target = bookingCode.trim().toUpperCase();
    const wallet = loadReservationWallet();
    const filtered = wallet.filter(entry => entry.booking_code !== target);
    saveReservationWallet(filtered);
    return filtered.length !== wallet.length;
}

function generateReservationIdempotencyKey() {
    const alphabet = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let randomPart = '';
    if (typeof window !== 'undefined' && window.crypto && typeof window.crypto.getRandomValues === 'function') {
        const bytes = new Uint8Array(20);
        window.crypto.getRandomValues(bytes);
        for (let i = 0; i < bytes.length; i++) {
            randomPart += alphabet[bytes[i] % alphabet.length];
        }
    } else {
        for (let i = 0; i < 20; i++) {
            randomPart += alphabet[Math.floor(Math.random() * alphabet.length)];
        }
    }
    return `bm-${Date.now().toString(36)}-${randomPart}`.slice(0, 64);
}

function buildLogicalSubmissionSignature(restaurantId, payload) {
    const p = payload && typeof payload === 'object' ? payload : {};
    return JSON.stringify([
        String(restaurantId || '').trim(),
        String(p.date || '').trim(),
        String(p.time || '').trim(),
        String(p.guests || '').trim(),
        String(p.name || '').trim(),
        String(p.phone || '').trim(),
        String(p.notes || '').trim(),
    ]);
}

function resolveLogicalIdempotencyKey(restaurantId, payload) {
    const signature = buildLogicalSubmissionSignature(restaurantId, payload);
    if (
        activeReservationIdempotencyState &&
        activeReservationIdempotencyState.signature === signature &&
        isValidReservationIdempotencyKey(activeReservationIdempotencyState.key)
    ) {
        return activeReservationIdempotencyState.key;
    }

    try {
        if (typeof window !== 'undefined' && window.sessionStorage) {
            const raw = window.sessionStorage.getItem(RESERVATION_IDEMPOTENCY_STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (
                    parsed &&
                    typeof parsed === 'object' &&
                    parsed.signature === signature &&
                    isValidReservationIdempotencyKey(parsed.key)
                ) {
                    activeReservationIdempotencyState = {
                        signature,
                        key: parsed.key.trim(),
                        restaurant_id: String(restaurantId || '').trim(),
                    };
                    return activeReservationIdempotencyState.key;
                }
            }
        }
    } catch (_) {}

    const freshKey = generateReservationIdempotencyKey();
    activeReservationIdempotencyState = {
        signature,
        key: freshKey,
        restaurant_id: String(restaurantId || '').trim(),
    };

    try {
        if (typeof window !== 'undefined' && window.sessionStorage) {
            window.sessionStorage.setItem(
                RESERVATION_IDEMPOTENCY_STORAGE_KEY,
                JSON.stringify(activeReservationIdempotencyState)
            );
        }
    } catch (_) {}

    return freshKey;
}

function clearLogicalIdempotencyKey() {
    activeReservationIdempotencyState = null;
    try {
        if (typeof window !== 'undefined' && window.sessionStorage) {
            window.sessionStorage.removeItem(RESERVATION_IDEMPOTENCY_STORAGE_KEY);
        }
    } catch (_) {}
}

function getActiveLogicalIdempotencyKey() {
    return activeReservationIdempotencyState ? activeReservationIdempotencyState.key : null;
}

function isValidReservationDateString(rawDate) {
    if (typeof rawDate !== 'string') return false;
    const clean = rawDate.trim();
    const match = clean.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!match) return false;
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    if (month < 1 || month > 12 || day < 1 || day > 31) return false;
    const check = new Date(Date.UTC(year, month - 1, day));
    return check.getUTCFullYear() === year && check.getUTCMonth() === month - 1 && check.getUTCDate() === day;
}

function isValidReservationTimeString(rawTime) {
    if (typeof rawTime !== 'string') return false;
    return /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(rawTime.trim());
}

function isValidReservationGuestCount(rawGuests) {
    if (typeof rawGuests !== 'string') return false;
    return VALID_RESERVATION_GUEST_VALUES.has(rawGuests.trim());
}

function validateOptionalReservationPhone(rawPhone) {
    const clean = typeof rawPhone === 'string' ? rawPhone.trim() : '';
    if (!clean) return { valid: true, value: '', error: '' };
    if (clean.length > 30) {
        return { valid: false, value: clean, error: 'Phone number must be 30 characters or fewer.' };
    }
    const digitCount = (clean.match(/\d/g) || []).length;
    if (!/^[0-9+\-().\s]+$/.test(clean) || digitCount < 6) {
        return { valid: false, value: clean, error: 'Please enter a valid phone number.' };
    }
    return { valid: true, value: clean, error: '' };
}

function validateOptionalReservationNotes(rawNotes) {
    const clean = typeof rawNotes === 'string' ? rawNotes.trim() : '';
    if (clean.length > 500) {
        return { valid: false, value: clean, error: 'Special requests must be 500 characters or fewer.' };
    }
    return { valid: true, value: clean, error: '' };
}

function formatReservationDateDisplay(dateStr) {
    if (typeof dateStr !== 'string' || !dateStr.trim()) return '';
    const parts = dateStr.trim().split('-');
    if (parts.length === 3) return `${parts[2]}/${parts[1]}/${parts[0]}`;
    return dateStr.trim();
}

function readStoredPreviewReservation() {
    try {
        if (typeof window === 'undefined' || !window.sessionStorage) return null;
        const raw = window.sessionStorage.getItem(RESERVATION_PREVIEW_STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
        return parsed;
    } catch (_) {
        return null;
    }
}

async function resolveRestaurantWithCatalogFallback(rawId, abortRef = null) {
    const cleanId = typeof rawId === 'string' ? rawId.trim() : '';
    if (!cleanId) {
        return { restaurant: null, state: 'invalid-id' };
    }

    let resolved = getRestaurantById(cleanId);
    let catalogStatus = getCatalogStatus();
    let catalogSource = getCatalogSource();

    if (resolved && catalogStatus === 'ready' && catalogSource === 'laravel') {
        return { restaurant: resolved, state: 'resolved' };
    }

    if (catalogStatus === 'initial' || catalogStatus === 'loading') {
        const readyPromise = getCatalogReady();
        if (readyPromise && typeof readyPromise.then === 'function') {
            try {
                await readyPromise;
            } catch (_) {}
        }
        resolved = getRestaurantById(cleanId);
        catalogStatus = getCatalogStatus();
        catalogSource = getCatalogSource();
    }

    if (resolved) {
        return { restaurant: resolved, state: 'resolved' };
    }

    if (catalogSource === 'laravel' && catalogStatus === 'ready') {
        let signal = null;
        if (abortRef) {
            if (abortRef.controller && typeof abortRef.controller.abort === 'function') {
                abortRef.controller.abort();
            }
            abortRef.controller = typeof AbortController === 'function' ? new AbortController() : null;
            signal = abortRef.controller ? abortRef.controller.signal : null;
        }
        try {
            const outcome = await fetchSingleRestaurantFallback(cleanId, signal);
            if (signal && signal.aborted) {
                return { restaurant: null, state: 'aborted' };
            }
            if (outcome && outcome.status === 'found' && outcome.restaurant) {
                return { restaurant: outcome.restaurant, state: 'resolved' };
            }
            if (outcome && outcome.status === 'error') {
                return { restaurant: null, state: 'unavailable' };
            }
            return { restaurant: null, state: 'not-found' };
        } catch (err) {
            if (err && err.name === 'AbortError') {
                return { restaurant: null, state: 'aborted' };
            }
            return { restaurant: null, state: 'unavailable' };
        }
    }

    if (catalogStatus === 'error' || catalogSource !== 'laravel') {
        return { restaurant: null, state: 'unavailable' };
    }

    return { restaurant: null, state: 'not-found' };
}

function clearReservationStatusNotices(main) {
    if (!main || typeof main.querySelectorAll !== 'function') return;
    main.querySelectorAll('.reservation-loading, .reservation-not-found, .reservation-unavailable, .reservation-service-unavailable')
        .forEach(node => node.remove());
}

function renderReservationStatusNotice(kind, restaurant = null) {
    const pageHeader = $('.page-header');
    const reservationFlow = $('.reservation-flow');
    if (pageHeader) pageHeader.style.display = 'none';
    if (reservationFlow) reservationFlow.style.display = 'none';

    const main = document.getElementById('main-content');
    if (!main) return;
    clearReservationStatusNotices(main);

    const navExt = getDetailAndExploreExtension();
    const notice = document.createElement('section');
    notice.style.cssText = 'padding-block: var(--section-space-xl); text-align: center;';

    const container = document.createElement('div');
    container.className = 'container';
    const emptyState = document.createElement('div');
    emptyState.className = 'empty-state';
    emptyState.style.cssText = 'display: flex; flex-direction: column; align-items: center; gap: var(--space-4); max-width: 520px; margin-inline: auto;';

    const title = document.createElement('h1');
    title.className = 'empty-state-title';
    const desc = document.createElement('p');
    desc.className = 'empty-state-desc text-muted';

    if (kind === 'loading') {
        notice.className = 'page-header reservation-loading';
        notice.setAttribute('role', 'status');
        document.title = 'Loading Reservation… – BiteMap';
        title.textContent = 'Checking restaurant availability…';
        desc.textContent = 'Loading verified restaurant details from the BiteMap catalog.';
        emptyState.appendChild(title);
        emptyState.appendChild(desc);
    } else if (kind === 'unavailable' && restaurant) {
        notice.className = 'page-header reservation-unavailable';
        document.title = `Reservations Unavailable – ${restaurant.name} – BiteMap`;
        title.textContent = 'Online reservations unavailable';
        desc.textContent = `Online reservations are currently unavailable for ${restaurant.name}. Please check back later or contact the restaurant directly.`;

        const btnRow = document.createElement('div');
        btnRow.style.cssText = 'display: flex; gap: var(--space-3); flex-wrap: wrap; justify-content: center; margin-top: var(--space-2);';

        const viewRest = document.createElement('a');
        viewRest.setAttribute('href', `restaurant${navExt}?id=${encodeURIComponent(restaurant.id)}`);
        viewRest.className = 'btn btn-outline';
        viewRest.textContent = 'View Restaurant';

        const backExplore = document.createElement('a');
        backExplore.setAttribute('href', `explore${navExt}`);
        backExplore.className = 'btn btn-primary';
        backExplore.textContent = 'Back to Explore';

        btnRow.appendChild(viewRest);
        btnRow.appendChild(backExplore);
        emptyState.appendChild(title);
        emptyState.appendChild(desc);
        emptyState.appendChild(btnRow);
    } else if (kind === 'service-unavailable') {
        notice.className = 'page-header reservation-service-unavailable';
        document.title = 'Unable to Load Reservation – BiteMap';
        title.textContent = 'Catalog service unavailable';
        desc.textContent = 'We could not verify restaurant availability because the live catalog service is currently unavailable. Please try again later or return to Explore.';

        const backExplore = document.createElement('a');
        backExplore.setAttribute('href', `explore${navExt}`);
        backExplore.className = 'btn btn-primary';
        backExplore.style.marginTop = 'var(--space-2)';
        backExplore.textContent = 'Back to Explore';

        emptyState.appendChild(title);
        emptyState.appendChild(desc);
        emptyState.appendChild(backExplore);
    } else {
        notice.className = 'page-header reservation-not-found';
        document.title = 'Restaurant Not Found – BiteMap';
        title.textContent = 'Restaurant not found';
        desc.textContent = 'Please select a valid restaurant to make a reservation.';

        const backExplore = document.createElement('a');
        backExplore.setAttribute('href', `explore${navExt}`);
        backExplore.className = 'btn btn-primary';
        backExplore.style.marginTop = 'var(--space-2)';
        backExplore.textContent = 'Back to Explore';

        emptyState.appendChild(title);
        emptyState.appendChild(desc);
        emptyState.appendChild(backExplore);
    }

    container.appendChild(emptyState);
    notice.appendChild(container);
    if (typeof main.prepend === 'function') {
        main.prepend(notice);
    } else if (main.firstChild) {
        main.insertBefore(notice, main.firstChild);
    } else {
        main.appendChild(notice);
    }
}

function getReservationFormElements() {
    const inputDate = $('#res-date');
    const inputTime = $('#res-time');
    const inputGuests = $('#res-guests');
    const inputName = $('#res-name');
    const inputPhone = $('#res-phone');
    const inputNotes = $('#res-notes');
    const summaryImg = $('[data-detail="summary-image"]') || $('.summary-restaurant-image');
    const summaryName = $('[data-detail="summary-name"]') || $('.reservation-summary h2');
    const summaryCategory = $('[data-detail="summary-category"]') || $('.reservation-summary p.text-muted');
    const dts = $$('.summary-details dt');
    const summaryRestaurant = $('[data-detail="summary-restaurant"]') || dts.find(dt => dt.textContent.trim() === 'Restaurant')?.nextElementSibling;
    const summaryDate = $('[data-detail="summary-date"]') || dts.find(dt => dt.textContent.trim() === 'Date')?.nextElementSibling;
    const summaryTime = $('[data-detail="summary-time"]') || dts.find(dt => dt.textContent.trim() === 'Time')?.nextElementSibling;
    const summaryGuests = $('[data-detail="summary-guests"]') || dts.find(dt => dt.textContent.trim() === 'Guests')?.nextElementSibling;
    const summaryNameLabel = $('[data-detail="summary-name-label"]');
    const summaryGuestName = $('[data-detail="summary-guest-name"]');
    const summaryContactLabel = $('[data-detail="summary-contact-label"]');
    const summaryGuestContact = $('[data-detail="summary-guest-contact"]');

    return {
        inputDate,
        inputTime,
        inputGuests,
        inputName,
        inputPhone,
        inputNotes,
        summaryImg,
        summaryName,
        summaryCategory,
        summaryRestaurant,
        summaryDate,
        summaryTime,
        summaryGuests,
        summaryNameLabel,
        summaryGuestName,
        summaryContactLabel,
        summaryGuestContact,
        stepItems: $$('.step-item'),
    };
}

function syncReservationInputsFromDom(els) {
    if (els.inputDate) reservationLocalInputState.date = els.inputDate.value;
    if (els.inputTime) reservationLocalInputState.time = els.inputTime.value;
    if (els.inputGuests) reservationLocalInputState.guests = els.inputGuests.value;
    if (els.inputName) reservationLocalInputState.name = els.inputName.value;
    if (els.inputPhone) reservationLocalInputState.phone = els.inputPhone.value;
    if (els.inputNotes) reservationLocalInputState.notes = els.inputNotes.value;
}

function updateReservationStepperUI(stepItems) {
    if (!stepItems || stepItems.length < 4) return;
    const hasDate = !!(reservationLocalInputState.date && reservationLocalInputState.date.trim());
    const hasTime = !!(reservationLocalInputState.time && reservationLocalInputState.time.trim());
    const hasGuests = !!(reservationLocalInputState.guests && reservationLocalInputState.guests.trim());
    const hasName = !!(reservationLocalInputState.name && reservationLocalInputState.name.trim());

    stepItems.forEach(step => {
        step.classList.remove('active');
        step.removeAttribute('aria-current');
    });

    stepItems[0].classList.add('active');
    if (hasDate && hasTime && hasGuests && hasName) {
        stepItems[1].classList.add('active');
        stepItems[2].classList.add('active');
        stepItems[3].classList.add('active');
        stepItems[3].setAttribute('aria-current', 'step');
    } else if (hasDate && hasTime && hasGuests) {
        stepItems[1].classList.add('active');
        stepItems[2].classList.add('active');
        stepItems[2].setAttribute('aria-current', 'step');
    } else if (hasDate && hasTime) {
        stepItems[1].classList.add('active');
        stepItems[2].classList.add('active');
        stepItems[2].setAttribute('aria-current', 'step');
    } else if (hasDate) {
        stepItems[1].classList.add('active');
        stepItems[1].setAttribute('aria-current', 'step');
    } else {
        stepItems[0].setAttribute('aria-current', 'step');
    }
}

function updateReservationSummaryUI(els) {
    if (els.summaryDate) {
        els.summaryDate.textContent = reservationLocalInputState.date
            ? formatReservationDateDisplay(reservationLocalInputState.date)
            : 'Select a date';
    }
    if (els.summaryTime) {
        els.summaryTime.textContent = reservationLocalInputState.time || 'Select a time';
    }
    if (els.summaryGuests) {
        if (reservationLocalInputState.guests) {
            els.summaryGuests.textContent = reservationLocalInputState.guests === '1'
                ? '1 Guest'
                : `${reservationLocalInputState.guests} Guests`;
        } else {
            els.summaryGuests.textContent = 'Select guests';
        }
    }
    if (els.summaryGuestName && els.summaryNameLabel) {
        if (reservationLocalInputState.name && reservationLocalInputState.name.trim()) {
            els.summaryNameLabel.style.display = '';
            els.summaryGuestName.style.display = '';
            els.summaryGuestName.textContent = reservationLocalInputState.name.trim();
        } else {
            els.summaryNameLabel.style.display = 'none';
            els.summaryGuestName.style.display = 'none';
        }
    }
    if (els.summaryGuestContact && els.summaryContactLabel) {
        if (reservationLocalInputState.phone && reservationLocalInputState.phone.trim()) {
            els.summaryContactLabel.style.display = '';
            els.summaryGuestContact.style.display = '';
            els.summaryGuestContact.textContent = reservationLocalInputState.phone.trim();
        } else {
            els.summaryContactLabel.style.display = 'none';
            els.summaryGuestContact.style.display = 'none';
        }
    }
    updateReservationStepperUI(els.stepItems);
}

function showReservationFieldError(input, message) {
    if (!input) return;
    input.classList.add('is-error');
    input.setAttribute('aria-invalid', 'true');
    const errorId = input.id ? `${input.id}-error` : null;
    let errorEl = input.nextElementSibling;
    if (!errorEl || !errorEl.classList.contains('form-error-msg')) {
        errorEl = document.createElement('p');
        errorEl.className = 'text-small form-error-msg';
        if (errorId) errorEl.id = errorId;
        errorEl.setAttribute('role', 'alert');
        errorEl.style.color = 'var(--color-primary)';
        errorEl.style.marginTop = 'var(--space-1)';
        if (input.parentNode) {
            input.parentNode.insertBefore(errorEl, input.nextSibling);
        }
    }
    if (errorId) {
        input.setAttribute('aria-describedby', errorId);
    }
    errorEl.textContent = message;
}

function clearReservationFieldError(input) {
    if (!input) return;
    input.classList.remove('is-error');
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
    const errorEl = input.nextElementSibling;
    if (errorEl && errorEl.classList.contains('form-error-msg')) {
        errorEl.remove();
    }
}

function showReservationFormFeedback(form, message, kind = 'error', code = '') {
    if (!form) return null;
    let banner = form.querySelector('[data-detail="reservation-form-feedback"]');
    if (!banner) {
        banner = document.createElement('div');
        banner.className = 'reservation-form-feedback auth-status-banner';
        banner.setAttribute('data-detail', 'reservation-form-feedback');
        banner.setAttribute('role', 'alert');
        banner.setAttribute('aria-live', 'polite');
        const submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn && submitBtn.parentNode === form) {
            form.insertBefore(banner, submitBtn);
        } else {
            form.appendChild(banner);
        }
    }
    banner.setAttribute('data-feedback-kind', kind);
    if (code) {
        banner.setAttribute('data-feedback-code', code);
    } else {
        banner.removeAttribute('data-feedback-code');
    }
    banner.textContent = message;
    banner.style.display = message ? '' : 'none';
    return banner;
}

function clearReservationFormFeedback(form) {
    if (!form) return;
    const banner = form.querySelector('[data-detail="reservation-form-feedback"]');
    if (banner) {
        banner.textContent = '';
        banner.style.display = 'none';
        banner.removeAttribute('data-feedback-kind');
        banner.removeAttribute('data-feedback-code');
    }
}

function validateReservationField(input) {
    if (!input) return true;
    const val = typeof input.value === 'string' ? input.value.trim() : '';

    if (input.id === 'res-date') {
        if (!val) {
            showReservationFieldError(input, 'Please select a date.');
            return false;
        }
        if (!isValidReservationDateString(val)) {
            showReservationFieldError(input, 'Please enter a valid calendar date.');
            return false;
        }
        const jakartaToday = getJakartaTodayDateString();
        if (val < jakartaToday) {
            showReservationFieldError(input, 'Please select today or a future date.');
            return false;
        }
    } else if (input.id === 'res-time') {
        if (!val) {
            showReservationFieldError(input, 'Please select a time.');
            return false;
        }
        if (!isValidReservationTimeString(val)) {
            showReservationFieldError(input, 'Please enter a valid 24-hour time (HH:MM).');
            return false;
        }
    } else if (input.id === 'res-guests') {
        if (!val) {
            showReservationFieldError(input, 'Please select the number of guests.');
            return false;
        }
        if (!isValidReservationGuestCount(val)) {
            showReservationFieldError(input, 'Please select between 1 and 6 guests, or 7+.');
            return false;
        }
    } else if (input.id === 'res-name') {
        if (!val) {
            showReservationFieldError(input, 'Please enter your full name.');
            return false;
        }
        if (val.length > 100) {
            showReservationFieldError(input, 'Full name must be 100 characters or fewer.');
            return false;
        }
    } else if (input.id === 'res-phone') {
        const phoneCheck = validateOptionalReservationPhone(val);
        if (!phoneCheck.valid) {
            showReservationFieldError(input, phoneCheck.error);
            return false;
        }
    } else if (input.id === 'res-notes') {
        const notesCheck = validateOptionalReservationNotes(val);
        if (!notesCheck.valid) {
            showReservationFieldError(input, notesCheck.error);
            return false;
        }
    } else if (input.hasAttribute('required') && !val) {
        showReservationFieldError(input, 'This field is required.');
        return false;
    }

    clearReservationFieldError(input);
    return true;
}

function applyActiveReservationRestaurant(restaurant, form) {
    if (!restaurant || !form) return;
    activeReservationRestaurant = restaurant;

    const main = document.getElementById('main-content');
    clearReservationStatusNotices(main);
    const pageHeader = $('.page-header');
    const reservationFlow = $('.reservation-flow');
    if (pageHeader) pageHeader.style.display = '';
    if (reservationFlow) reservationFlow.style.display = '';

    document.title = `Reserve a Table – ${restaurant.name} – BiteMap`;

    const els = getReservationFormElements();
    if (els.inputDate) {
        els.inputDate.min = getJakartaTodayDateString();
    }

    if (els.summaryName) els.summaryName.textContent = restaurant.name;
    if (els.summaryRestaurant) els.summaryRestaurant.textContent = restaurant.name;

    if (els.summaryImg) {
        els.summaryImg.setAttribute('aria-label', restaurant.name + ' exterior');
        const safeHero = sanitizeDetailAssetUrl(restaurant.hero_image || restaurant.image);
        if (safeHero) {
            els.summaryImg.style.backgroundImage = 'url("' + safeHero.replace(/"/g, '%22') + '")';
            els.summaryImg.style.backgroundSize = 'cover';
            els.summaryImg.style.backgroundPosition = 'center';
        } else {
            els.summaryImg.style.backgroundImage = '';
        }
    }

    if (els.summaryCategory) {
        els.summaryCategory.innerHTML = '';
        const textParts = [];
        if (typeof restaurant.category === 'string' && restaurant.category.trim()) {
            textParts.push(restaurant.category.trim());
        }
        if (typeof restaurant.cuisine === 'string' && restaurant.cuisine.trim()) {
            textParts.push(restaurant.cuisine.trim());
        }
        const catText = textParts.join(' · ');
        if (catText) {
            els.summaryCategory.appendChild(document.createTextNode(catText));
        }

        const hasRating = typeof restaurant.rating === 'number' && Number.isFinite(restaurant.rating);
        if (hasRating) {
            if (catText) els.summaryCategory.appendChild(document.createTextNode(' · '));
            const star = document.createElement('span');
            star.className = 'rating-icon';
            star.setAttribute('aria-hidden', 'true');
            star.textContent = '\u2605';
            els.summaryCategory.appendChild(star);
            els.summaryCategory.appendChild(document.createTextNode(' ' + restaurant.rating.toFixed(1)));
        }

        const hasDistance = typeof restaurant.distance === 'number' && Number.isFinite(restaurant.distance);
        if (hasDistance) {
            if (catText || hasRating) els.summaryCategory.appendChild(document.createTextNode(' • '));
            els.summaryCategory.appendChild(document.createTextNode(restaurant.distance.toFixed(1) + ' km'));
        } else if (typeof restaurant.distance === 'string' && restaurant.distance.trim()) {
            if (catText || hasRating) els.summaryCategory.appendChild(document.createTextNode(' • '));
            els.summaryCategory.appendChild(document.createTextNode(restaurant.distance.trim()));
        }

        if (els.summaryCategory.childNodes.length === 0) {
            els.summaryCategory.textContent = '—';
        }
    }

    const navExt = getDetailAndExploreExtension();
    const backUrl = `restaurant${navExt}?id=${encodeURIComponent(restaurant.id)}`;
    const summaryCard = $('.reservation-summary .card');
    if (summaryCard) {
        let backLink = summaryCard.querySelector('[data-detail="reservation-back-link"]');
        if (!backLink) {
            backLink = document.createElement('a');
            backLink.setAttribute('data-detail', 'reservation-back-link');
            backLink.className = 'inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta hover:underline mt-4 pt-3 border-t border-dark/10';
            backLink.textContent = '\u2190 Back to Restaurant';
            summaryCard.appendChild(backLink);
        }
        backLink.setAttribute('href', backUrl);
    }

    syncReservationInputsFromDom(els);
    updateReservationSummaryUI(els);
}

function setReservationSubmitLock(form, locked, loadingLabel = 'Submitting Reservation…') {
    if (!form) return;
    const submitBtn = form.querySelector('button[type="submit"]');
    if (locked) {
        form.dataset.resSubmitting = 'true';
        if (submitBtn) {
            if (!submitBtn.dataset.originalText) {
                submitBtn.dataset.originalText = submitBtn.textContent;
            }
            submitBtn.disabled = true;
            submitBtn.setAttribute('aria-disabled', 'true');
            submitBtn.textContent = loadingLabel;
        }
    } else {
        delete form.dataset.resSubmitting;
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.removeAttribute('aria-disabled');
            if (submitBtn.dataset.originalText) {
                submitBtn.textContent = submitBtn.dataset.originalText;
            }
        }
    }
}

async function submitReservationToApi(form, currentRestaurant, payload) {
    const canonicalSlug = currentRestaurant.id;
    const idempotencyKey = resolveLogicalIdempotencyKey(canonicalSlug, payload);
    const existingWalletEntry = findWalletEntryByIdempotencyKey(canonicalSlug, idempotencyKey);

    if (typeof fetch !== 'function') {
        setReservationSubmitLock(form, false);
        showReservationFormFeedback(
            form,
            'Network client is unavailable in this environment. Please try again in a supported browser.',
            'error',
            'NETWORK_ERROR'
        );
        return null;
    }

    const headers = {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-Idempotency-Key': idempotencyKey,
    };
    if (existingWalletEntry && isValidReservationAccessToken(existingWalletEntry.access_token)) {
        headers['X-Reservation-Token'] = existingWalletEntry.access_token;
    }

    const requestBody = {
        restaurant_id: canonicalSlug,
        date: payload.date,
        time: payload.time,
        guests: payload.guests,
        name: payload.name,
        phone: payload.phone || null,
        notes: payload.notes || null,
        idempotency_key: idempotencyKey,
    };

    try {
        const apiUrl = resolveReservationsApiUrl();
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers,
            body: JSON.stringify(requestBody),
        });

        if (!response) {
            throw new Error('No response from reservation API');
        }

        let body = null;
        try {
            body = await response.json();
        } catch (_) {
            body = null;
        }

        const status = response.status;

        // 1. Confirmed creation (201) or authenticated idempotent replay (200)
        if ((status === 201 || status === 200) && body && body.status === 'success' && body.data && body.data.booking_code) {
            const tokenToSave = body.data.access_token || (existingWalletEntry ? existingWalletEntry.access_token : null);
            const enrichedRecord = {
                ...body.data,
                restaurant_id: (body.data.restaurant && (body.data.restaurant.slug || body.data.restaurant.id)) || canonicalSlug,
                restaurant_name: (body.data.restaurant && body.data.restaurant.name) || body.data.restaurant_name || currentRestaurant.name,
                category: [currentRestaurant.category, currentRestaurant.cuisine].filter(Boolean).join(' · '),
            };
            upsertReservationWalletEntry(enrichedRecord, tokenToSave, idempotencyKey);
            clearLogicalIdempotencyKey();

            const queryParts = [
                'code=' + encodeURIComponent(body.data.booking_code),
                'id=' + encodeURIComponent(canonicalSlug),
            ];
            if (getDetailAndExploreExtension() === '.php') {
                queryParts.push('runtime=php');
            }
            window.location.href = 'reservation-ticket.html?' + queryParts.join('&');
            return body.data;
        }

        // 2. Validation error or unavailable slot (422)
        if (status === 422) {
            setReservationSubmitLock(form, false);
            const currentEls = getReservationFormElements();
            const fieldMap = {
                date: currentEls.inputDate,
                time: currentEls.inputTime,
                guests: currentEls.inputGuests,
                name: currentEls.inputName,
                phone: currentEls.inputPhone,
                notes: currentEls.inputNotes,
            };

            let firstInvalidField = null;
            let firstErrorMsg = '';

            if (body && body.errors && typeof body.errors === 'object') {
                Object.keys(body.errors).forEach(field => {
                    const messages = Array.isArray(body.errors[field]) ? body.errors[field] : [String(body.errors[field] || '')];
                    const msg = messages.find(m => typeof m === 'string' && m.trim()) || '';
                    if (!msg) return;
                    if (!firstErrorMsg) firstErrorMsg = msg;
                    if (fieldMap[field]) {
                        showReservationFieldError(fieldMap[field], msg);
                        if (!firstInvalidField) firstInvalidField = fieldMap[field];
                    }
                });
            }

            const errCode = (body && typeof body.code === 'string' && body.code) ? body.code : 'VALIDATION_ERROR';
            const bannerMsg = (body && typeof body.message === 'string' && body.message.trim())
                ? body.message.trim()
                : (firstErrorMsg || 'Please review the highlighted reservation details and try again.');

            showReservationFormFeedback(form, bannerMsg, 'error', errCode);
            if (firstInvalidField && typeof firstInvalidField.focus === 'function') {
                firstInvalidField.focus();
            }
            return null;
        }

        // 3. Conflict / Idempotent replay / Payload mismatch / Duplicate active reservation (409)
        if (status === 409) {
            const errCode = (body && typeof body.code === 'string' && body.code) ? body.code : 'CONFLICT';
            const replayedBookingCode = (body && typeof body.booking_code === 'string' && body.booking_code.trim())
                ? body.booking_code.trim().toUpperCase()
                : '';

            if (errCode === 'IDEMPOTENCY_KEY_REPLAYED' && replayedBookingCode) {
                const walletMatch = getReservationWalletEntry(replayedBookingCode);
                if (walletMatch && isValidReservationAccessToken(walletMatch.access_token)) {
                    clearLogicalIdempotencyKey();
                    const queryParts = [
                        'code=' + encodeURIComponent(replayedBookingCode),
                        'id=' + encodeURIComponent(canonicalSlug),
                    ];
                    if (getDetailAndExploreExtension() === '.php') {
                        queryParts.push('runtime=php');
                    }
                    window.location.href = 'reservation-ticket.html?' + queryParts.join('&');
                    return walletMatch;
                }
                // Token was lost before reaching wallet: clear consumed key so a fresh submission is possible
                clearLogicalIdempotencyKey();
                setReservationSubmitLock(form, false);
                showReservationFormFeedback(
                    form,
                    `This reservation request was already processed under booking code ${replayedBookingCode}. Submit again if you need to generate a new reservation request.`,
                    'warning',
                    errCode
                );
                return null;
            }

            if (errCode === 'IDEMPOTENCY_KEY_PAYLOAD_MISMATCH') {
                clearLogicalIdempotencyKey();
            }

            setReservationSubmitLock(form, false);
            const conflictMsg = (body && typeof body.message === 'string' && body.message.trim())
                ? body.message.trim()
                : 'A conflicting reservation request already exists for this time slot.';
            showReservationFormFeedback(form, conflictMsg, 'error', errCode);
            return null;
        }

        // 4. Rate Limiting (429) — retain idempotencyKey for retry
        if (status === 429) {
            setReservationSubmitLock(form, false);
            const rateMsg = (body && typeof body.message === 'string' && body.message.trim())
                ? body.message.trim()
                : 'Too many reservation requests. Please wait before trying again.';
            showReservationFormFeedback(form, rateMsg, 'error', 'TOO_MANY_REQUESTS');
            return null;
        }

        // 5. Unexpected server error (5xx) — retain idempotencyKey for retry
        setReservationSubmitLock(form, false);
        showReservationFormFeedback(
            form,
            'The reservation service encountered an unexpected error. Your details are preserved — please try again.',
            'error',
            `HTTP_${status}`
        );
        return null;
    } catch (_) {
        // Network error or timeout — retain the same idempotencyKey so retrying reuses it
        setReservationSubmitLock(form, false);
        showReservationFormFeedback(
            form,
            'Unable to reach the reservation service. Your details are preserved — please check your connection and try again.',
            'error',
            'NETWORK_ERROR'
        );
        return null;
    }
}

function bindReservationFormHandlers(form) {
    if (!form) return;
    const els = getReservationFormElements();

    if (!form.dataset.resInputsBound) {
        form.dataset.resInputsBound = 'true';
        const trackInputs = [els.inputDate, els.inputTime, els.inputGuests, els.inputName, els.inputPhone, els.inputNotes];
        trackInputs.forEach(input => {
            if (!input) return;
            const handleSync = () => {
                const currentEls = getReservationFormElements();
                syncReservationInputsFromDom(currentEls);
                updateReservationSummaryUI(currentEls);
                if (input.classList.contains('is-error')) {
                    validateReservationField(input);
                }
            };
            input.addEventListener('input', handleSync);
            input.addEventListener('change', handleSync);
            input.addEventListener('blur', () => {
                validateReservationField(input);
            });
        });
    }

    if (!form.dataset.resSubmitBound) {
        form.dataset.resSubmitBound = 'true';

        if (typeof window !== 'undefined' && typeof window.addEventListener === 'function' && !form.dataset.resPageshowBound) {
            form.dataset.resPageshowBound = 'true';
            window.addEventListener('pageshow', () => {
                setReservationSubmitLock(form, false);
            });
        }

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            if (form.dataset.resSubmitting === 'true') return;

            const currentRestaurant = activeReservationRestaurant;
            if (!currentRestaurant || !hasReservationCapability(currentRestaurant)) {
                setReservationSubmitLock(form, false);
                return;
            }

            clearReservationFormFeedback(form);
            setReservationSubmitLock(form, true);

            const currentEls = getReservationFormElements();
            syncReservationInputsFromDom(currentEls);

            const fieldsToValidate = [
                currentEls.inputDate,
                currentEls.inputTime,
                currentEls.inputGuests,
                currentEls.inputName,
                currentEls.inputPhone,
                currentEls.inputNotes,
            ].filter(Boolean);

            let firstInvalid = null;
            fieldsToValidate.forEach(input => {
                const ok = validateReservationField(input);
                if (!ok && !firstInvalid) {
                    firstInvalid = input;
                }
            });

            if (firstInvalid) {
                setReservationSubmitLock(form, false);
                if (typeof firstInvalid.focus === 'function') firstInvalid.focus();
                return;
            }

            updateReservationSummaryUI(currentEls);

            const payload = {
                date: reservationLocalInputState.date.trim(),
                time: reservationLocalInputState.time.trim(),
                guests: reservationLocalInputState.guests.trim(),
                name: reservationLocalInputState.name.trim(),
                phone: reservationLocalInputState.phone.trim(),
                notes: reservationLocalInputState.notes.trim(),
            };

            submitReservationToApi(form, currentRestaurant, payload);
        });
    }
}

function scheduleReservationCatalogReconciliation() {
    const readyPromise = getCatalogReady();
    if (!readyPromise || typeof readyPromise.then !== 'function') return;
    if (boundReservationCatalogPromises && boundReservationCatalogPromises.has(readyPromise)) return;
    if (boundReservationCatalogPromises) boundReservationCatalogPromises.add(readyPromise);
    readyPromise.then(() => {
        reconcileReservationAfterHydration();
    });
}

async function reconcileReservationAfterHydration() {
    const reservationFlow = $('.reservation-flow');
    if (!reservationFlow) return null;
    const form = $('.reservation-form');
    if (!form) return null;

    const params = new URLSearchParams(window.location.search);
    const paramId = params.get('id') || params.get('restaurant');
    const cleanId = paramId ? paramId.trim() : '';

    if (!cleanId) {
        activeReservationRestaurant = null;
        renderReservationStatusNotice('not-found');
        return null;
    }

    const result = await resolveRestaurantWithCatalogFallback(cleanId, reservationAbortRef);
    if (result.state === 'aborted') return undefined;

    if (result.state === 'resolved' && result.restaurant) {
        if (!hasReservationCapability(result.restaurant)) {
            activeReservationRestaurant = result.restaurant;
            renderReservationStatusNotice('unavailable', result.restaurant);
            return result.restaurant;
        }
        applyActiveReservationRestaurant(result.restaurant, form);
        bindReservationFormHandlers(form);
        return result.restaurant;
    }

    activeReservationRestaurant = null;
    if (result.state === 'unavailable') {
        renderReservationStatusNotice('service-unavailable');
    } else {
        renderReservationStatusNotice('not-found');
    }
    return null;
}

function initReservation() {
    const reservationFlow = $('.reservation-flow');
    if (!reservationFlow) return;

    const form = $('.reservation-form');
    if (!form) return;

    const params = new URLSearchParams(window.location.search);
    const paramId = params.get('id') || params.get('restaurant');
    const cleanId = paramId ? paramId.trim() : '';

    if (!cleanId) {
        activeReservationRestaurant = null;
        renderReservationStatusNotice('not-found');
        return;
    }

    const catalogStatus = getCatalogStatus();
    const syncRestaurant = getRestaurantById(cleanId);

    if (syncRestaurant) {
        if (hasReservationCapability(syncRestaurant)) {
            applyActiveReservationRestaurant(syncRestaurant, form);
            bindReservationFormHandlers(form);
        } else {
            activeReservationRestaurant = syncRestaurant;
            renderReservationStatusNotice('unavailable', syncRestaurant);
        }
        if (catalogStatus === 'initial' || catalogStatus === 'loading') {
            scheduleReservationCatalogReconciliation();
        } else if (getCatalogSource() === 'laravel' && catalogStatus === 'ready') {
            reconcileReservationAfterHydration();
        }
        return;
    }

    if (catalogStatus === 'initial' || catalogStatus === 'loading') {
        renderReservationStatusNotice('loading');
        scheduleReservationCatalogReconciliation();
        return;
    }

    reconcileReservationAfterHydration();
}

// ==========================================
// Reservation Ticket (M3.3C5 Step 03 — Live API Retrieval, Guest Lookup & Cancellation)
// ==========================================

function formatReservationStatusDetailText(reservation) {
    if (!reservation || typeof reservation !== 'object') return '';
    const status = typeof reservation.status === 'string' ? reservation.status.trim().toLowerCase() : 'pending';
    const note = typeof reservation.status_note === 'string' ? reservation.status_note.trim() : '';
    const reason = typeof reservation.cancellation_reason === 'string' ? reservation.cancellation_reason.trim() : '';
    const actor = typeof reservation.cancelled_by === 'string' ? reservation.cancelled_by.trim().toLowerCase() : '';

    if (status === 'cancelled') {
        const actorLabel = actor === 'staff'
            ? 'cancelled by restaurant staff'
            : (actor === 'admin' ? 'cancelled by administrator' : 'cancelled by guest');
        if (reason) {
            return `Reason: ${reason} (${actorLabel})`;
        }
        if (note) {
            return `Note: ${note} (${actorLabel})`;
        }
        return actorLabel.charAt(0).toUpperCase() + actorLabel.slice(1);
    }

    if (status === 'rejected') {
        return reason || note || '';
    }

    return note;
}

function getReservationStatusPresentation(rawStatus) {
    const status = typeof rawStatus === 'string' ? rawStatus.trim().toLowerCase() : 'pending';
    switch (status) {
        case 'confirmed':
            return {
                status: 'confirmed',
                badgeLabel: 'CONFIRMED',
                badgeClass: 'status-confirmed text-xs sm:text-sm font-bold uppercase tracking-wider text-green',
                dashboardBadgeLabel: 'Confirmed',
                dashboardBadgeClass: 'badge badge-success',
                heading: 'Reservation Confirmed',
                headingClass: 'text-3xl sm:text-4xl font-bold tracking-tight text-green leading-tight mb-2',
                subtitle: 'Your table reservation is confirmed by the restaurant. Present your booking code when you arrive.',
                caption: 'CONFIRMED RESERVATION REFERENCE',
                noticeTitle: 'Arrival Instructions',
                noticeBody: 'Present this booking code to the restaurant host upon arrival. Please arrive within 15 minutes of your scheduled reservation time.',
                canGuestCancel: false,
                isUpcomingActive: true,
            };
        case 'cancelled':
            return {
                status: 'cancelled',
                badgeLabel: 'CANCELLED',
                badgeClass: 'status-cancelled text-xs sm:text-sm font-bold uppercase tracking-wider text-terracotta',
                dashboardBadgeLabel: 'Cancelled',
                dashboardBadgeClass: 'badge badge-neutral',
                heading: 'Reservation Cancelled',
                headingClass: 'text-3xl sm:text-4xl font-bold tracking-tight text-dark leading-tight mb-2',
                subtitle: 'This reservation has been cancelled and is no longer active.',
                caption: 'CANCELLED BOOKING REFERENCE',
                noticeTitle: 'Cancellation Recorded',
                noticeBody: 'This reservation was cancelled. To book another table, visit the restaurant page and submit a new request.',
                canGuestCancel: false,
                isUpcomingActive: false,
            };
        case 'rejected':
            return {
                status: 'rejected',
                badgeLabel: 'DECLINED',
                badgeClass: 'status-rejected text-xs sm:text-sm font-bold uppercase tracking-wider text-terracotta',
                dashboardBadgeLabel: 'Declined',
                dashboardBadgeClass: 'badge badge-neutral',
                heading: 'Reservation Declined',
                headingClass: 'text-3xl sm:text-4xl font-bold tracking-tight text-dark leading-tight mb-2',
                subtitle: 'The restaurant was unable to accommodate this reservation request.',
                caption: 'DECLINED BOOKING REFERENCE',
                noticeTitle: 'Request Declined',
                noticeBody: 'Please explore another time slot or contact the restaurant directly for availability.',
                canGuestCancel: false,
                isUpcomingActive: false,
            };
        case 'completed':
            return {
                status: 'completed',
                badgeLabel: 'COMPLETED',
                badgeClass: 'status-completed text-xs sm:text-sm font-bold uppercase tracking-wider text-green',
                dashboardBadgeLabel: 'Completed',
                dashboardBadgeClass: 'badge badge-success',
                heading: 'Reservation Completed',
                headingClass: 'text-3xl sm:text-4xl font-bold tracking-tight text-green leading-tight mb-2',
                subtitle: 'Thank you for dining through BiteMap. This reservation has been completed.',
                caption: 'COMPLETED BOOKING REFERENCE',
                noticeTitle: 'Visit Completed',
                noticeBody: 'This reservation is part of your completed dining history.',
                canGuestCancel: false,
                isUpcomingActive: false,
            };
        case 'no_show':
            return {
                status: 'no_show',
                badgeLabel: 'NO-SHOW',
                badgeClass: 'status-noshow text-xs sm:text-sm font-bold uppercase tracking-wider text-dark/65',
                dashboardBadgeLabel: 'No-Show',
                dashboardBadgeClass: 'badge badge-neutral',
                heading: 'Reservation Expired (No-Show)',
                headingClass: 'text-3xl sm:text-4xl font-bold tracking-tight text-dark leading-tight mb-2',
                subtitle: 'This reservation window has passed and was recorded as a no-show.',
                caption: 'EXPIRED BOOKING REFERENCE',
                noticeTitle: 'Reservation Window Passed',
                noticeBody: 'This reservation is no longer active.',
                canGuestCancel: false,
                isUpcomingActive: false,
            };
        case 'pending':
        default:
            return {
                status: 'pending',
                badgeLabel: 'PENDING CONFIRMATION',
                badgeClass: 'status-pending text-xs sm:text-sm font-bold uppercase tracking-wider text-terracotta',
                dashboardBadgeLabel: 'Pending Confirmation',
                dashboardBadgeClass: 'badge badge-primary',
                heading: 'Reservation Request Submitted',
                headingClass: 'text-3xl sm:text-4xl font-bold tracking-tight text-green leading-tight mb-2',
                subtitle: 'Your booking request has been saved and is awaiting restaurant confirmation.',
                caption: 'AWAITING RESTAURANT CONFIRMATION',
                noticeTitle: 'Pending Restaurant Review',
                noticeBody: 'Your reservation request is currently pending confirmation from the restaurant. You can cancel this pending request anytime from this ticket or your dashboard.',
                canGuestCancel: true,
                isUpcomingActive: true,
            };
    }
}

function setTicketNavigationExtensions() {
    const navExt = getDetailAndExploreExtension();
    const fallbackExplore = document.querySelector('[data-detail="ticket-fallback"] a[href^="explore."]');
    if (fallbackExplore) fallbackExplore.setAttribute('href', `explore${navExt}`);
    const actionsExplore = document.querySelector('[data-detail="ticket-content"] a[href^="explore."]');
    if (actionsExplore) actionsExplore.setAttribute('href', `explore${navExt}`);
}

function removeTicketLoadingNotice() {
    const existing = document.querySelector('.ticket-loading');
    if (existing) existing.remove();
}

function showTicketLoadingState() {
    const fallbackEl = document.querySelector('[data-detail="ticket-fallback"]');
    const ticketContent = document.querySelector('[data-detail="ticket-content"]');
    if (fallbackEl) {
        fallbackEl.style.display = 'none';
        fallbackEl.setAttribute('aria-hidden', 'true');
    }
    if (ticketContent) {
        ticketContent.style.display = 'none';
        ticketContent.setAttribute('aria-hidden', 'true');
    }

    const layout = document.querySelector('.ticket-layout');
    if (!layout) return;
    let loadingEl = layout.querySelector('.ticket-loading');
    if (!loadingEl) {
        loadingEl = document.createElement('div');
        loadingEl.className = 'ticket-loading flex flex-col items-center justify-center text-center py-8 px-4 gap-3 max-w-[540px] mx-auto';
        loadingEl.setAttribute('role', 'status');

        const h1 = document.createElement('h1');
        h1.className = 'text-2xl sm:text-3xl font-bold tracking-tight text-dark';
        h1.textContent = 'Loading reservation ticket…';

        const p = document.createElement('p');
        p.className = 'text-lead text-muted text-base text-dark/65';
        p.textContent = 'Verifying your reservation with the BiteMap server.';

        loadingEl.appendChild(h1);
        loadingEl.appendChild(p);
        layout.prepend(loadingEl);
    }
    document.title = 'Loading Reservation Ticket… – BiteMap';
}

function showTicketFallbackNotice(titleText, descText, prefillBookingCode = '') {
    removeTicketLoadingNotice();
    const fallbackEl = document.querySelector('[data-detail="ticket-fallback"]');
    const ticketContent = document.querySelector('[data-detail="ticket-content"]');
    if (ticketContent) {
        ticketContent.style.display = 'none';
        ticketContent.setAttribute('aria-hidden', 'true');
    }
    if (fallbackEl) {
        fallbackEl.style.display = '';
        fallbackEl.removeAttribute('aria-hidden');
        const h1 = fallbackEl.querySelector('h1');
        const p = fallbackEl.querySelector('p');
        if (h1 && titleText) h1.textContent = titleText;
        if (p && descText) p.textContent = descText;
        const codeInput = fallbackEl.querySelector('#ticket-lookup-code');
        if (codeInput && prefillBookingCode && !codeInput.value) {
            codeInput.value = prefillBookingCode;
        }
    }
    setTicketNavigationExtensions();
    document.title = 'Reservation Ticket — BiteMap';
}

function showTicketActionFeedback(message, kind = 'info') {
    const feedbackEl = document.querySelector('[data-detail="ticket-action-feedback"]');
    if (!feedbackEl) return;
    if (!message) {
        feedbackEl.textContent = '';
        feedbackEl.style.display = 'none';
        feedbackEl.removeAttribute('data-feedback-kind');
        return;
    }
    feedbackEl.textContent = message;
    feedbackEl.setAttribute('data-feedback-kind', kind);
    feedbackEl.style.display = '';
}

async function fetchReservationByCodeFromApi(bookingCode, accessToken, signal = null) {
    const cleanCode = typeof bookingCode === 'string' ? bookingCode.trim().toUpperCase() : '';
    const cleanToken = typeof accessToken === 'string' ? accessToken.trim() : '';
    if (!isValidPublicBookingCode(cleanCode) || !isValidReservationAccessToken(cleanToken)) {
        return { status: 'invalid-credentials', httpStatus: 400, reservation: null, message: 'Please provide a valid booking code and access token.' };
    }
    if (typeof fetch !== 'function') {
        return { status: 'network-error', httpStatus: 0, reservation: null, message: 'Network client is unavailable.' };
    }

    try {
        const url = `${resolveReservationsApiUrl()}/${encodeURIComponent(cleanCode)}`;
        const fetchInit = {
            method: 'GET',
            headers: {
                Accept: 'application/json',
                'X-Reservation-Token': cleanToken,
            },
        };
        if (signal) fetchInit.signal = signal;

        const response = await fetch(url, fetchInit);
        if (signal && signal.aborted) {
            return { status: 'aborted', httpStatus: 0, reservation: null, message: '' };
        }
        if (!response) {
            return { status: 'network-error', httpStatus: 0, reservation: null, message: 'No response from reservation service.' };
        }

        let body = null;
        try {
            body = await response.json();
        } catch (_) {
            body = null;
        }
        if (signal && signal.aborted) {
            return { status: 'aborted', httpStatus: 0, reservation: null, message: '' };
        }

        if (response.status === 200 && body && body.status === 'success' && body.data) {
            return { status: 'found', httpStatus: 200, reservation: body.data, message: body.message || '' };
        }
        if (response.status === 404) {
            return {
                status: 'not-found',
                httpStatus: 404,
                reservation: null,
                message: (body && body.message) || 'Reservation not found or access credentials are invalid.',
            };
        }
        if (response.status === 429) {
            return {
                status: 'rate-limited',
                httpStatus: 429,
                reservation: null,
                message: (body && body.message) || 'Too many reservation requests. Please wait before trying again.',
            };
        }
        return {
            status: 'server-error',
            httpStatus: response.status,
            reservation: null,
            message: (body && body.message) || 'Unable to verify reservation ticket at this time.',
        };
    } catch (err) {
        if (err && err.name === 'AbortError') {
            return { status: 'aborted', httpStatus: 0, reservation: null, message: '' };
        }
        return {
            status: 'network-error',
            httpStatus: 0,
            reservation: null,
            message: 'Unable to reach the reservation service. Please check your connection and try again.',
        };
    }
}

async function cancelReservationViaApi(bookingCode, accessToken, reason = null) {
    const cleanCode = typeof bookingCode === 'string' ? bookingCode.trim().toUpperCase() : '';
    const cleanToken = typeof accessToken === 'string' ? accessToken.trim() : '';
    if (!isValidPublicBookingCode(cleanCode) || !isValidReservationAccessToken(cleanToken)) {
        return { status: 'invalid-credentials', httpStatus: 404, reservation: null, message: 'Missing or invalid access token for cancellation.' };
    }
    if (typeof fetch !== 'function') {
        return { status: 'network-error', httpStatus: 0, reservation: null, message: 'Network client is unavailable.' };
    }

    try {
        const url = `${resolveReservationsApiUrl()}/${encodeURIComponent(cleanCode)}/cancel`;
        const payload = {};
        if (typeof reason === 'string' && reason.trim()) {
            payload.reason = reason.trim().slice(0, 255);
        }

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                'X-Reservation-Token': cleanToken,
            },
            body: JSON.stringify(payload),
        });

        if (!response) {
            return { status: 'network-error', httpStatus: 0, reservation: null, message: 'No response from reservation service.' };
        }

        let body = null;
        try {
            body = await response.json();
        } catch (_) {
            body = null;
        }

        if (response.status === 200 && body && body.status === 'success' && body.data) {
            upsertReservationWalletEntry(body.data, cleanToken);
            return {
                status: 'cancelled',
                httpStatus: 200,
                reservation: body.data,
                message: body.message || 'Reservation cancelled successfully.',
            };
        }
        if (response.status === 409) {
            if (body && body.data) {
                upsertReservationWalletEntry(body.data, cleanToken);
            }
            return {
                status: 'rejected-transition',
                httpStatus: 409,
                reservation: (body && body.data) || null,
                message: (body && body.message) || 'This reservation can no longer be cancelled.',
            };
        }
        if (response.status === 404) {
            return {
                status: 'not-found',
                httpStatus: 404,
                reservation: null,
                message: (body && body.message) || 'Reservation not found or access token is invalid.',
            };
        }
        if (response.status === 429) {
            return {
                status: 'rate-limited',
                httpStatus: 429,
                reservation: null,
                message: (body && body.message) || 'Too many cancellation requests. Please wait before trying again.',
            };
        }
        return {
            status: 'server-error',
            httpStatus: response.status,
            reservation: null,
            message: (body && body.message) || 'Unable to cancel reservation right now. Please try again.',
        };
    } catch (_) {
        return {
            status: 'network-error',
            httpStatus: 0,
            reservation: null,
            message: 'Network error while attempting to cancel reservation. Please try again.',
        };
    }
}

function renderVerifiedReservationTicket(reservation, accessToken) {
    removeTicketLoadingNotice();
    const fallbackEl = document.querySelector('[data-detail="ticket-fallback"]');
    const ticketContent = document.querySelector('[data-detail="ticket-content"]');
    if (fallbackEl) {
        fallbackEl.style.display = 'none';
        fallbackEl.setAttribute('aria-hidden', 'true');
    }
    if (ticketContent) {
        ticketContent.style.display = '';
        ticketContent.removeAttribute('aria-hidden');
    }

    const pres = getReservationStatusPresentation(reservation.status);
    const restObj = (reservation.restaurant && typeof reservation.restaurant === 'object') ? reservation.restaurant : null;
    const restSlug = (restObj && (restObj.slug || restObj.id)) || reservation.restaurant_id || '';
    const catalogRest = restSlug ? getRestaurantById(restSlug) : null;
    const displayRestName = (restObj && restObj.name) || reservation.restaurant_name || (catalogRest && catalogRest.name) || 'Restaurant';
    const catParts = [];
    if (restObj && restObj.category) catParts.push(restObj.category);
    else if (catalogRest && catalogRest.category) catParts.push(catalogRest.category);
    if (restObj && restObj.cuisine) catParts.push(restObj.cuisine);
    else if (catalogRest && catalogRest.cuisine) catParts.push(catalogRest.cuisine);
    const displayCategory = catParts.filter(Boolean).join(' · ') || reservation.category || '—';

    const headingEl = document.querySelector('[data-detail="ticket-heading"]') || document.getElementById('ticket-heading');
    const subtitleEl = document.querySelector('[data-detail="ticket-subtitle"]');
    const statusBadgeEl = document.querySelector('[data-detail="ticket-status"]');
    const ticketName = document.querySelector('[data-detail="ticket-restaurant-name"]') || $('.ticket-restaurant h3') || $('.ticket-restaurant h2');
    const ticketCategory = document.querySelector('[data-detail="ticket-restaurant-category"]') || $('.ticket-restaurant p');
    const ticketCodeEl = document.querySelector('[data-detail="ticket-booking-code"]');
    const ticketCodeBoxEl = document.querySelector('[data-detail="ticket-code-box"]');
    const qrCaptionEl = document.querySelector('[data-detail="qr-demo-notice"]');
    const noticeTitleEl = document.querySelector('[data-detail="ticket-notice-title"]');
    const noticeBodyEl = document.querySelector('[data-detail="ticket-notice-body"]');
    const ticketDate = document.querySelector('[data-detail="ticket-date"]');
    const ticketTime = document.querySelector('[data-detail="ticket-time"]');
    const ticketGuests = document.querySelector('[data-detail="ticket-guests"]');
    const ticketGuestItem = document.querySelector('[data-detail="ticket-guest-item"]');
    const ticketGuestName = document.querySelector('[data-detail="ticket-guest-name"]');
    const ticketNotesItem = document.querySelector('[data-detail="ticket-notes-item"]');
    const ticketNotes = document.querySelector('[data-detail="ticket-notes"]');
    const ticketCancelItem = document.querySelector('[data-detail="ticket-cancel-item"]');
    const ticketCancelInfo = document.querySelector('[data-detail="ticket-cancel-info"]');
    const viewRestaurantBtn = document.querySelector('[data-detail="ticket-view-restaurant"]') || $('.ticket-actions a.btn-primary');
    const cancelBtn = document.querySelector('[data-detail="ticket-cancel-btn"]');

    if (headingEl) {
        headingEl.className = pres.headingClass;
        headingEl.textContent = pres.heading;
    }
    if (subtitleEl) subtitleEl.textContent = pres.subtitle;
    if (statusBadgeEl) {
        statusBadgeEl.className = pres.badgeClass;
        statusBadgeEl.textContent = pres.badgeLabel;
    }
    if (ticketName) ticketName.textContent = displayRestName;
    if (ticketCategory) ticketCategory.textContent = displayCategory;
    if (ticketCodeEl) ticketCodeEl.textContent = reservation.booking_code || '—';
    if (ticketCodeBoxEl) ticketCodeBoxEl.textContent = reservation.booking_code || 'BM-RESERVATION';
    if (qrCaptionEl) qrCaptionEl.textContent = pres.caption;
    if (noticeTitleEl) noticeTitleEl.textContent = pres.noticeTitle;
    if (noticeBodyEl) noticeBodyEl.textContent = pres.noticeBody;

    const cleanDate = typeof reservation.date === 'string' ? reservation.date.trim() : '';
    const cleanTime = typeof reservation.time === 'string' ? reservation.time.trim() : '';
    const cleanGuests = typeof reservation.guests === 'string' || typeof reservation.guests === 'number'
        ? String(reservation.guests).trim()
        : '';
    const cleanGuestName = typeof reservation.name === 'string' ? reservation.name.trim() : '';
    const cleanNotes = typeof reservation.notes === 'string' ? reservation.notes.trim() : '';

    if (ticketDate) ticketDate.textContent = cleanDate ? formatReservationDateDisplay(cleanDate) : '—';
    if (ticketTime) ticketTime.textContent = cleanTime || '—';
    if (ticketGuests) {
        ticketGuests.textContent = cleanGuests ? (cleanGuests === '1' ? '1 Guest' : `${cleanGuests} Guests`) : '—';
    }
    if (ticketGuestName && ticketGuestItem) {
        if (cleanGuestName) {
            ticketGuestName.textContent = cleanGuestName;
            ticketGuestItem.style.display = '';
        } else {
            ticketGuestName.textContent = '—';
            ticketGuestItem.style.display = 'none';
        }
    }
    if (ticketNotes && ticketNotesItem) {
        if (cleanNotes) {
            ticketNotes.textContent = cleanNotes;
            ticketNotesItem.style.display = '';
        } else {
            ticketNotes.textContent = '—';
            ticketNotesItem.style.display = 'none';
        }
    }
    if (ticketCancelInfo && ticketCancelItem) {
        const ticketStatusDetailLabel = ticketCancelItem.querySelector('[data-detail="ticket-status-detail-label"]');
        const detailText = formatReservationStatusDetailText(reservation);
        if (detailText) {
            if (ticketStatusDetailLabel) {
                ticketStatusDetailLabel.textContent = pres.status === 'cancelled'
                    ? 'Cancellation'
                    : (pres.status === 'rejected' ? 'Decline Reason' : 'Restaurant Note');
            }
            ticketCancelInfo.textContent = detailText;
            ticketCancelItem.style.display = '';
        } else {
            ticketCancelInfo.textContent = '—';
            ticketCancelItem.style.display = 'none';
        }
    }

    const navExt = getDetailAndExploreExtension();
    if (viewRestaurantBtn) {
        if (restSlug) {
            viewRestaurantBtn.setAttribute('href', `restaurant${navExt}?id=${encodeURIComponent(restSlug)}`);
            viewRestaurantBtn.style.display = '';
        } else {
            viewRestaurantBtn.setAttribute('href', `explore${navExt}`);
        }
    }
    setTicketNavigationExtensions();

    if (reservation && typeof reservation.booking_code === 'string' && isValidReservationAccessToken(accessToken)) {
        const cleanCode = reservation.booking_code.trim().toUpperCase();
        const cleanTok = accessToken.trim();
        if (isValidPublicBookingCode(cleanCode)) {
            lastVerifiedTicketState = {
                bookingCode: cleanCode,
                accessToken: cleanTok,
                reservation,
            };
            lastTicketCandidateKey = `${cleanCode}:${cleanTok}`;
        }
    }

    if (cancelBtn) {
        if (pres.canGuestCancel && isValidReservationAccessToken(accessToken)) {
            cancelBtn.style.display = '';
            cancelBtn.disabled = false;
            cancelBtn.removeAttribute('aria-disabled');
            cancelBtn.textContent = 'Cancel Reservation';
            cancelBtn.onclick = async (e) => {
                e.preventDefault();
                if (cancelBtn.disabled || ticketCancelInFlight) return;
                ticketCancelInFlight = true;
                const cancelSeq = ++ticketRequestSeq;
                if (ticketAbortRef.controller && typeof ticketAbortRef.controller.abort === 'function') {
                    ticketAbortRef.controller.abort();
                }
                cancelBtn.disabled = true;
                cancelBtn.setAttribute('aria-disabled', 'true');
                cancelBtn.textContent = 'Cancelling…';
                showTicketActionFeedback('', 'info');

                const outcome = await cancelReservationViaApi(reservation.booking_code, accessToken);
                ticketCancelInFlight = false;
                if (cancelSeq !== ticketRequestSeq) return;
                if (outcome.status === 'cancelled' && outcome.reservation) {
                    renderVerifiedReservationTicket(outcome.reservation, accessToken);
                    showTicketActionFeedback(outcome.message || 'Reservation cancelled successfully.', 'success');
                } else if (outcome.status === 'rejected-transition') {
                    if (outcome.reservation) {
                        renderVerifiedReservationTicket(outcome.reservation, accessToken);
                    } else {
                        cancelBtn.style.display = 'none';
                    }
                    showTicketActionFeedback(outcome.message, 'error');
                } else {
                    cancelBtn.disabled = false;
                    cancelBtn.removeAttribute('aria-disabled');
                    cancelBtn.textContent = 'Cancel Reservation';
                    showTicketActionFeedback(outcome.message, 'error');
                }
            };
        } else {
            cancelBtn.style.display = 'none';
            cancelBtn.onclick = null;
        }
    }

    document.title = `Reservation Ticket – ${displayRestName} – BiteMap`;
    return reservation;
}

function syncTicketRestaurantMetadataWithCatalog(reservation) {
    if (!reservation || typeof reservation !== 'object') return;
    const restObj = (reservation.restaurant && typeof reservation.restaurant === 'object') ? reservation.restaurant : null;
    const restSlug = (restObj && (restObj.slug || restObj.id)) || reservation.restaurant_id || '';
    const catalogRest = restSlug ? getRestaurantById(restSlug) : null;
    const displayRestName = (restObj && restObj.name) || reservation.restaurant_name || (catalogRest && catalogRest.name) || 'Restaurant';
    const catParts = [];
    if (restObj && restObj.category) catParts.push(restObj.category);
    else if (catalogRest && catalogRest.category) catParts.push(catalogRest.category);
    if (restObj && restObj.cuisine) catParts.push(restObj.cuisine);
    else if (catalogRest && catalogRest.cuisine) catParts.push(catalogRest.cuisine);
    const displayCategory = catParts.filter(Boolean).join(' · ') || reservation.category || '—';

    const ticketName = document.querySelector('[data-detail="ticket-restaurant-name"]') || $('.ticket-restaurant h3') || $('.ticket-restaurant h2');
    const ticketCategory = document.querySelector('[data-detail="ticket-restaurant-category"]') || $('.ticket-restaurant p');
    const viewRestaurantBtn = document.querySelector('[data-detail="ticket-view-restaurant"]') || $('.ticket-actions a.btn-primary');

    if (ticketName) ticketName.textContent = displayRestName;
    if (ticketCategory) ticketCategory.textContent = displayCategory;

    const navExt = getDetailAndExploreExtension();
    if (viewRestaurantBtn) {
        if (restSlug) {
            viewRestaurantBtn.setAttribute('href', `restaurant${navExt}?id=${encodeURIComponent(restSlug)}`);
            viewRestaurantBtn.style.display = '';
        } else {
            viewRestaurantBtn.setAttribute('href', `explore${navExt}`);
        }
    }
    setTicketNavigationExtensions();
    document.title = `Reservation Ticket – ${displayRestName} – BiteMap`;
}

function bindTicketCredentialLookupForm() {
    const lookupForm = document.querySelector('[data-detail="ticket-lookup-form"]');
    if (!lookupForm || lookupForm.dataset.lookupBound) return;
    lookupForm.dataset.lookupBound = 'true';

    const codeInput = lookupForm.querySelector('#ticket-lookup-code');
    const tokenInput = lookupForm.querySelector('#ticket-lookup-token');
    const feedbackEl = lookupForm.querySelector('[data-detail="ticket-lookup-feedback"]');
    const submitBtn = lookupForm.querySelector('button[type="submit"]');

    function showLookupFeedback(msg) {
        if (!feedbackEl) return;
        feedbackEl.textContent = msg;
        feedbackEl.style.display = msg ? '' : 'none';
    }

    lookupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (lookupForm.dataset.submitting === 'true') return;

        const rawCode = codeInput ? codeInput.value.trim().toUpperCase() : '';
        const rawToken = tokenInput ? tokenInput.value.trim() : '';

        // Immediately clear secret token input on submit for security hygiene
        if (tokenInput) {
            tokenInput.value = '';
        }

        if (!isValidPublicBookingCode(rawCode)) {
            showLookupFeedback('Please enter a valid booking code (for example: BM-261125-ABCDEF).');
            return;
        }
        if (!isValidReservationAccessToken(rawToken)) {
            showLookupFeedback('Please enter a valid private access token (at least 16 characters).');
            return;
        }

        showLookupFeedback('');
        lookupForm.dataset.submitting = 'true';
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Retrieving…';
        }

        const lookupSeq = ++ticketRequestSeq;
        if (ticketAbortRef.controller && typeof ticketAbortRef.controller.abort === 'function') {
            ticketAbortRef.controller.abort();
        }
        ticketAbortRef.controller = typeof AbortController === 'function' ? new AbortController() : null;
        const signal = ticketAbortRef.controller ? ticketAbortRef.controller.signal : null;

        const outcome = await fetchReservationByCodeFromApi(rawCode, rawToken, signal);
        delete lookupForm.dataset.submitting;
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Retrieve Ticket';
        }
        if (outcome.status === 'aborted' || lookupSeq !== ticketRequestSeq) {
            return;
        }

        if (outcome.status === 'found' && outcome.reservation) {
            upsertReservationWalletEntry(outcome.reservation, rawToken);
            showTicketActionFeedback('', 'info');
            renderVerifiedReservationTicket(outcome.reservation, rawToken);
        } else {
            showLookupFeedback(outcome.message || 'Reservation not found or access credentials are invalid.');
        }
    });
}

function scheduleTicketCatalogReconciliation() {
    const readyPromise = getCatalogReady();
    if (!readyPromise || typeof readyPromise.then !== 'function') return;
    if (boundTicketCatalogPromises && boundTicketCatalogPromises.has(readyPromise)) return;
    if (boundTicketCatalogPromises) boundTicketCatalogPromises.add(readyPromise);
    readyPromise.then(() => {
        reconcileTicketAfterHydration({ catalogHydrationOnly: true });
    });
}

function resolveCandidateTicketWalletEntry(params) {
    const rawCode = params.get('code') || params.get('booking_code') || '';
    const cleanCode = rawCode.trim().toUpperCase();
    if (cleanCode) {
        if (!isValidPublicBookingCode(cleanCode)) {
            return { bookingCode: cleanCode, walletEntry: null, isMalformedCode: true };
        }
        return {
            bookingCode: cleanCode,
            walletEntry: getReservationWalletEntry(cleanCode),
            isMalformedCode: false,
        };
    }

    const rawId = (params.get('id') || params.get('restaurant') || '').trim();
    const wallet = loadReservationWallet();

    if (rawId) {
        const resolvedRest = getRestaurantById(rawId);
        const canonicalId = resolvedRest ? resolvedRest.id : rawId;
        const matchForRest = wallet.find(entry => entry.restaurant_id === canonicalId || entry.restaurant_id === rawId);
        if (matchForRest) {
            return { bookingCode: matchForRest.booking_code, walletEntry: matchForRest, isMalformedCode: false };
        }
    }

    try {
        if (typeof window !== 'undefined' && window.sessionStorage) {
            const activeCode = (window.sessionStorage.getItem(RESERVATION_ACTIVE_CODE_STORAGE_KEY) || '').trim().toUpperCase();
            if (isValidPublicBookingCode(activeCode)) {
                const matchActive = getReservationWalletEntry(activeCode);
                if (matchActive && (!rawId || matchActive.restaurant_id === rawId)) {
                    return { bookingCode: activeCode, walletEntry: matchActive, isMalformedCode: false };
                }
            }
        }
    } catch (_) {}

    if (!rawId && wallet.length > 0) {
        return { bookingCode: wallet[0].booking_code, walletEntry: wallet[0], isMalformedCode: false };
    }

    return { bookingCode: '', walletEntry: null, isMalformedCode: false };
}

async function reconcileTicketAfterHydration(options = {}) {
    const catalogHydrationOnly = Boolean(options && options.catalogHydrationOnly);
    const forceRefresh = Boolean(options && options.forceRefresh);
    const fallbackEl = document.querySelector('[data-detail="ticket-fallback"]');
    const printBtn = $('.btn-print-ticket');
    const ticketName = document.querySelector('[data-detail="ticket-restaurant-name"]') || $('.ticket-restaurant h3') || $('.ticket-restaurant h2');
    if (!ticketName && !printBtn && !fallbackEl) return null;

    bindTicketCredentialLookupForm();

    const params = new URLSearchParams(window.location.search);
    const candidate = resolveCandidateTicketWalletEntry(params);

    if (candidate.isMalformedCode) {
        lastTicketCandidateKey = `malformed:${candidate.bookingCode}`;
        showTicketFallbackNotice(
            'Invalid Booking Code',
            'The booking code in this link is not valid. Please check your booking code and enter your credentials below.'
        );
        return null;
    }

    if (!candidate.bookingCode) {
        lastTicketCandidateKey = 'empty';
        showTicketFallbackNotice(
            'No Active Reservation',
            'Enter your booking code and private access token below to retrieve a reservation, or explore restaurants to submit a new request.'
        );
        return null;
    }

    if (!candidate.walletEntry || !isValidReservationAccessToken(candidate.walletEntry.access_token)) {
        lastTicketCandidateKey = `unauthenticated:${candidate.bookingCode}`;
        showTicketFallbackNotice(
            'Access Token Required',
            `Booking code ${candidate.bookingCode} requires its private access token to view or cancel. Enter your access token below.`,
            candidate.bookingCode
        );
        return null;
    }

    const candidateKey = `${candidate.bookingCode}:${candidate.walletEntry.access_token.trim()}`;

    if (catalogHydrationOnly && !forceRefresh && candidateKey === lastTicketCandidateKey && ticketRequestSeq > 0) {
        if (activeTicketRequestPromise) {
            const inflightResult = await activeTicketRequestPromise;
            if (lastVerifiedTicketState && lastVerifiedTicketState.bookingCode === candidate.bookingCode) {
                syncTicketRestaurantMetadataWithCatalog(lastVerifiedTicketState.reservation);
            }
            return inflightResult;
        }
        if (lastVerifiedTicketState && lastVerifiedTicketState.bookingCode === candidate.bookingCode) {
            syncTicketRestaurantMetadataWithCatalog(lastVerifiedTicketState.reservation);
            return lastVerifiedTicketState.reservation;
        }
        setTicketNavigationExtensions();
        return null;
    }

    const requestSeq = ++ticketRequestSeq;
    lastTicketCandidateKey = candidateKey;

    if (ticketAbortRef.controller && typeof ticketAbortRef.controller.abort === 'function') {
        ticketAbortRef.controller.abort();
    }
    ticketAbortRef.controller = typeof AbortController === 'function' ? new AbortController() : null;
    const signal = ticketAbortRef.controller ? ticketAbortRef.controller.signal : null;

    showTicketLoadingState();
    const requestPromise = (async () => {
        const outcome = await fetchReservationByCodeFromApi(
            candidate.bookingCode,
            candidate.walletEntry.access_token,
            signal
        );

        if (outcome.status === 'aborted' || requestSeq !== ticketRequestSeq) return undefined;

        if (outcome.status === 'found' && outcome.reservation) {
            upsertReservationWalletEntry(outcome.reservation, candidate.walletEntry.access_token);
            return renderVerifiedReservationTicket(outcome.reservation, candidate.walletEntry.access_token);
        }

        if (outcome.status === 'not-found') {
            showTicketFallbackNotice(
                'Reservation Not Found or Unauthorized',
                outcome.message || 'We could not verify this reservation with the stored access token. Enter valid credentials below.',
                candidate.bookingCode
            );
            return null;
        }

        if (outcome.status === 'rate-limited') {
            showTicketFallbackNotice(
                'Too Many Requests',
                outcome.message || 'Too many reservation requests. Please wait a moment and try again.',
                candidate.bookingCode
            );
            return null;
        }

        showTicketFallbackNotice(
            'Reservation Service Unavailable',
            outcome.message || 'We could not reach the reservation service right now. Your saved ticket credentials remain preserved in this browser.',
            candidate.bookingCode
        );
        return null;
    })();

    activeTicketRequestPromise = requestPromise;
    try {
        return await requestPromise;
    } finally {
        if (activeTicketRequestPromise === requestPromise) {
            activeTicketRequestPromise = null;
        }
    }
}

function initReservationTicket() {
    const fallbackEl = document.querySelector('[data-detail="ticket-fallback"]');
    const printBtn = $('.btn-print-ticket');
    const ticketName = document.querySelector('[data-detail="ticket-restaurant-name"]') || $('.ticket-restaurant h3') || $('.ticket-restaurant h2');

    if (!ticketName && !printBtn && !fallbackEl) return;

    if (printBtn) {
        if (!printBtn.getAttribute('aria-label')) {
            printBtn.setAttribute('aria-label', 'Print reservation ticket');
        }
        if (!printBtn.dataset.ticketBound) {
            printBtn.dataset.ticketBound = 'true';
            printBtn.addEventListener('click', (e) => {
                e.preventDefault();
                window.print();
            });
        }
    }

    bindTicketCredentialLookupForm();

    const refreshTicketBtn = document.querySelector('[data-detail="ticket-refresh-btn"]');
    if (refreshTicketBtn && !refreshTicketBtn.dataset.refreshBound) {
        refreshTicketBtn.dataset.refreshBound = 'true';
        refreshTicketBtn.addEventListener('click', (e) => {
            e.preventDefault();
            reconcileTicketAfterHydration({ forceRefresh: true });
        });
    }

    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function' && !window.__bitemapTicketPageshowBound) {
        window.__bitemapTicketPageshowBound = true;
        window.addEventListener('pageshow', (e) => {
            if (e && e.persisted) {
                reconcileTicketAfterHydration({ forceRefresh: true });
            }
        });
    }

    reconcileTicketAfterHydration();
    if (getCatalogStatus() === 'initial' || getCatalogStatus() === 'loading') {
        scheduleTicketCatalogReconciliation();
    }
}

// ==========================================
// Dashboard Reservation Integration (M3.3C5 Step 03 — Batch Lookup & Guest Cancellation)
// ==========================================

function scheduleDashboardCatalogReconciliation() {
    const readyPromise = getCatalogReady();
    if (!readyPromise || typeof readyPromise.then !== 'function') return;
    if (boundDashboardCatalogPromises && boundDashboardCatalogPromises.has(readyPromise)) return;
    if (boundDashboardCatalogPromises) boundDashboardCatalogPromises.add(readyPromise);
    readyPromise.then(() => {
        reconcileDashboardReservationPreview({ catalogHydrationOnly: true });
    });
}

function showDashboardReservationFeedback(message, kind = 'info') {
    const feedbackEl = document.querySelector('[data-detail="dashboard-reservation-feedback"]');
    if (!feedbackEl) return;
    if (!message) {
        feedbackEl.textContent = '';
        feedbackEl.style.display = 'none';
        feedbackEl.removeAttribute('data-feedback-kind');
        return;
    }
    feedbackEl.textContent = message;
    feedbackEl.setAttribute('data-feedback-kind', kind);
    feedbackEl.style.display = '';
}

function showDashboardWalletNotice(message, kind = 'info') {
    const noticeEl = document.querySelector('[data-detail="dashboard-wallet-notice"]');
    if (!noticeEl) return;
    if (!message) {
        noticeEl.textContent = '';
        noticeEl.style.display = 'none';
        noticeEl.removeAttribute('data-notice-kind');
        return;
    }
    noticeEl.textContent = message;
    noticeEl.setAttribute('data-notice-kind', kind);
    noticeEl.style.display = '';
}

function isReservationSchedulePast(reservation, now = new Date()) {
    const cleanDate = reservation && typeof reservation.date === 'string' ? reservation.date.trim() : '';
    if (!isValidReservationDateString(cleanDate)) return false;

    const todayWib = getJakartaTodayDateString(now);
    if (cleanDate < todayWib) return true;
    if (cleanDate > todayWib) return false;

    const cleanTime = reservation && typeof reservation.time === 'string' ? reservation.time.trim() : '';
    if (!isValidReservationTimeString(cleanTime)) return false;

    const parts = cleanTime.split(':');
    const slotMins = (Number(parts[0]) * 60) + Number(parts[1]);
    const { currentMins } = getJakartaDateParts(now);
    return slotMins < currentMins;
}

function classifyDashboardReservation(reservation, now = new Date()) {
    const pres = getReservationStatusPresentation(reservation && reservation.status);
    if (!pres.isUpcomingActive) {
        return 'history';
    }
    if (isReservationSchedulePast(reservation, now)) {
        return 'past-awaiting';
    }
    return 'upcoming';
}

function extractDashboardReservationDisplayMeta(reservation) {
    const restObj = (reservation && reservation.restaurant && typeof reservation.restaurant === 'object') ? reservation.restaurant : null;
    const restSlug = (restObj && (restObj.slug || restObj.id)) || (reservation && reservation.restaurant_id) || '';
    const catalogRest = restSlug ? getRestaurantById(restSlug) : null;
    const displayName = (restObj && restObj.name) || (catalogRest && catalogRest.name) || (reservation && reservation.restaurant_name) || restSlug || 'Restaurant';
    const catParts = [];
    if (restObj && restObj.category) catParts.push(restObj.category);
    else if (catalogRest && catalogRest.category) catParts.push(catalogRest.category);
    if (restObj && restObj.cuisine) catParts.push(restObj.cuisine);
    else if (catalogRest && catalogRest.cuisine) catParts.push(catalogRest.cuisine);
    const displayCategory = catParts.filter(Boolean).join(' · ') || (reservation && reservation.category) || '—';

    const cleanDate = reservation && typeof reservation.date === 'string' ? reservation.date.trim() : '';
    const cleanTime = reservation && typeof reservation.time === 'string' ? reservation.time.trim() : '';
    const cleanGuests = reservation && (typeof reservation.guests === 'string' || typeof reservation.guests === 'number')
        ? String(reservation.guests).trim()
        : '';
    const formattedDate = isValidReservationDateString(cleanDate) ? formatReservationDateDisplay(cleanDate) : (cleanDate || '—');
    const guestsLabel = cleanGuests ? (cleanGuests === '1' ? '1 Guest' : `${cleanGuests} Guests`) : '—';

    return { restSlug, displayName, displayCategory, cleanTime, formattedDate, guestsLabel };
}

function buildDashboardTicketLink(bookingCode, restSlug, className) {
    const ticketParams = new URLSearchParams({ code: bookingCode });
    if (restSlug) ticketParams.set('id', restSlug);
    if (getDetailAndExploreExtension() === '.php') {
        ticketParams.set('runtime', 'php');
    }
    const ticketLink = document.createElement('a');
    ticketLink.setAttribute('href', `reservation-ticket.html?${ticketParams.toString()}`);
    ticketLink.className = className;
    ticketLink.textContent = 'View Ticket';
    return ticketLink;
}

function buildDashboardCancelButton(reservation, accessToken, className) {
    const cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.className = className;
    cancelBtn.setAttribute('data-action', 'cancel-reservation');
    cancelBtn.setAttribute('data-booking-code', reservation.booking_code);
    cancelBtn.textContent = 'Cancel Reservation';
    cancelBtn.addEventListener('click', async () => {
        if (cancelBtn.disabled) return;
        ++dashboardLookupSeq;
        if (dashboardAbortRef.controller && typeof dashboardAbortRef.controller.abort === 'function') {
            dashboardAbortRef.controller.abort();
        }
        cancelBtn.disabled = true;
        cancelBtn.setAttribute('aria-disabled', 'true');
        cancelBtn.textContent = 'Cancelling…';
        showDashboardReservationFeedback('', 'info');

        const outcome = await cancelReservationViaApi(reservation.booking_code, accessToken);
        if (outcome.status === 'cancelled') {
            showDashboardReservationFeedback(outcome.message || 'Reservation cancelled successfully.', 'success');
            await reconcileDashboardReservationPreview();
        } else if (outcome.status === 'rejected-transition') {
            showDashboardReservationFeedback(outcome.message, 'error');
            await reconcileDashboardReservationPreview();
        } else {
            cancelBtn.disabled = false;
            cancelBtn.removeAttribute('aria-disabled');
            cancelBtn.textContent = 'Cancel Reservation';
            showDashboardReservationFeedback(outcome.message, 'error');
        }
    });
    return cancelBtn;
}

async function lookupReservationsBatchFromApi(walletEntries, signal = null) {
    const entries = Array.isArray(walletEntries) ? walletEntries.slice(0, MAX_RESERVATION_WALLET_ENTRIES) : [];
    const credentials = entries
        .filter(e => e && isValidPublicBookingCode(e.booking_code) && isValidReservationAccessToken(e.access_token))
        .map(e => ({
            booking_code: e.booking_code,
            access_token: e.access_token,
        }));

    if (credentials.length === 0) {
        return { status: 'empty', httpStatus: 200, reservations: [], message: '' };
    }
    if (typeof fetch !== 'function') {
        return { status: 'network-error', httpStatus: 0, reservations: [], message: 'Network client is unavailable.' };
    }

    try {
        const url = `${resolveReservationsApiUrl()}/lookup`;
        const fetchInit = {
            method: 'POST',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ credentials }),
        };
        if (signal) fetchInit.signal = signal;

        const response = await fetch(url, fetchInit);
        if (signal && signal.aborted) {
            return { status: 'aborted', httpStatus: 0, reservations: [], message: '' };
        }

        if (!response) {
            return { status: 'network-error', httpStatus: 0, reservations: [], message: 'No response from reservation service.' };
        }

        let body = null;
        try {
            body = await response.json();
        } catch (_) {
            body = null;
        }
        if (signal && signal.aborted) {
            return { status: 'aborted', httpStatus: 0, reservations: [], message: '' };
        }

        if (response.status === 200 && body && body.status === 'success' && Array.isArray(body.data)) {
            return {
                status: 'ok',
                httpStatus: 200,
                reservations: body.data,
                message: body.message || '',
            };
        }
        if (response.status === 429) {
            return {
                status: 'rate-limited',
                httpStatus: 429,
                reservations: [],
                message: (body && body.message) || 'Too many lookup requests. Please wait before refreshing.',
            };
        }
        return {
            status: 'server-error',
            httpStatus: response.status,
            reservations: [],
            message: (body && body.message) || 'Unable to synchronize reservations right now.',
        };
    } catch (err) {
        if (err && err.name === 'AbortError') {
            return { status: 'aborted', httpStatus: 0, reservations: [], message: '' };
        }
        return {
            status: 'network-error',
            httpStatus: 0,
            reservations: [],
            message: 'Unable to reach the reservation service. Saved booking credentials are preserved.',
        };
    }
}

function buildDashboardUpcomingCardElement(reservation, accessToken, isOfflineFallback = false, fallbackLabel = '') {
    const pres = getReservationStatusPresentation(reservation.status);
    const { restSlug, displayName, displayCategory, cleanTime, formattedDate, guestsLabel } = extractDashboardReservationDisplayMeta(reservation);

    const card = document.createElement('article');
    card.className = 'card upcoming-reservation-card p-6 bg-white rounded-2xl border border-dark/15 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4';
    card.setAttribute('data-detail', 'upcoming-card');
    card.setAttribute('data-booking-code', reservation.booking_code || '');
    if (restSlug) card.setAttribute('data-restaurant-id', restSlug);
    card.setAttribute('aria-label', 'Upcoming reservation at ' + displayName);
    card._reservationRecord = reservation;

    const leftCol = document.createElement('div');
    const badgeWrap = document.createElement('div');
    badgeWrap.className = 'inline-flex items-center gap-2 mb-2 flex-wrap';

    const badgeSpan = document.createElement('span');
    badgeSpan.className = isOfflineFallback ? 'badge badge-neutral' : pres.dashboardBadgeClass;
    badgeSpan.setAttribute('data-detail', 'upcoming-status-badge');
    badgeSpan.textContent = isOfflineFallback ? (fallbackLabel || 'Service Unavailable') : pres.dashboardBadgeLabel;

    const codeSpan = document.createElement('span');
    codeSpan.className = 'text-xs font-semibold text-dark/65 tracking-wide';
    codeSpan.setAttribute('data-detail', 'upcoming-booking-code');
    codeSpan.textContent = reservation.booking_code || '';

    badgeWrap.appendChild(badgeSpan);
    if (reservation.booking_code) {
        badgeWrap.appendChild(codeSpan);
    }
    if (isOfflineFallback) {
        const noteSpan = document.createElement('span');
        noteSpan.className = 'text-xs text-dark/55';
        noteSpan.textContent = 'Live reservation service unreachable — saved booking credentials preserved';
        badgeWrap.appendChild(noteSpan);
    }

    const titleEl = document.createElement('h3');
    titleEl.className = 'text-lead text-xl font-bold text-dark mb-1';
    titleEl.setAttribute('data-detail', 'upcoming-name');
    titleEl.textContent = displayName;

    const catEl = document.createElement('p');
    catEl.className = 'text-small text-muted text-sm text-dark/65 mb-2';
    catEl.setAttribute('data-detail', 'upcoming-category');
    catEl.textContent = displayCategory;

    const metaEl = document.createElement('p');
    metaEl.className = 'text-sm font-medium text-dark';
    metaEl.textContent = `${formattedDate} \u2022 ${cleanTime || '—'} \u2022 ${guestsLabel}`;

    leftCol.appendChild(badgeWrap);
    leftCol.appendChild(titleEl);
    leftCol.appendChild(catEl);
    leftCol.appendChild(metaEl);

    if (!isOfflineFallback) {
        appendDashboardStatusNote(leftCol, reservation, 'mt-1.5');
    }

    const actionsCol = document.createElement('div');
    actionsCol.className = 'flex flex-wrap gap-2.5 w-full sm:w-auto';

    if (reservation.booking_code) {
        actionsCol.appendChild(buildDashboardTicketLink(reservation.booking_code, restSlug, 'btn btn-primary py-2.5 px-5 text-xs'));
    }

    if (!isOfflineFallback && pres.canGuestCancel && isValidReservationAccessToken(accessToken)) {
        actionsCol.appendChild(buildDashboardCancelButton(reservation, accessToken, 'btn btn-outline py-2.5 px-5 text-xs'));
    }

    card.appendChild(leftCol);
    card.appendChild(actionsCol);
    return card;
}

function appendDashboardStatusNote(container, reservation, marginClass = 'mt-1') {
    const detailText = formatReservationStatusDetailText(reservation);
    if (!detailText) return;
    const noteEl = document.createElement('p');
    noteEl.className = `text-xs text-dark/65 ${marginClass}`;
    noteEl.setAttribute('data-detail', 'reservation-status-note');
    noteEl.textContent = detailText;
    container.appendChild(noteEl);
}

function buildDashboardHistoryItemElement(reservation, options = {}) {
    const isPastAwaiting = Boolean(options && options.isPastAwaiting);
    const accessToken = options && options.accessToken ? options.accessToken : null;
    const pres = getReservationStatusPresentation(reservation.status);
    const { restSlug, displayName, displayCategory, cleanTime, formattedDate, guestsLabel } = extractDashboardReservationDisplayMeta(reservation);

    const li = document.createElement('li');
    li.className = 'history-item card p-5 bg-white rounded-2xl border border-dark/15 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4';
    li.setAttribute('data-booking-code', reservation.booking_code || '');
    if (isPastAwaiting) {
        li.setAttribute('data-detail', 'past-awaiting-card');
    }
    if (restSlug) li.setAttribute('data-restaurant-id', restSlug);
    li._reservationRecord = reservation;

    const leftCol = document.createElement('div');
    const badgeWrap = document.createElement('div');
    badgeWrap.className = 'inline-flex items-center gap-2 mb-1.5 flex-wrap';

    const badgeSpan = document.createElement('span');
    badgeSpan.className = pres.dashboardBadgeClass;
    badgeSpan.setAttribute('data-detail', 'history-status-badge');
    badgeSpan.textContent = pres.dashboardBadgeLabel;

    badgeWrap.appendChild(badgeSpan);

    if (isPastAwaiting) {
        const pastBadge = document.createElement('span');
        pastBadge.className = 'badge badge-neutral';
        pastBadge.setAttribute('data-detail', 'past-awaiting-badge');
        pastBadge.textContent = 'Past Date · Awaiting Staff';
        badgeWrap.appendChild(pastBadge);
    }

    if (reservation.booking_code) {
        const codeSpan = document.createElement('span');
        codeSpan.className = 'text-xs font-semibold text-dark/65 tracking-wide';
        codeSpan.textContent = reservation.booking_code || '';
        badgeWrap.appendChild(codeSpan);
    }

    const titleEl = document.createElement('h3');
    titleEl.className = 'text-base font-bold text-dark mb-0.5';
    titleEl.setAttribute('data-detail', 'history-name');
    titleEl.textContent = displayName;

    const catEl = document.createElement('p');
    catEl.className = 'text-xs text-dark/65 mb-1.5';
    catEl.setAttribute('data-detail', 'history-category');
    catEl.textContent = displayCategory;

    const metaEl = document.createElement('p');
    metaEl.className = 'text-xs font-medium text-dark/80';
    metaEl.textContent = `${formattedDate} \u2022 ${cleanTime || '—'} \u2022 ${guestsLabel}`;

    leftCol.appendChild(badgeWrap);
    leftCol.appendChild(titleEl);
    leftCol.appendChild(catEl);
    leftCol.appendChild(metaEl);

    if (isPastAwaiting) {
        const awaitingNote = document.createElement('p');
        awaitingNote.className = 'text-xs text-dark/65 mt-1';
        awaitingNote.setAttribute('data-detail', 'past-awaiting-note');
        awaitingNote.textContent = `Scheduled time has passed (WIB); status remains "${pres.dashboardBadgeLabel}" until restaurant staff updates it.`;
        leftCol.appendChild(awaitingNote);
    }

    appendDashboardStatusNote(leftCol, reservation, 'mt-1');

    const actionsCol = document.createElement('div');
    actionsCol.className = 'flex flex-wrap gap-2 w-full sm:w-auto';

    if (reservation.booking_code) {
        actionsCol.appendChild(buildDashboardTicketLink(reservation.booking_code, restSlug, 'btn btn-outline py-2 px-4 text-xs'));
    }

    if (isPastAwaiting && pres.canGuestCancel && isValidReservationAccessToken(accessToken)) {
        actionsCol.appendChild(buildDashboardCancelButton(reservation, accessToken, 'btn btn-outline py-2 px-4 text-xs'));
    }

    li.appendChild(leftCol);
    li.appendChild(actionsCol);
    return li;
}

function buildReservationWalletSignature(walletEntries) {
    if (!Array.isArray(walletEntries) || walletEntries.length === 0) return '';
    return walletEntries
        .map(e => (e && e.booking_code && e.access_token ? `${e.booking_code}:${e.access_token}` : ''))
        .filter(Boolean)
        .join('|');
}

function syncDashboardListMetadataWithCatalog(container, selector, nameAttr, catAttr, setAriaLabel = false) {
    if (!container) return;
    container.querySelectorAll(selector).forEach(el => {
        const id = el.getAttribute('data-restaurant-id');
        if (!id || !getRestaurantById(id)) return;
        const { displayName, displayCategory } = extractDashboardReservationDisplayMeta(el._reservationRecord || { restaurant_id: id });
        if (setAriaLabel) {
            el.setAttribute('aria-label', 'Upcoming reservation at ' + displayName);
        }
        const nameEl = el.querySelector(`[data-detail="${nameAttr}"]`);
        const catEl = el.querySelector(`[data-detail="${catAttr}"]`);
        if (nameEl) nameEl.textContent = displayName;
        if (catEl) catEl.textContent = displayCategory;
    });
}

function syncDashboardReservationCardsWithCatalog(upcomingSection, historyList, pastAwaitingList = null) {
    syncDashboardListMetadataWithCatalog(upcomingSection, '[data-detail="upcoming-card"][data-restaurant-id]', 'upcoming-name', 'upcoming-category', true);
    syncDashboardListMetadataWithCatalog(pastAwaitingList, '.history-item[data-restaurant-id]', 'history-name', 'history-category', false);
    syncDashboardListMetadataWithCatalog(historyList, '.history-item[data-restaurant-id]', 'history-name', 'history-category', false);
}

async function reconcileDashboardReservationPreview(options = {}) {
    const catalogHydrationOnly = Boolean(options && options.catalogHydrationOnly);
    const forceRefresh = Boolean(options && options.forceRefresh);
    const dashboardHeader = $('.dashboard-header');
    if (!dashboardHeader) return null;

    const upcomingEmpty = document.querySelector('[data-detail="upcoming-empty"]');
    const historyList = document.querySelector('[data-detail="history-list"]');
    const pastAwaitingList = document.querySelector('[data-detail="past-awaiting-list"]');
    const refreshBtn = document.querySelector('[data-detail="dashboard-refresh-reservations-btn"]');
    if (!upcomingEmpty) {
        updateUpcomingReservationState();
        updatePastAwaitingReservationState();
        updateReservationHistoryState();
        return null;
    }

    const upcomingSection = upcomingEmpty.closest('.dashboard-section');
    if (!upcomingSection) return null;

    const walletEntries = loadReservationWallet();
    const currentWalletSignature = buildReservationWalletSignature(walletEntries);

    if (refreshBtn) {
        refreshBtn.style.display = walletEntries.length > 0 ? '' : 'none';
    }

    if (catalogHydrationOnly && !forceRefresh && dashboardInitialReconciled && currentWalletSignature === lastDashboardWalletSignature) {
        if (activeDashboardLookupPromise) {
            await activeDashboardLookupPromise;
        }
        syncDashboardReservationCardsWithCatalog(upcomingSection, historyList, pastAwaitingList);
        return lastDashboardVerifiedReservations;
    }

    dashboardInitialReconciled = true;
    lastDashboardWalletSignature = currentWalletSignature;

    if (walletEntries.length === 0) {
        ++dashboardLookupSeq;
        if (dashboardAbortRef.controller && typeof dashboardAbortRef.controller.abort === 'function') {
            dashboardAbortRef.controller.abort();
        }
        lastDashboardVerifiedReservations = null;
        upcomingSection.querySelectorAll('[data-detail="upcoming-card"]').forEach(n => n.remove());
        if (pastAwaitingList) pastAwaitingList.innerHTML = '';
        if (historyList) historyList.innerHTML = '';
        showDashboardWalletNotice('');
        updateUpcomingReservationState();
        updatePastAwaitingReservationState();
        updateReservationHistoryState();
        return null;
    }

    if (refreshBtn) {
        refreshBtn.disabled = true;
        refreshBtn.textContent = 'Refreshing…';
    }

    const requestSeq = ++dashboardLookupSeq;
    if (dashboardAbortRef.controller && typeof dashboardAbortRef.controller.abort === 'function') {
        dashboardAbortRef.controller.abort();
    }
    dashboardAbortRef.controller = typeof AbortController === 'function' ? new AbortController() : null;
    const signal = dashboardAbortRef.controller ? dashboardAbortRef.controller.signal : null;

    const tokenByCode = new Map();
    walletEntries.forEach(entry => {
        tokenByCode.set(entry.booking_code, entry.access_token);
    });

    const lookupPromise = (async () => {
        const outcome = await lookupReservationsBatchFromApi(walletEntries, signal);

        if (outcome.status === 'aborted' || requestSeq !== dashboardLookupSeq) {
            return null;
        }

        upcomingSection.querySelectorAll('[data-detail="upcoming-card"]').forEach(n => n.remove());
        if (pastAwaitingList) pastAwaitingList.innerHTML = '';
        if (historyList) historyList.innerHTML = '';

        if (outcome.status === 'ok') {
            const verified = Array.isArray(outcome.reservations) ? outcome.reservations : [];
            const upcomingRecords = [];
            const pastAwaitingRecords = [];
            const historyRecords = [];
            const returnedCodes = new Set();

            verified.forEach(rec => {
                if (!rec || typeof rec !== 'object' || !rec.booking_code) return;
                const code = String(rec.booking_code).trim().toUpperCase();
                returnedCodes.add(code);
                const token = tokenByCode.get(code) || null;
                if (token) {
                    upsertReservationWalletEntry(rec, token);
                }
                const bucket = classifyDashboardReservation(rec);
                if (bucket === 'upcoming') {
                    upcomingRecords.push({ record: rec, token });
                } else if (bucket === 'past-awaiting') {
                    pastAwaitingRecords.push({ record: rec, token });
                } else {
                    historyRecords.push({ record: rec, token });
                }
            });

            lastDashboardWalletSignature = buildReservationWalletSignature(loadReservationWallet());
            lastDashboardVerifiedReservations = verified;

            const unmatchedCount = walletEntries.filter(entry =>
                entry &&
                isValidPublicBookingCode(entry.booking_code) &&
                isValidReservationAccessToken(entry.access_token) &&
                !returnedCodes.has(String(entry.booking_code).trim().toUpperCase())
            ).length;

            if (unmatchedCount > 0) {
                const noticeText = unmatchedCount === 1
                    ? '1 saved booking in this browser could not be matched on the server and may have expired or been removed. Active reservations remain unaffected.'
                    : `${unmatchedCount} saved bookings in this browser could not be matched on the server and may have expired or been removed. Active reservations remain unaffected.`;
                showDashboardWalletNotice(noticeText, 'info');
            } else {
                showDashboardWalletNotice('');
            }

            upcomingRecords.forEach(({ record, token }) => {
                const cardEl = buildDashboardUpcomingCardElement(record, token, false);
                upcomingSection.insertBefore(cardEl, upcomingEmpty);
            });

            if (pastAwaitingRecords.length > 0) {
                const targetPastContainer = pastAwaitingList || historyList;
                if (targetPastContainer) {
                    const pastFrag = document.createDocumentFragment();
                    pastAwaitingRecords.forEach(({ record, token }) => {
                        pastFrag.appendChild(buildDashboardHistoryItemElement(record, { isPastAwaiting: true, accessToken: token }));
                    });
                    targetPastContainer.appendChild(pastFrag);
                }
            }

            if (historyList && historyRecords.length > 0) {
                const frag = document.createDocumentFragment();
                historyRecords.forEach(({ record }) => {
                    frag.appendChild(buildDashboardHistoryItemElement(record));
                });
                historyList.appendChild(frag);
            }

            updateUpcomingReservationState();
            updatePastAwaitingReservationState();
            updateReservationHistoryState();
            return verified;
        }

        // Resilient fallback when lookup is rate-limited or offline: preserve wallet and show cached entries safely
        lastDashboardVerifiedReservations = null;
        const fallbackBadge = outcome.status === 'rate-limited' ? 'Rate Limited' : 'Service Unavailable';
        const tempWarning = outcome.status === 'rate-limited'
            ? 'Too many reservation refresh attempts. Saved bookings remain stored in this browser — try Refresh Status shortly.'
            : 'Unable to reach the reservation service right now. Saved bookings remain stored in this browser until connectivity returns.';
        showDashboardWalletNotice(tempWarning, 'warning');
        walletEntries.forEach(entry => {
            const cardEl = buildDashboardUpcomingCardElement(entry, entry.access_token, true, fallbackBadge);
            upcomingSection.insertBefore(cardEl, upcomingEmpty);
        });

        updateUpcomingReservationState();
        updatePastAwaitingReservationState();
        updateReservationHistoryState();
        return null;
    })();

    activeDashboardLookupPromise = lookupPromise;
    try {
        return await lookupPromise;
    } finally {
        if (activeDashboardLookupPromise === lookupPromise) {
            activeDashboardLookupPromise = null;
        }
        if (refreshBtn && requestSeq === dashboardLookupSeq) {
            refreshBtn.disabled = false;
            refreshBtn.textContent = 'Refresh Status';
        }
    }
}

// ==========================================
// Restaurant Detail
// ==========================================

let activeDetailController = null;
const boundDetailCatalogPromises = typeof WeakSet === 'function' ? new WeakSet() : null;
const attemptedSingleDetailLookups = new Map();

function syncDetailQuestVisit(restaurant) {
    if (!restaurant || !restaurant.id || typeof document === 'undefined') return;
    if (String(restaurant.id).startsWith('geo-')) return;
    if (!document.getElementById('restaurant-name')) return;
    if (typeof recordQuestAction === 'function') {
        recordQuestAction(`visit:${restaurant.id}`, `Explored ${restaurant.name} detail page`, true);
    } else if (typeof renderQuestUI === 'function') {
        renderQuestUI();
    }
}

function resolveDetailDistrict(restaurant) {
    const rawLocation = restaurant && typeof restaurant.location === 'string' ? restaurant.location : '';
    const match = rawLocation.match(/Kec\.\s*([^,]+)/i);
    if (match && match[1] && match[1].trim()) {
        return match[1].trim();
    }
    return 'Klojen';
}

function bindDetailSsrInteractions(restaurant) {
    if (!restaurant) return;
    const saveBtn = document.querySelector('[data-detail="save-btn"]');
    if (saveBtn) {
        saveBtn.style.display = '';
        saveBtn.removeAttribute('aria-hidden');
        saveBtn.dataset.restaurantId = restaurant.id;
        saveBtn.dataset.restaurantName = restaurant.name;
        syncFavoriteButton(saveBtn, restaurant);
    }
    initRestaurantGallery();
    const locationMap = document.querySelector('[data-detail="location-map"]');
    if (locationMap && isValidRestaurantCoordinate(restaurant.latitude, restaurant.longitude)) {
        initLazyRestaurantMap({
            container: locationMap,
            latitude: restaurant.latitude,
            longitude: restaurant.longitude,
            name: restaurant.name,
            address: getRestaurantLocation(restaurant)
        });
    }
    const pillsList = document.querySelector('[data-detail="menu-category-pills"]');
    if (pillsList && !pillsList.dataset.ssrPillsBound) {
        pillsList.dataset.ssrPillsBound = 'true';
        pillsList.addEventListener('click', (e) => {
            const pill = e.target.closest('.menu-category-pill');
            if (!pill) return;
            pillsList.querySelectorAll('.menu-category-pill').forEach(p => {
                p.classList.remove('is-active');
                p.removeAttribute('aria-current');
            });
            pill.classList.add('is-active');
            pill.setAttribute('aria-current', 'location');
        });
    }
    syncDetailQuestVisit(restaurant);
}

async function fetchSingleRestaurantFallback(targetId, signal = null) {
    const cleanId = typeof targetId === 'string' ? targetId.trim() : '';
    if (!cleanId || cleanId.startsWith('geo-')) {
        return { restaurant: null, status: 'skipped', error: null };
    }
    if (getCatalogSource() !== 'laravel' || getCatalogStatus() !== 'ready') {
        return { restaurant: null, status: 'skipped', error: null };
    }

    const cacheKey = `${getCatalogVersion()}::${cleanId}`;
    if (attemptedSingleDetailLookups.has(cacheKey)) {
        const cached = attemptedSingleDetailLookups.get(cacheKey);
        return (cached && typeof cached.then === 'function') ? await cached : cached;
    }

    if (typeof fetch !== 'function') {
        return { restaurant: null, status: 'error', error: 'FETCH_UNAVAILABLE' };
    }

    const lookupPromise = (async () => {
        try {
            const baseUrl = resolveCatalogApiUrl();
            const sep = baseUrl.includes('?') ? '&' : '?';
            const url = `${baseUrl}${sep}id=${encodeURIComponent(cleanId)}`;
            const fetchInit = signal ? { signal } : {};
            const response = await fetch(url, fetchInit);
            if (!response) {
                return { restaurant: null, status: 'error', error: 'NO_RESPONSE' };
            }
            if (response.status === 404) {
                return { restaurant: null, status: 'not-found', error: null };
            }
            if (!response.ok) {
                return { restaurant: null, status: 'error', error: `HTTP_${response.status}` };
            }
            const payload = await response.json();
            if (!payload || typeof payload !== 'object') {
                return { restaurant: null, status: 'error', error: 'INVALID_PAYLOAD' };
            }
            if (payload.status === 'error' && payload.code === 'RESTAURANT_NOT_FOUND') {
                return { restaurant: null, status: 'not-found', error: null };
            }
            if (payload.status !== 'success') {
                return { restaurant: null, status: 'error', error: 'API_ERROR' };
            }
            if (!payload.data || Array.isArray(payload.data) || typeof payload.data !== 'object') {
                return { restaurant: null, status: 'not-found', error: null };
            }
            const normalized = normalizeCatalogRestaurant(payload.data);
            if (!normalized) {
                return { restaurant: null, status: 'error', error: 'NORMALIZATION_FAILED' };
            }
            return { restaurant: normalized, status: 'found', error: null };
        } catch (err) {
            if (err && err.name === 'AbortError') throw err;
            return { restaurant: null, status: 'error', error: (err && err.message) || 'NETWORK_ERROR' };
        }
    })();

    attemptedSingleDetailLookups.set(cacheKey, lookupPromise);
    try {
        const result = await lookupPromise;
        attemptedSingleDetailLookups.set(cacheKey, result);
        return result;
    } catch (err) {
        attemptedSingleDetailLookups.delete(cacheKey);
        throw err;
    }
}

function showRestaurantNotFound(main) {
    if (!main) return;
    destroyRestaurantMap();
    document.title = 'Restaurant Not Found – BiteMap';

    const existingNotice = main.querySelector('.restaurant-not-found, .restaurant-error-state');
    if (existingNotice) existingNotice.remove();

    main.querySelectorAll('section, .location-hours-wrapper').forEach(function(el) {
        el.style.display = 'none';
    });

    const exploreHref = 'explore' + getPageExtension();
    const notFound = document.createElement('section');
    notFound.className = 'page-header restaurant-not-found';
    notFound.style.cssText = 'padding-block: var(--section-space-xl); text-align: center;';
    notFound.innerHTML = `
      <div class="container">
        <div class="empty-state" style="display: flex; flex-direction: column; align-items: center; gap: var(--space-4); max-width: 520px; margin-inline: auto;">
          <h1 class="empty-state-title">Restaurant not found</h1>
          <p class="empty-state-desc text-muted">The restaurant you're looking for doesn't exist or the link may be incorrect.</p>
          <a href="${escapeMapHtml(exploreHref)}" class="btn btn-primary" style="margin-top: var(--space-2);">Back to Explore</a>
        </div>
      </div>
    `;
    if (typeof main.prepend === 'function') {
        main.prepend(notFound);
    } else if (main.firstChild) {
        main.insertBefore(notFound, main.firstChild);
    } else {
        main.appendChild(notFound);
    }
}

function showRestaurantError(main, message) {
    if (!main) return;
    destroyRestaurantMap();
    document.title = 'Unable to Load Restaurant – BiteMap';

    const existingNotice = main.querySelector('.restaurant-not-found, .restaurant-error-state');
    if (existingNotice) existingNotice.remove();

    main.querySelectorAll('section, .location-hours-wrapper').forEach(function(el) {
        el.style.display = 'none';
    });

    const exploreHref = 'explore' + getPageExtension();
    const errorSection = document.createElement('section');
    errorSection.className = 'page-header restaurant-error-state';
    errorSection.style.cssText = 'padding-block: var(--section-space-xl); text-align: center;';

    const safeMessage = (typeof message === 'string' && message.trim())
        ? message.trim()
        : 'We encountered an issue fetching live details for this place. Please try again later or return to Explore.';

    errorSection.innerHTML = `
      <div class="container">
        <div class="empty-state" style="display: flex; flex-direction: column; align-items: center; gap: var(--space-4); max-width: 520px; margin-inline: auto;">
          <h1 class="empty-state-title">Unable to load restaurant details</h1>
          <p class="empty-state-desc text-muted">${escapeMapHtml(safeMessage)}</p>
          <a href="${escapeMapHtml(exploreHref)}" class="btn btn-primary" style="margin-top: var(--space-2);">Back to Explore</a>
        </div>
      </div>
    `;
    if (typeof main.prepend === 'function') {
        main.prepend(errorSection);
    } else if (main.firstChild) {
        main.insertBefore(errorSection, main.firstChild);
    } else {
        main.appendChild(errorSection);
    }
}

function renderRestaurantLoading(main, isGeoapify = false) {
    if (!main) return;
    destroyRestaurantMap();
    document.title = 'Loading restaurant details… – BiteMap';

    // Remove any previous not-found or error notice
    const existingNotice = main.querySelector('.restaurant-not-found, .restaurant-error-state');
    if (existingNotice) existingNotice.remove();

    // Ensure sections are visible
    main.querySelectorAll('section, .location-hours-wrapper').forEach(function(el) {
        el.style.display = '';
    });

    const atlasMeta = document.querySelector('[data-detail="atlas-meta"]');
    if (atlasMeta) {
        atlasMeta.style.display = 'none';
        atlasMeta.setAttribute('aria-hidden', 'true');
    }

    const nameEl = document.querySelector('[data-detail="name"]');
    if (nameEl) nameEl.textContent = isGeoapify ? 'Loading place details…' : 'Loading restaurant details…';

    const categoryEl = document.querySelector('[data-detail="category"]');
    if (categoryEl) categoryEl.textContent = '—';

    const metaEl = document.querySelector('[data-detail="meta"]');
    if (metaEl) metaEl.innerHTML = '<span class="inline-block animate-pulse text-dark/50" role="status">Loading restaurant details…</span>';

    const aboutContent = document.querySelector('[data-detail="about-content"]');
    if (aboutContent) aboutContent.style.display = '';

    const descEl = document.querySelector('[data-detail="description"]');
    if (descEl) {
        descEl.style.display = '';
        descEl.textContent = isGeoapify ? 'Fetching verified details from Geoapify…' : 'Loading restaurant overview…';
    }

    const descLongEl = document.querySelector('[data-detail="description-long"]');
    if (descLongEl) descLongEl.style.display = 'none';

    const checkinBtn = document.querySelector('[data-detail="checkin-btn"]') || document.querySelector('.restaurant-actions .btn-quest-checkin');
    if (checkinBtn) {
        checkinBtn.style.display = 'none';
        checkinBtn.setAttribute('aria-hidden', 'true');
    }

    const saveBtn = document.querySelector('[data-detail="save-btn"]');
    if (saveBtn) {
        saveBtn.style.display = 'none';
        saveBtn.setAttribute('aria-hidden', 'true');
    }

    const reserveBtn = document.querySelector('[data-detail="reserve-btn"]');
    if (reserveBtn) {
        reserveBtn.style.display = 'none';
        reserveBtn.setAttribute('aria-hidden', 'true');
    }

    const ctaReserveBtn = document.querySelector('[data-detail="cta-reserve-btn"]');
    if (ctaReserveBtn) {
        ctaReserveBtn.style.display = 'none';
        ctaReserveBtn.setAttribute('aria-hidden', 'true');
    }

    const ctaText = document.querySelector('[data-detail="reservation-cta-text"]');
    if (ctaText) ctaText.textContent = 'Loading details…';

    const locationAddress = document.querySelector('[data-detail="location-address"]');
    if (locationAddress) {
        const existingContact = locationAddress.querySelector('.location-contact-info');
        if (existingContact) existingContact.remove();
        locationAddress.style.display = '';
        locationAddress.removeAttribute('aria-hidden');
    }

    const addressText = document.querySelector('[data-detail="address-text"]');
    if (addressText) addressText.textContent = 'Loading address…';

    const locationMap = document.querySelector('[data-detail="location-map"]');
    if (locationMap) {
        locationMap.style.display = '';
        locationMap.removeAttribute('aria-hidden');
        locationMap.innerHTML = '<div class="flex items-center justify-center w-full h-full text-dark/40 text-sm animate-pulse"><span>Loading map…</span></div>';
    }

    const hoursHeading = document.getElementById('hours-heading');
    if (hoursHeading) {
        const existingStatus = hoursHeading.querySelector('.hours-status-badge');
        if (existingStatus) existingStatus.remove();
    }

    const hoursList = document.querySelector('[data-detail="hours-list"]');
    if (hoursList) {
        hoursList.innerHTML = '<div class="text-sm text-dark/50 py-2 animate-pulse">Loading opening hours…</div>';
        hoursList.style.display = '';
        hoursList.removeAttribute('aria-hidden');
    }

    const menuNav = document.querySelector('[data-detail="menu-category-nav"]');
    if (menuNav) {
        menuNav.style.display = 'none';
        menuNav.setAttribute('aria-hidden', 'true');
    }

    const externalCta = document.querySelector('[data-detail="menu-external-cta"]');
    if (externalCta) {
        externalCta.style.display = 'none';
        externalCta.setAttribute('aria-hidden', 'true');
    }

    const menuContainer = document.querySelector('[data-detail="menu-container"]');
    if (menuContainer) {
        menuContainer.innerHTML = '<div class="text-sm text-dark/50 py-4 animate-pulse">Checking menu availability…</div>';
        menuContainer.style.display = '';
        menuContainer.removeAttribute('aria-hidden');
    }

    const galleryGrid = document.querySelector('[data-detail="gallery-grid"]');
    if (galleryGrid) {
        galleryGrid.innerHTML = '';
        galleryGrid.style.display = 'none';
        galleryGrid.setAttribute('aria-hidden', 'true');
    }

    // Hide empty state elements while loading
    ['about-empty', 'gallery-empty', 'menu-empty', 'location-empty', 'hours-empty'].forEach(key => {
        const el = document.querySelector(`[data-detail="${key}"]`);
        if (el) {
            el.style.display = 'none';
            el.setAttribute('aria-hidden', 'true');
        }
    });
}

function renderRestaurantContent(restaurant, main) {
    if (!restaurant) return;

    // Restore regular sections in case they were previously hidden
    if (main) {
        const existingNotice = main.querySelector('.restaurant-not-found, .restaurant-error-state');
        if (existingNotice) existingNotice.remove();
        main.querySelectorAll('section, .location-hours-wrapper').forEach(function(el) {
            el.style.display = '';
        });
    }

    // -- Bind header Atlas metadata when supported by DOM --
    const atlasMeta = document.querySelector('[data-detail="atlas-meta"]');
    const stopBadge = document.querySelector('[data-detail="stop-badge"]');
    const coordsBadge = document.querySelector('[data-detail="coords-badge"]');
    const stopCode = typeof getAtlasStopCode === 'function' ? getAtlasStopCode(restaurant) : '';
    const hasCoords = isValidRestaurantCoordinate(restaurant.latitude, restaurant.longitude);

    if (stopBadge) {
        if (stopCode) {
            stopBadge.textContent = `${stopCode} \u00b7 ${resolveDetailDistrict(restaurant)}`;
            stopBadge.style.display = '';
            stopBadge.removeAttribute('aria-hidden');
        } else {
            stopBadge.textContent = '';
            stopBadge.style.display = 'none';
            stopBadge.setAttribute('aria-hidden', 'true');
        }
    }
    if (coordsBadge) {
        if (hasCoords) {
            coordsBadge.textContent = `LAT ${restaurant.latitude.toFixed(4)}, LON ${restaurant.longitude.toFixed(4)}`;
            coordsBadge.style.display = '';
            coordsBadge.removeAttribute('aria-hidden');
        } else {
            coordsBadge.textContent = '';
            coordsBadge.style.display = 'none';
            coordsBadge.setAttribute('aria-hidden', 'true');
        }
    }
    if (atlasMeta) {
        if (stopCode || hasCoords) {
            atlasMeta.style.display = '';
            atlasMeta.removeAttribute('aria-hidden');
        } else {
            atlasMeta.style.display = 'none';
            atlasMeta.setAttribute('aria-hidden', 'true');
        }
    }

    // -- Bind identity fields -----------------------
    document.title = restaurant.name + ' – BiteMap';
    const nameEl = document.querySelector('[data-detail="name"]');
    if (nameEl) nameEl.textContent = restaurant.name;

    const categoryEl = document.querySelector('[data-detail="category"]');
    if (categoryEl) {
        const parts = [];
        if (typeof restaurant.category === 'string' && restaurant.category.trim()) {
            parts.push(restaurant.category.trim());
        }
        if (typeof restaurant.cuisine === 'string' && restaurant.cuisine.trim()) {
            parts.push(restaurant.cuisine.trim());
        }
        categoryEl.textContent = parts.length > 0 ? parts.join(' \u2022 ') : '—';
    }

    const metaEl = document.querySelector('[data-detail="meta"]');
    if (metaEl) {
        metaEl.innerHTML = '';
        const frag = document.createDocumentFragment();
        const isNumericRating = typeof restaurant.rating === 'number' && Number.isFinite(restaurant.rating);

        if (isNumericRating) {
            const starSpan = document.createElement('span');
            starSpan.className = 'rating-icon';
            starSpan.setAttribute('aria-hidden', 'true');
            starSpan.textContent = '\u2605';
            frag.appendChild(starSpan);
            frag.appendChild(document.createTextNode(' ' + restaurant.rating.toFixed(1) + ' '));
            const demoSpan = document.createElement('span');
            demoSpan.className = 'text-[10px] opacity-75';
            demoSpan.textContent = '(Demo)';
            frag.appendChild(demoSpan);
        } else {
            const unratedSpan = document.createElement('span');
            unratedSpan.textContent = 'New \u00b7 No reviews yet';
            frag.appendChild(unratedSpan);
        }

        let distanceStr = '';
        if (typeof restaurant.distance === 'number' && Number.isFinite(restaurant.distance)) {
            distanceStr = restaurant.distance.toFixed(1) + ' km';
        } else if (typeof restaurant.distance === 'string' && restaurant.distance.trim()) {
            distanceStr = restaurant.distance.trim();
        }
        if (distanceStr) {
            frag.appendChild(document.createTextNode(' \u2022 ' + distanceStr + ' '));
            const estSpan = document.createElement('span');
            estSpan.className = 'text-[10px] opacity-75';
            estSpan.textContent = '(Est.)';
            frag.appendChild(estSpan);
        }
        metaEl.appendChild(frag);
    }

    const heroImg = document.querySelector('[data-detail="hero-image"]');
    if (heroImg) {
        heroImg.setAttribute('aria-label', restaurant.name + ' exterior view');
        const safeHeroPath = sanitizeDetailAssetUrl(restaurant.hero_image || restaurant.image);
        if (safeHeroPath) {
            heroImg.style.backgroundImage = 'url("' + safeHeroPath.replace(/"/g, '%22') + '")';
            heroImg.style.backgroundSize = 'cover';
            heroImg.style.backgroundPosition = 'center';
            heroImg.style.backgroundRepeat = 'no-repeat';
        } else {
            heroImg.style.backgroundImage = '';
        }
    }

    const descEl = document.querySelector('[data-detail="description"]');
    const descLongEl = document.querySelector('[data-detail="description-long"]');
    const aboutContent = document.querySelector('[data-detail="about-content"]') || (descEl ? descEl.parentElement : null);
    const aboutEmpty = document.querySelector('[data-detail="about-empty"]');

    if (typeof restaurant.description === 'string' && restaurant.description.trim().length > 0) {
        if (descEl) {
            descEl.textContent = restaurant.description.trim();
            descEl.style.display = '';
        }
        if (descLongEl) descLongEl.style.display = 'none';
        if (aboutContent) aboutContent.style.display = '';
        if (aboutEmpty) {
            aboutEmpty.style.display = 'none';
            aboutEmpty.setAttribute('aria-hidden', 'true');
        }
    } else {
        if (descEl) {
            descEl.textContent = 'Description unavailable.';
            descEl.style.display = 'none';
        }
        if (descLongEl) descLongEl.style.display = 'none';
        if (aboutContent) aboutContent.style.display = 'none';
        if (aboutEmpty) {
            aboutEmpty.style.display = 'flex';
            aboutEmpty.removeAttribute('aria-hidden');
        }
    }

    const checkinBtn = document.querySelector('[data-detail="checkin-btn"]') || document.querySelector('.restaurant-actions .btn-quest-checkin');
    if (checkinBtn) {
        if (String(restaurant.id).startsWith('geo-')) {
            checkinBtn.style.display = 'none';
            checkinBtn.setAttribute('aria-hidden', 'true');
        } else {
            checkinBtn.style.display = '';
            checkinBtn.removeAttribute('aria-hidden');
            checkinBtn.setAttribute('data-checkin-restaurant', restaurant.id);
            checkinBtn.setAttribute('data-restaurant-name', restaurant.name);
        }
    }

    const saveBtn = document.querySelector('[data-detail="save-btn"]');
    if (saveBtn) {
        saveBtn.style.display = '';
        saveBtn.removeAttribute('aria-hidden');
        saveBtn.dataset.restaurantId = restaurant.id;
        saveBtn.dataset.restaurantName = restaurant.name;
        syncFavoriteButton(saveBtn, restaurant);
    }

    // Render modular components
    renderRestaurantGallery(restaurant);
    initRestaurantGallery();
    renderRestaurantMenu(restaurant);
    renderRestaurantLocation(restaurant);
    renderRestaurantHours(restaurant);
    renderRestaurantReservationCTA(restaurant);
    syncDetailQuestVisit(restaurant);
}

function scheduleDetailCatalogReconciliation() {
    const readyPromise = getCatalogReady();
    if (!readyPromise || typeof readyPromise.then !== 'function') return;
    if (boundDetailCatalogPromises && boundDetailCatalogPromises.has(readyPromise)) return;
    if (boundDetailCatalogPromises) boundDetailCatalogPromises.add(readyPromise);
    readyPromise.then(() => {
        refreshDetailAfterCatalogHydration();
    });
}

function applyResolvedDetailFallbackState(main, resolved, singleOutcome = null) {
    const catalogStatus = getCatalogStatus();
    const catalogSource = getCatalogSource();
    const isSsrShell = Boolean(main && main.dataset && main.dataset.detailMode === 'ssr');
    const nameEl = document.querySelector('[data-detail="name"]');
    const ssrMatchesCanonicalName = Boolean(resolved && nameEl && nameEl.textContent.trim() === resolved.name);

    if (resolved) {
        if (isSsrShell && catalogSource !== 'laravel' && ssrMatchesCanonicalName) {
            bindDetailSsrInteractions(resolved);
            return resolved;
        }
        renderRestaurantContent(resolved, main);
        return resolved;
    }

    if (catalogStatus === 'error' || catalogSource !== 'laravel' || (singleOutcome && singleOutcome.status === 'error')) {
        showRestaurantError(
            main,
            'We are unable to reach the live restaurant catalog service right now. Please try again later or return to Explore.'
        );
        return null;
    }

    showRestaurantNotFound(main);
    return null;
}

async function refreshDetailAfterCatalogHydration() {
    if (typeof document === 'undefined') return undefined;
    const nameEl = document.querySelector('[data-detail="name"]');
    if (!nameEl) return undefined;

    const main = document.getElementById('main-content');
    const params = new URLSearchParams(window.location.search);
    const rawId = params.get('id');
    const id = rawId ? rawId.trim() : '';

    if (!id || id.startsWith('geo-')) return undefined;

    const catalogSource = getCatalogSource();
    let resolved = getRestaurantById(id);
    let singleOutcome = null;

    if (!resolved && catalogSource === 'laravel' && getCatalogStatus() === 'ready') {
        if (activeDetailController) {
            activeDetailController.abort();
            activeDetailController = null;
        }
        activeDetailController = new AbortController();
        const signal = activeDetailController.signal;
        try {
            singleOutcome = await fetchSingleRestaurantFallback(id, signal);
            if (signal.aborted) return undefined;
            resolved = singleOutcome && singleOutcome.status === 'found' ? singleOutcome.restaurant : null;
        } catch (err) {
            if (err && err.name === 'AbortError') return undefined;
            singleOutcome = { restaurant: null, status: 'error', error: (err && err.message) || 'LOOKUP_ERROR' };
            resolved = null;
        }
    }

    return applyResolvedDetailFallbackState(main, resolved, singleOutcome);
}

function initRestaurantDetail() {
    // Guard: only run on restaurant detail pages (identified by data-detail hook)
    const nameEl = document.querySelector('[data-detail="name"]');
    if (!nameEl) return;

    const main = document.getElementById('main-content');
    const params = new URLSearchParams(window.location.search);
    const rawId = params.get('id');
    const id = rawId ? rawId.trim() : '';

    // Clean up any previous not-found or error notice
    if (main) {
        const existingNotice = main.querySelector('.restaurant-not-found, .restaurant-error-state');
        if (existingNotice) existingNotice.remove();
    }

    if (!id) {
        showRestaurantNotFound(main);
        return;
    }

    // Preserve Geoapify geo- restaurant lookup without waiting for catalog hydration
    if (id.startsWith('geo-')) {
        if (activeDetailController) {
            activeDetailController.abort();
            activeDetailController = null;
        }
        activeDetailController = new AbortController();
        const signal = activeDetailController.signal;

        renderRestaurantLoading(main, true);

        fetchGeoapifyPlaceDetails(id, signal)
            .then(res => {
                if (signal.aborted) return;
                if (res.ok && res.restaurant) {
                    renderRestaurantContent(res.restaurant, main);
                } else if (res.status === 400 || res.status === 404) {
                    showRestaurantNotFound(main);
                } else {
                    showRestaurantError(main, 'We encountered an issue fetching live details for this place. Please try again or return to Explore.');
                }
            })
            .catch(err => {
                if (err.name === 'AbortError' || signal.aborted) return;
                showRestaurantError(main, 'We encountered a network issue loading this place. Please check your connection or return to Explore.');
            });
        return;
    }

    const catalogStatus = getCatalogStatus();
    const catalogSource = getCatalogSource();
    const isSsrShell = Boolean(main && main.dataset && main.dataset.detailMode === 'ssr');
    const restaurant = getRestaurantById(id);

    if (restaurant) {
        if (isSsrShell && nameEl.textContent.trim() === restaurant.name && (catalogStatus === 'initial' || catalogStatus === 'loading' || catalogSource !== 'laravel')) {
            bindDetailSsrInteractions(restaurant);
            if (catalogStatus === 'initial' || catalogStatus === 'loading') {
                scheduleDetailCatalogReconciliation();
            }
            return;
        }
        renderRestaurantContent(restaurant, main);
        if (catalogStatus === 'initial' || catalogStatus === 'loading') {
            scheduleDetailCatalogReconciliation();
        }
        return;
    }

    // Do not render Not Found prematurely while Catalog Store is initial or loading
    if (catalogStatus === 'initial' || catalogStatus === 'loading') {
        renderRestaurantLoading(main, false);
        scheduleDetailCatalogReconciliation();
        return;
    }

    // If Laravel catalog already settled without this slug/ID, attempt single-record lookup once cleanly
    if (catalogSource === 'laravel' && catalogStatus === 'ready') {
        renderRestaurantLoading(main, false);
        refreshDetailAfterCatalogHydration();
        return;
    }

    applyResolvedDetailFallbackState(main, null, null);
}

// ==========================================
// Dashboard State & Empty-State Controllers
// ==========================================

/**
 * Updates upcoming reservation visibility based on current DOM presence.
 * Shows card and hides empty state when demo booking is present.
 */
function updateUpcomingReservationState() {
    const card = document.querySelector('[data-detail="upcoming-card"]');
    const emptyState = document.querySelector('[data-detail="upcoming-empty"]');

    if (!card && !emptyState) return;

    const hasUpcoming = !!(card && card.children.length > 0 && card.style.display !== 'none');

    if (hasUpcoming) {
        if (card) {
            card.style.display = '';
            card.removeAttribute('aria-hidden');
        }
        if (emptyState) {
            emptyState.style.display = 'none';
            emptyState.setAttribute('aria-hidden', 'true');
        }
    } else {
        if (card) {
            card.style.display = 'none';
            card.setAttribute('aria-hidden', 'true');
        }
        if (emptyState) {
            emptyState.style.display = 'flex';
            emptyState.removeAttribute('aria-hidden');
        }
    }
}

function updatePastAwaitingReservationState() {
    const section = document.querySelector('[data-detail="past-awaiting-section"]');
    const list = document.querySelector('[data-detail="past-awaiting-list"]');
    if (!section || !list) return;

    const hasPastAwaiting = list.querySelectorAll('.history-item').length > 0;
    if (hasPastAwaiting) {
        section.style.display = '';
        section.removeAttribute('aria-hidden');
        list.style.display = '';
        list.removeAttribute('aria-hidden');
    } else {
        section.style.display = 'none';
        section.setAttribute('aria-hidden', 'true');
        list.style.display = 'none';
        list.setAttribute('aria-hidden', 'true');
    }
}

/**
 * Updates reservation history visibility based on current DOM list items.
 * Shows history list and hides empty state when history items exist.
 */
function updateReservationHistoryState() {
    const list = document.querySelector('[data-detail="history-list"]');
    const emptyState = document.querySelector('[data-detail="history-empty"]');

    if (!list && !emptyState) return;

    const items = list ? list.querySelectorAll('.history-item') : [];
    const hasHistory = items.length > 0;

    if (hasHistory) {
        if (list) {
            list.style.display = '';
            list.removeAttribute('aria-hidden');
        }
        if (emptyState) {
            emptyState.style.display = 'none';
            emptyState.setAttribute('aria-hidden', 'true');
        }
    } else {
        if (list) {
            list.style.display = 'none';
            list.setAttribute('aria-hidden', 'true');
        }
        if (emptyState) {
            emptyState.style.display = 'flex';
            emptyState.removeAttribute('aria-hidden');
        }
    }
}

/**
 * Updates favorites grid visibility based on rendered card elements.
 * Shows grid and hides empty state when favorite cards exist.
 */
function updateFavoritesState() {
    const grid = document.querySelector('[data-detail="dashboard-favorites-grid"]');
    const emptyState = document.querySelector('[data-detail="dashboard-favorites-empty"]');

    if (!grid && !emptyState) return;

    const cards = grid ? grid.querySelectorAll('.restaurant-card') : [];
    const count = cards.length;
    const hasFavorites = count > 0;

    const countEl = document.querySelector('[data-detail="favorites-count"]');
    if (countEl) {
        countEl.textContent = count === 1 ? '1 Saved Restaurant' : `${count} Saved Restaurants`;
    }

    if (hasFavorites) {
        if (grid) {
            grid.style.display = '';
            grid.removeAttribute('aria-hidden');
        }
        if (emptyState) {
            emptyState.style.display = 'none';
            emptyState.setAttribute('aria-hidden', 'true');
        }
    } else {
        if (grid) {
            grid.style.display = 'none';
            grid.setAttribute('aria-hidden', 'true');
        }
        if (emptyState) {
            emptyState.style.display = 'flex';
            emptyState.removeAttribute('aria-hidden');
        }
    }
}

// ==========================================
// Dashboard Data Rendering Foundation
// ==========================================

/**
 * Renders the dashboard favorites grid from canonical data and updates empty state.
 */
function renderDashboardFavoritesGrid() {
    const favGrid = document.querySelector('[data-detail="dashboard-favorites-grid"]');
    if (!favGrid) return;
    const favoriteRestaurants = getFavoriteRestaurants();

    const fragment = document.createDocumentFragment();
    favoriteRestaurants.forEach(restaurant => {
        // Dashboard is in /pages/, so linkBase uses local page extension
        const linkBase = 'restaurant' + getPageExtension();
        fragment.appendChild(createRestaurantCard(restaurant, linkBase, true));
    });
    favGrid.innerHTML = '';
    favGrid.appendChild(fragment);
    initFavorites(favGrid);
    updateFavoritesState();
}

/**
 * Initializes dashboard data rendering for dashboard.html.
 * Renders persisted favorites from canonical BITEMAP_RESTAURANTS.
 * Aligns upcoming reservation restaurant identity with canonical data.
 * Controls section and empty-state visibility safely from local DOM state.
 * Does not implement fake accounts or backend booking.
 */
function initDashboard() {
    const dashboardHeader = $('.dashboard-header');
    if (!dashboardHeader) return;

    // 1. Render favorites grid from canonical data
    renderDashboardFavoritesGrid();

    // 2. Align upcoming reservation restaurant identity with canonical data
    const upcomingCard = document.querySelector('.upcoming-reservation-card');
    if (upcomingCard) {
        const id = upcomingCard.getAttribute('data-restaurant-id');
        const restaurant = id ? getRestaurantById(id) : null;
        if (restaurant) {
            upcomingCard.setAttribute('aria-label', 'Upcoming reservation at ' + restaurant.name);
            const upcomingName = upcomingCard.querySelector('[data-detail="upcoming-name"]');
            const upcomingCategory = upcomingCard.querySelector('[data-detail="upcoming-category"]');
            if (upcomingName) upcomingName.textContent = restaurant.name;
            if (upcomingCategory) {
                const parts = [restaurant.category];
                if (restaurant.cuisine) parts.push(restaurant.cuisine);
                upcomingCategory.textContent = parts.join(' · ');
            }
        }
    }

    // 3. Align reservation history restaurant identity with canonical data
    const historyItems = document.querySelectorAll('.history-item[data-restaurant-id]');
    historyItems.forEach(item => {
        const id = item.getAttribute('data-restaurant-id');
        const restaurant = getRestaurantById(id);
        if (restaurant) {
            const nameEl = item.querySelector('[data-detail="history-name"]');
            const categoryEl = item.querySelector('[data-detail="history-category"]');
            if (nameEl) nameEl.textContent = restaurant.name;
            if (categoryEl) {
                const parts = [restaurant.category];
                if (restaurant.cuisine) parts.push(restaurant.cuisine);
                categoryEl.textContent = parts.join(' · ');
            }
        }
    });

    // 4. Reconcile upcoming preview reservation cleanly with Catalog Store without deleting saved state
    const dashRefreshBtn = document.querySelector('[data-detail="dashboard-refresh-reservations-btn"]');
    if (dashRefreshBtn && !dashRefreshBtn.dataset.refreshBound) {
        dashRefreshBtn.dataset.refreshBound = 'true';
        dashRefreshBtn.addEventListener('click', (e) => {
            e.preventDefault();
            reconcileDashboardReservationPreview({ forceRefresh: true });
        });
    }
    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function' && !window.__bitemapDashboardPageshowBound) {
        window.__bitemapDashboardPageshowBound = true;
        window.addEventListener('pageshow', (e) => {
            if (e && e.persisted && loadReservationWallet().length > 0) {
                reconcileDashboardReservationPreview({ forceRefresh: true });
            }
        });
    }

    reconcileDashboardReservationPreview();
    if (getCatalogStatus() === 'initial' || getCatalogStatus() === 'loading') {
        scheduleDashboardCatalogReconciliation();
    }

    // 5. Reconcile live Laravel authenticated identity in Profile Summary (M4.1)
    reconcileDashboardAuthState();

    updateUpcomingReservationState();
    updatePastAwaitingReservationState();
    updateReservationHistoryState();
    updateFavoritesState();
}

// ==========================================
// M4.1 Authentication Client & UI Integration (Laravel Session + CSRF)
// ==========================================

const DEFAULT_LARAVEL_AUTH_API_BASE = '/backend/api/auth';
let activeAuthCsrfToken = '';
let activeAuthenticatedUser = null;
let authSessionWasActive = false;

function resolveAuthApiUrl(configuredBase = null) {
    let raw = configuredBase;
    if (raw === null || raw === undefined) {
        if (typeof window !== 'undefined') {
            if (window.BITEMAP_AUTH_API_BASE) {
                raw = window.BITEMAP_AUTH_API_BASE;
            } else if (window.BITEMAP_CONFIG && window.BITEMAP_CONFIG.authApiBase) {
                raw = window.BITEMAP_CONFIG.authApiBase;
            } else if (window.BITEMAP_API_BASE && typeof window.BITEMAP_API_BASE === 'string') {
                raw = window.BITEMAP_API_BASE.replace(/\/restaurants\/?$/i, '/auth');
            }
        }
    }
    const target = String(raw || DEFAULT_LARAVEL_AUTH_API_BASE).trim().replace(/\/+$/, '');
    if (
        target.startsWith('http://') ||
        target.startsWith('https://') ||
        target.startsWith('//') ||
        target.startsWith('/')
    ) {
        return target;
    }
    return getAssetPath(target).replace(/\/+$/, '');
}

function readXsrfCookieToken() {
    try {
        if (typeof document === 'undefined' || typeof document.cookie !== 'string') return '';
        const pairs = document.cookie.split(';');
        for (let i = 0; i < pairs.length; i++) {
            const part = pairs[i].trim();
            if (part.startsWith('XSRF-TOKEN=')) {
                return decodeURIComponent(part.slice('XSRF-TOKEN='.length));
            }
        }
    } catch (_) {}
    return '';
}

async function fetchAuthCsrfToken(forceRefresh = false) {
    if (!forceRefresh && activeAuthCsrfToken) {
        return activeAuthCsrfToken;
    }
    if (typeof fetch !== 'function') {
        return '';
    }

    try {
        const response = await fetch(`${resolveAuthApiUrl()}/csrf`, {
            method: 'GET',
            credentials: 'same-origin',
            headers: {
                Accept: 'application/json',
            },
        });
        if (!response) return '';
        let body = null;
        try {
            body = await response.json();
        } catch (_) {
            body = null;
        }
        if (body && typeof body.csrf_token === 'string' && body.csrf_token.trim()) {
            activeAuthCsrfToken = body.csrf_token.trim();
            return activeAuthCsrfToken;
        }
        const cookieToken = readXsrfCookieToken();
        if (cookieToken) {
            activeAuthCsrfToken = cookieToken;
            return activeAuthCsrfToken;
        }
    } catch (_) {}

    return activeAuthCsrfToken || readXsrfCookieToken() || '';
}

async function sendStatefulAuthPost(endpointPath, payload = {}, retryOnCsrf = true) {
    if (typeof fetch !== 'function') {
        return { status: 'network-error', httpStatus: 0, body: null, message: 'Network client is unavailable.' };
    }

    const csrfToken = await fetchAuthCsrfToken(!retryOnCsrf);
    const headers = {
        Accept: 'application/json',
        'Content-Type': 'application/json',
    };
    if (csrfToken) {
        headers['X-CSRF-TOKEN'] = csrfToken;
    } else {
        const xsrf = readXsrfCookieToken();
        if (xsrf) headers['X-XSRF-TOKEN'] = xsrf;
    }

    try {
        const response = await fetch(`${resolveAuthApiUrl()}${endpointPath}`, {
            method: 'POST',
            credentials: 'same-origin',
            headers,
            body: JSON.stringify(payload),
        });
        if (!response) {
            return { status: 'network-error', httpStatus: 0, body: null, message: 'No response from authentication service.' };
        }

        let body = null;
        try {
            body = await response.json();
        } catch (_) {
            body = null;
        }

        if (body && typeof body.csrf_token === 'string' && body.csrf_token.trim()) {
            activeAuthCsrfToken = body.csrf_token.trim();
        }

        if (response.status === 419 && retryOnCsrf) {
            activeAuthCsrfToken = '';
            return sendStatefulAuthPost(endpointPath, payload, false);
        }

        return {
            status: 'http',
            httpStatus: response.status,
            body,
            message: (body && typeof body.message === 'string' && body.message.trim()) ? body.message.trim() : '',
        };
    } catch (_) {
        return {
            status: 'network-error',
            httpStatus: 0,
            body: null,
            message: 'Unable to reach the authentication service. Please check your connection and try again.',
        };
    }
}

async function fetchCurrentAuthUser() {
    if (typeof fetch !== 'function') {
        return { status: 'network-error', httpStatus: 0, user: null, message: 'Network client is unavailable.' };
    }

    try {
        const response = await fetch(`${resolveAuthApiUrl()}/me`, {
            method: 'GET',
            credentials: 'same-origin',
            headers: {
                Accept: 'application/json',
            },
        });
        if (!response) {
            return { status: 'network-error', httpStatus: 0, user: null, message: 'No response from authentication service.' };
        }

        let body = null;
        try {
            body = await response.json();
        } catch (_) {
            body = null;
        }

        if (body && typeof body.csrf_token === 'string' && body.csrf_token.trim()) {
            activeAuthCsrfToken = body.csrf_token.trim();
        }

        if (response.status === 200 && body && body.status === 'success' && body.user) {
            activeAuthenticatedUser = body.user;
            authSessionWasActive = true;
            return { status: 'authenticated', httpStatus: 200, user: body.user, message: '' };
        }

        if (response.status === 401) {
            activeAuthenticatedUser = null;
            return {
                status: 'unauthenticated',
                httpStatus: 401,
                user: null,
                message: (body && body.message) || 'Authentication required.',
            };
        }

        return {
            status: 'error',
            httpStatus: response.status,
            user: null,
            message: (body && body.message) || 'Unable to verify session status.',
        };
    } catch (_) {
        return {
            status: 'network-error',
            httpStatus: 0,
            user: null,
            message: 'Unable to reach the authentication service.',
        };
    }
}

async function loginViaApi(credentials) {
    const cleanEmail = credentials && typeof credentials.email === 'string' ? credentials.email.trim().toLowerCase() : '';
    const rawPassword = credentials && typeof credentials.password === 'string' ? credentials.password : '';
    const remember = Boolean(credentials && credentials.remember);

    const res = await sendStatefulAuthPost('/login', {
        email: cleanEmail,
        password: rawPassword,
        remember,
    });

    if (res.status === 'http' && res.httpStatus === 200 && res.body && res.body.status === 'success' && res.body.user) {
        activeAuthenticatedUser = res.body.user;
        authSessionWasActive = true;
        return { status: 'authenticated', httpStatus: 200, user: res.body.user, message: res.message || 'Signed in successfully.' };
    }
    if (res.status === 'http' && res.httpStatus === 422) {
        return {
            status: 'validation-error',
            httpStatus: 422,
            user: null,
            errors: (res.body && res.body.errors) || {},
            message: res.message || 'Please check your email and password.',
        };
    }
    if (res.status === 'http' && res.httpStatus === 401) {
        return {
            status: 'invalid-credentials',
            httpStatus: 401,
            user: null,
            message: res.message || 'Invalid email or password.',
        };
    }
    if (res.status === 'http' && res.httpStatus === 429) {
        return {
            status: 'rate-limited',
            httpStatus: 429,
            user: null,
            message: res.message || 'Too many authentication attempts. Please wait a minute and try again.',
        };
    }

    return {
        status: res.status === 'network-error' ? 'network-error' : 'server-error',
        httpStatus: res.httpStatus,
        user: null,
        message: res.message || 'Unable to sign in right now. Please try again.',
    };
}

async function registerViaApi(payload) {
    const cleanName = payload && typeof payload.name === 'string' ? payload.name.trim() : '';
    const cleanEmail = payload && typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : '';
    const rawPassword = payload && typeof payload.password === 'string' ? payload.password : '';
    const rawConfirm = payload && typeof payload.password_confirmation === 'string' ? payload.password_confirmation : '';

    const res = await sendStatefulAuthPost('/register', {
        name: cleanName,
        email: cleanEmail,
        password: rawPassword,
        password_confirmation: rawConfirm,
    });

    if (res.status === 'http' && (res.httpStatus === 201 || res.httpStatus === 200) && res.body && res.body.status === 'success' && res.body.user) {
        activeAuthenticatedUser = res.body.user;
        authSessionWasActive = true;
        return { status: 'registered', httpStatus: res.httpStatus, user: res.body.user, message: res.message || 'Account created successfully.' };
    }
    if (res.status === 'http' && res.httpStatus === 422) {
        return {
            status: 'validation-error',
            httpStatus: 422,
            user: null,
            errors: (res.body && res.body.errors) || {},
            message: res.message || 'Please review the highlighted registration fields.',
        };
    }
    if (res.status === 'http' && res.httpStatus === 429) {
        return {
            status: 'rate-limited',
            httpStatus: 429,
            user: null,
            message: res.message || 'Too many registration attempts. Please wait a minute and try again.',
        };
    }

    return {
        status: res.status === 'network-error' ? 'network-error' : 'server-error',
        httpStatus: res.httpStatus,
        user: null,
        message: res.message || 'Unable to register right now. Please try again.',
    };
}

async function logoutViaApi() {
    const res = await sendStatefulAuthPost('/logout', {});
    activeAuthenticatedUser = null;
    authSessionWasActive = false;

    if (res.status === 'http' && (res.httpStatus === 200 || res.httpStatus === 401)) {
        return {
            status: 'logged-out',
            httpStatus: res.httpStatus,
            message: res.message || 'Signed out successfully.',
        };
    }

    return {
        status: res.status === 'network-error' ? 'network-error' : 'server-error',
        httpStatus: res.httpStatus,
        message: res.message || 'Unable to sign out right now. Please try again.',
    };
}

function showDashboardAuthBanner(message, kind = 'info') {
    const bannerEl = document.querySelector('[data-detail="dashboard-auth-banner"]');
    if (!bannerEl) return;
    if (!message) {
        bannerEl.textContent = '';
        bannerEl.style.display = 'none';
        bannerEl.removeAttribute('data-feedback-kind');
        return;
    }
    bannerEl.textContent = message;
    bannerEl.setAttribute('data-feedback-kind', kind);
    bannerEl.style.display = '';
}

function renderDashboardAuthIdentity(user, options = {}) {
    const nameEl = document.querySelector('[data-detail="profile-name"]');
    const emailEl = document.querySelector('[data-detail="profile-email"]');
    const roleEl = document.querySelector('[data-detail="profile-role"]');
    const restLabelEl = document.querySelector('[data-detail="profile-restaurant-label"]');
    const restValEl = document.querySelector('[data-detail="profile-restaurant"]');
    const signInBtn = document.querySelector('[data-detail="dashboard-signin-btn"]');
    const registerBtn = document.querySelector('[data-detail="dashboard-register-btn"]');
    const adminPortalBtn = document.querySelector('[data-detail="dashboard-admin-portal-btn"]');
    const manageBtn = document.querySelector('[data-detail="dashboard-manage-btn"]');
    const logoutBtn = document.querySelector('[data-detail="dashboard-logout-btn"]');
    const navAuthLink = document.querySelector('[data-auth-nav="signin"]');

    if (user && typeof user === 'object') {
        const cleanRole = typeof user.role === 'string' ? user.role.trim().toLowerCase() : 'customer';
        const roleLabel = (typeof user.role_label === 'string' && user.role_label.trim())
            ? user.role_label.trim()
            : (cleanRole.charAt(0).toUpperCase() + cleanRole.slice(1));

        if (nameEl) nameEl.textContent = user.name || 'Member';
        if (emailEl) emailEl.textContent = user.email || '—';
        if (roleEl) roleEl.textContent = roleLabel;

        if (restLabelEl && restValEl) {
            const assignedRest = user.restaurant_name || user.restaurant_slug || '';
            if (cleanRole === 'staff' && assignedRest) {
                restValEl.textContent = assignedRest;
                restLabelEl.style.display = '';
                restValEl.style.display = '';
            } else {
                restValEl.textContent = '—';
                restLabelEl.style.display = 'none';
                restValEl.style.display = 'none';
            }
        }

        if (signInBtn) signInBtn.style.display = 'none';
        if (registerBtn) registerBtn.style.display = 'none';
        if (adminPortalBtn) {
            adminPortalBtn.style.display = (cleanRole === 'admin' || cleanRole === 'staff') ? '' : 'none';
        }
        if (manageBtn) {
            if (cleanRole === 'admin' || cleanRole === 'staff') {
                manageBtn.style.display = '';
            } else {
                manageBtn.style.display = 'none';
            }
        }
        if (logoutBtn) {
            logoutBtn.style.display = '';
            logoutBtn.disabled = false;
            logoutBtn.textContent = 'Sign Out';
            if (!logoutBtn.dataset.logoutBound) {
                logoutBtn.dataset.logoutBound = 'true';
                logoutBtn.addEventListener('click', async () => {
                    if (logoutBtn.disabled) return;
                    logoutBtn.disabled = true;
                    logoutBtn.textContent = 'Signing Out…';
                    const outcome = await logoutViaApi();
                    if (outcome.status === 'logged-out') {
                        renderDashboardAuthIdentity(null);
                        showDashboardAuthBanner('You have signed out. Guest reservations remain saved in this browser.', 'info');
                    } else {
                        logoutBtn.disabled = false;
                        logoutBtn.textContent = 'Sign Out';
                        showDashboardAuthBanner(outcome.message, 'error');
                    }
                });
            }
        }

        if (navAuthLink) {
            navAuthLink.textContent = 'Sign Out';
            navAuthLink.setAttribute('href', '#profile-heading');
            if (!navAuthLink.dataset.navLogoutBound) {
                navAuthLink.dataset.navLogoutBound = 'true';
                navAuthLink.addEventListener('click', async (e) => {
                    if (!activeAuthenticatedUser) return;
                    e.preventDefault();
                    const outcome = await logoutViaApi();
                    if (outcome.status === 'logged-out') {
                        renderDashboardAuthIdentity(null);
                        showDashboardAuthBanner('You have signed out. Guest reservations remain saved in this browser.', 'info');
                    } else {
                        showDashboardAuthBanner(outcome.message, 'error');
                    }
                });
            }
        }
        return;
    }

    if (nameEl) nameEl.textContent = 'Guest';
    if (emailEl) emailEl.textContent = '—';
    if (roleEl) roleEl.textContent = 'Not signed in';
    if (restLabelEl && restValEl) {
        restValEl.textContent = '—';
        restLabelEl.style.display = 'none';
        restValEl.style.display = 'none';
    }
    if (signInBtn) signInBtn.style.display = '';
    if (registerBtn) registerBtn.style.display = '';
    if (adminPortalBtn) adminPortalBtn.style.display = 'none';
    if (manageBtn) manageBtn.style.display = 'none';
    if (logoutBtn) logoutBtn.style.display = 'none';
    if (navAuthLink) {
        navAuthLink.textContent = 'Sign In';
        navAuthLink.setAttribute('href', 'login.html');
    }

    if (options && options.expired) {
        showDashboardAuthBanner('Your session has expired. Please sign in again. Guest reservations remain saved in this browser.', 'warning');
    } else if (options && options.offline) {
        showDashboardAuthBanner('Authentication service unreachable. Guest reservations and local progress remain available.', 'info');
    }
}

async function reconcileDashboardAuthState() {
    if (typeof document === 'undefined') return null;
    const profileCard = document.querySelector('.profile-summary-card');
    const authNavLink = document.querySelector('[data-auth-nav="signin"]');
    if (!profileCard && !authNavLink) return null;

    const wasSignedIn = authSessionWasActive || Boolean(activeAuthenticatedUser);
    const outcome = await fetchCurrentAuthUser();

    if (outcome.status === 'authenticated' && outcome.user) {
        showDashboardAuthBanner('', 'info');
        renderDashboardAuthIdentity(outcome.user);
        return outcome.user;
    }

    if (outcome.status === 'unauthenticated') {
        authSessionWasActive = false;
        renderDashboardAuthIdentity(null, { expired: wasSignedIn });
        return null;
    }

    renderDashboardAuthIdentity(null, { offline: true });
    return null;
}

function initAuth() {
    const authCard = $('.customer-auth-card');
    if (!authCard) return;

    const form = $('.auth-form', authCard);
    if (!form || form.dataset.authBound) return;
    form.dataset.authBound = 'true';

    const submitBtn = form.querySelector('button[type="submit"]');
    const isRegister = Boolean(form.querySelector('#full-name'));
    const defaultSubmitLabel = submitBtn ? submitBtn.textContent.trim() : (isRegister ? 'Create Account' : 'Log In');

    function setAuthSubmitLock(locked) {
        if (locked) {
            form.dataset.authSubmitting = 'true';
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.setAttribute('aria-disabled', 'true');
                submitBtn.textContent = isRegister ? 'Creating Account…' : 'Signing In…';
            }
        } else {
            delete form.dataset.authSubmitting;
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.removeAttribute('aria-disabled');
                submitBtn.textContent = defaultSubmitLabel;
            }
        }
    }

    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function' && !form.dataset.authPageshowBound) {
        form.dataset.authPageshowBound = 'true';
        window.addEventListener('pageshow', () => {
            setAuthSubmitLock(false);
        });
    }

    function showAuthBanner(message, kind = 'error') {
        let banner = form.querySelector('[data-detail="auth-form-feedback"]') || authCard.querySelector('.auth-status-banner');
        if (!message) {
            if (banner) {
                banner.textContent = '';
                banner.style.display = 'none';
                banner.removeAttribute('data-feedback-kind');
            }
            return;
        }
        if (!banner) {
            banner = document.createElement('div');
            banner.className = 'auth-form-feedback auth-status-banner';
            banner.setAttribute('data-detail', 'auth-form-feedback');
            banner.setAttribute('role', 'alert');
            banner.setAttribute('aria-live', 'polite');
            form.insertBefore(banner, form.firstChild);
        }
        banner.textContent = message;
        banner.setAttribute('data-feedback-kind', kind);
        banner.style.display = '';
    }

    function clearFieldError(input) {
        input.classList.remove('is-error');
        input.removeAttribute('aria-invalid');
        const parent = input.closest('.form-group') || input.parentNode;
        const errEl = parent ? parent.querySelector('.form-error-msg') : null;
        if (errEl) errEl.remove();
        input.removeAttribute('aria-describedby');
    }

    function setFieldError(input, message) {
        clearFieldError(input);
        input.classList.add('is-error');
        input.setAttribute('aria-invalid', 'true');
        const errorId = (input.id || 'field') + '-error';
        input.setAttribute('aria-describedby', errorId);

        const msgEl = document.createElement('span');
        msgEl.id = errorId;
        msgEl.className = 'form-error-msg';
        msgEl.setAttribute('role', 'alert');
        msgEl.textContent = message;
        input.insertAdjacentElement('afterend', msgEl);
    }

    const inputs = form.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            if (input.classList.contains('is-error')) {
                clearFieldError(input);
            }
        });
    });

    // Proactively acquire initial CSRF cookie/token when auth page initializes
    fetchAuthCsrfToken();

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (form.dataset.authSubmitting === 'true') return;

        inputs.forEach(input => clearFieldError(input));
        showAuthBanner('', 'info');

        let hasError = false;
        let firstInvalidInput = null;

        const nameInput = form.querySelector('#full-name');
        const nameVal = nameInput ? nameInput.value.trim() : '';
        if (nameInput) {
            if (!nameVal) {
                setFieldError(nameInput, 'Please enter your full name.');
                hasError = true;
                if (!firstInvalidInput) firstInvalidInput = nameInput;
            } else if (nameVal.length > 120) {
                setFieldError(nameInput, 'Full name must be 120 characters or fewer.');
                hasError = true;
                if (!firstInvalidInput) firstInvalidInput = nameInput;
            }
        }

        const emailInput = form.querySelector('#email');
        const emailVal = emailInput ? emailInput.value.trim().toLowerCase() : '';
        if (emailInput) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailVal) {
                setFieldError(emailInput, 'Email address is required.');
                hasError = true;
                if (!firstInvalidInput) firstInvalidInput = emailInput;
            } else if (!emailRegex.test(emailVal)) {
                setFieldError(emailInput, 'Please enter a valid email address.');
                hasError = true;
                if (!firstInvalidInput) firstInvalidInput = emailInput;
            }
        }

        const passwordInput = form.querySelector('#password');
        const passVal = passwordInput ? passwordInput.value : '';
        if (passwordInput) {
            if (!passVal) {
                setFieldError(passwordInput, 'Password is required.');
                hasError = true;
                if (!firstInvalidInput) firstInvalidInput = passwordInput;
            } else if (passVal.length < 8) {
                setFieldError(passwordInput, 'Password must be at least 8 characters long.');
                hasError = true;
                if (!firstInvalidInput) firstInvalidInput = passwordInput;
            }
        }

        const confirmInput = form.querySelector('#password-confirm');
        const confirmVal = confirmInput ? confirmInput.value : '';
        if (confirmInput) {
            if (!confirmVal) {
                setFieldError(confirmInput, 'Please confirm your password.');
                hasError = true;
                if (!firstInvalidInput) firstInvalidInput = confirmInput;
            } else if (confirmVal !== passVal) {
                setFieldError(confirmInput, 'Passwords do not match.');
                hasError = true;
                if (!firstInvalidInput) firstInvalidInput = confirmInput;
            }
        }

        // Always clear password inputs immediately on submit for security hygiene
        const passwordInputs = form.querySelectorAll('input[type="password"]');
        passwordInputs.forEach(p => { p.value = ''; });

        if (hasError) {
            if (firstInvalidInput && typeof firstInvalidInput.focus === 'function') firstInvalidInput.focus();
            return;
        }

        setAuthSubmitLock(true);

        const outcome = isRegister
            ? await registerViaApi({
                name: nameVal,
                email: emailVal,
                password: passVal,
                password_confirmation: confirmVal,
            })
            : await loginViaApi({
                email: emailVal,
                password: passVal,
            });

        if (outcome.status === 'registered' || outcome.status === 'authenticated') {
            showAuthBanner(outcome.message || 'Signed in successfully.', 'success');
            if (typeof window !== 'undefined' && window.location) {
                window.location.href = 'dashboard.html';
            }
            return;
        }

        setAuthSubmitLock(false);

        if (outcome.status === 'validation-error' && outcome.errors && typeof outcome.errors === 'object') {
            const fieldMap = {
                name: nameInput,
                email: emailInput,
                password: passwordInput,
                password_confirmation: confirmInput,
            };
            let firstBackendInvalid = null;
            Object.keys(outcome.errors).forEach(key => {
                const msgs = Array.isArray(outcome.errors[key]) ? outcome.errors[key] : [String(outcome.errors[key] || '')];
                const msg = msgs.find(m => typeof m === 'string' && m.trim()) || '';
                if (msg && fieldMap[key]) {
                    setFieldError(fieldMap[key], msg);
                    if (!firstBackendInvalid) firstBackendInvalid = fieldMap[key];
                }
            });
            showAuthBanner(outcome.message || 'Please check your entered details and try again.', 'error');
            if (firstBackendInvalid && typeof firstBackendInvalid.focus === 'function') {
                firstBackendInvalid.focus();
            }
            return;
        }

        showAuthBanner(outcome.message || 'Authentication failed. Please try again.', 'error');
    });
}

// ==========================================
// M4.2 Admin & Staff Operational Reservation Portal
// ==========================================

const ADMIN_ABORT_REF = { controller: null };
const adminPortalState = {
    initialized: false,
    user: null,
    scope: null,
    summary: {
        total: 0,
        pending: 0,
        confirmed: 0,
        completed: 0,
        rejected: 0,
        cancelled: 0,
        no_show: 0,
    },
    restaurants: [],
    reservations: [],
    meta: { current_page: 1, last_page: 1, per_page: 20, total: 0 },
    filters: {
        status: '',
        date: '',
        restaurant: '',
        q: '',
        page: 1,
    },
    selectedBookingCode: '',
    pendingConfirmAction: null,
    inFlightActions: new Set(),
    loading: false,
    loadSeq: 0,
};

function resolveAdminReservationsApiUrl(configuredBase = null) {
    let raw = configuredBase;
    if (raw === null || raw === undefined) {
        if (typeof window !== 'undefined') {
            if (window.BITEMAP_ADMIN_RESERVATIONS_API_BASE) {
                raw = window.BITEMAP_ADMIN_RESERVATIONS_API_BASE;
            } else if (window.BITEMAP_CONFIG && window.BITEMAP_CONFIG.adminReservationsApiBase) {
                raw = window.BITEMAP_CONFIG.adminReservationsApiBase;
            } else if (window.BITEMAP_API_BASE && typeof window.BITEMAP_API_BASE === 'string') {
                raw = window.BITEMAP_API_BASE.replace(/\/restaurants\/?$/i, '/admin/reservations');
            }
        }
    }

    const fallbackUrl = resolveAuthApiUrl().replace(/\/auth\/?$/i, '/admin/reservations');
    const target = String(raw || fallbackUrl || '/backend/api/admin/reservations').trim().replace(/\/+$/, '');
    if (
        target.startsWith('http://') ||
        target.startsWith('https://') ||
        target.startsWith('//') ||
        target.startsWith('/')
    ) {
        return target;
    }
    return getAssetPath(target).replace(/\/+$/, '');
}

async function fetchAdminReservationsFromApi(filters = {}, signal = null) {
    if (typeof fetch !== 'function') {
        return { status: 'network-error', httpStatus: 0, body: null, message: 'Network client is unavailable.' };
    }

    const params = new URLSearchParams();
    const cleanStatus = typeof filters.status === 'string' ? filters.status.trim().toLowerCase() : '';
    const cleanDate = typeof filters.date === 'string' ? filters.date.trim() : '';
    const cleanRestaurant = typeof filters.restaurant === 'string' ? filters.restaurant.trim() : '';
    const cleanSearch = typeof filters.q === 'string' ? filters.q.trim() : '';
    const pageNum = Number(filters.page) > 0 ? Math.floor(Number(filters.page)) : 1;

    if (cleanStatus && cleanStatus !== 'all') params.set('status', cleanStatus);
    if (cleanDate) params.set('date', cleanDate);
    if (cleanRestaurant && cleanRestaurant !== 'all') params.set('restaurant', cleanRestaurant);
    if (cleanSearch) params.set('q', cleanSearch);
    if (pageNum > 1) params.set('page', String(pageNum));

    const qs = params.toString();
    const url = `${resolveAdminReservationsApiUrl()}${qs ? `?${qs}` : ''}`;

    try {
        const fetchInit = {
            method: 'GET',
            credentials: 'same-origin',
            headers: {
                Accept: 'application/json',
            },
        };
        if (signal) fetchInit.signal = signal;

        const response = await fetch(url, fetchInit);
        if (signal && signal.aborted) {
            return { status: 'aborted', httpStatus: 0, body: null, message: '' };
        }
        if (!response) {
            return { status: 'network-error', httpStatus: 0, body: null, message: 'No response from operational service.' };
        }

        let body = null;
        try {
            body = await response.json();
        } catch (_) {
            body = null;
        }

        if (response.status === 200 && body && body.status === 'success') {
            return { status: 'ok', httpStatus: 200, body, message: '' };
        }
        if (response.status === 401) {
            return {
                status: 'unauthenticated',
                httpStatus: 401,
                body,
                message: (body && body.message) || 'Your operator session has expired. Please sign in again.',
            };
        }
        if (response.status === 403) {
            return {
                status: 'forbidden',
                httpStatus: 403,
                body,
                message: (body && body.message) || 'You are not authorized to access reservation operations.',
            };
        }
        if (response.status === 422) {
            return {
                status: 'validation-error',
                httpStatus: 422,
                body,
                message: (body && body.message) || 'One or more filter values are invalid.',
            };
        }
        if (response.status === 429) {
            return {
                status: 'rate-limited',
                httpStatus: 429,
                body,
                message: (body && body.message) || 'Too many requests. Please wait a moment and try again.',
            };
        }

        return {
            status: 'server-error',
            httpStatus: response.status,
            body,
            message: (body && body.message) || 'Unable to load reservations right now.',
        };
    } catch (err) {
        if (err && err.name === 'AbortError') {
            return { status: 'aborted', httpStatus: 0, body: null, message: '' };
        }
        return {
            status: 'network-error',
            httpStatus: 0,
            body: null,
            message: 'Unable to reach the reservation server. Check your connection and try again.',
        };
    }
}

async function updateAdminReservationStatusViaApi(bookingCode, payload = {}, retryOnCsrf = true) {
    const cleanCode = typeof bookingCode === 'string' ? bookingCode.trim().toUpperCase() : '';
    const targetStatus = payload && typeof payload.status === 'string' ? payload.status.trim().toLowerCase() : '';
    if (!isValidPublicBookingCode(cleanCode) || !targetStatus) {
        return { status: 'validation-error', httpStatus: 422, reservation: null, body: null, message: 'Invalid booking code or target status.' };
    }
    if (typeof fetch !== 'function') {
        return { status: 'network-error', httpStatus: 0, reservation: null, body: null, message: 'Network client is unavailable.' };
    }

    const csrfToken = await fetchAuthCsrfToken(!retryOnCsrf);
    const headers = {
        Accept: 'application/json',
        'Content-Type': 'application/json',
    };
    if (csrfToken) {
        headers['X-CSRF-TOKEN'] = csrfToken;
    } else {
        const xsrf = readXsrfCookieToken();
        if (xsrf) headers['X-XSRF-TOKEN'] = xsrf;
    }

    const bodyPayload = {
        status: targetStatus,
    };
    if (typeof payload.status_note === 'string' && payload.status_note.trim()) {
        bodyPayload.status_note = payload.status_note.trim();
    }
    if (typeof payload.cancellation_reason === 'string' && payload.cancellation_reason.trim()) {
        bodyPayload.cancellation_reason = payload.cancellation_reason.trim();
    }

    try {
        const response = await fetch(`${resolveAdminReservationsApiUrl()}/${encodeURIComponent(cleanCode)}/status`, {
            method: 'PATCH',
            credentials: 'same-origin',
            headers,
            body: JSON.stringify(bodyPayload),
        });
        if (!response) {
            return { status: 'network-error', httpStatus: 0, reservation: null, body: null, message: 'No response from operational service.' };
        }

        let body = null;
        try {
            body = await response.json();
        } catch (_) {
            body = null;
        }

        if (body && typeof body.csrf_token === 'string' && body.csrf_token.trim()) {
            activeAuthCsrfToken = body.csrf_token.trim();
        }

        if (response.status === 419 && retryOnCsrf) {
            activeAuthCsrfToken = '';
            return updateAdminReservationStatusViaApi(cleanCode, payload, false);
        }

        const reservation = body && body.data ? body.data : null;

        if (response.status === 200 && body && body.status === 'success' && reservation) {
            return {
                status: 'updated',
                httpStatus: 200,
                reservation,
                body,
                message: body.message || 'Reservation status updated.',
            };
        }
        if (response.status === 409) {
            return {
                status: 'rejected-transition',
                httpStatus: 409,
                reservation,
                body,
                message: (body && body.message) || 'This reservation cannot be updated from its current status.',
            };
        }
        if (response.status === 401) {
            return {
                status: 'unauthenticated',
                httpStatus: 401,
                reservation: null,
                body,
                message: (body && body.message) || 'Your operator session has expired. Please sign in again.',
            };
        }
        if (response.status === 403) {
            return {
                status: 'forbidden',
                httpStatus: 403,
                reservation: null,
                body,
                message: (body && body.message) || 'You are not authorized to update this reservation.',
            };
        }
        if (response.status === 404) {
            return {
                status: 'not-found',
                httpStatus: 404,
                reservation: null,
                body,
                message: (body && body.message) || 'Reservation not found.',
            };
        }
        if (response.status === 422) {
            return {
                status: 'validation-error',
                httpStatus: 422,
                reservation: null,
                body,
                message: (body && body.message) || 'Validation error while updating reservation status.',
            };
        }
        if (response.status === 429) {
            return {
                status: 'rate-limited',
                httpStatus: 429,
                reservation: null,
                body,
                message: (body && body.message) || 'Too many requests. Please wait a moment and try again.',
            };
        }

        return {
            status: 'server-error',
            httpStatus: response.status,
            reservation: null,
            body,
            message: (body && body.message) || 'Unable to update reservation status right now.',
        };
    } catch (_) {
        return {
            status: 'network-error',
            httpStatus: 0,
            reservation: null,
            body: null,
            message: 'Unable to reach the reservation server. Check your connection and try again.',
        };
    }
}

function getAdminActionDescriptor(targetStatus) {
    switch (targetStatus) {
        case 'confirmed':
            return {
                targetStatus: 'confirmed',
                label: 'Confirm Reservation',
                pendingLabel: 'Confirming…',
                buttonClass: 'btn btn-primary py-2 px-4 text-xs',
                requiresConfirmBox: false,
            };
        case 'completed':
            return {
                targetStatus: 'completed',
                label: 'Complete / Check In',
                pendingLabel: 'Completing…',
                buttonClass: 'btn btn-primary py-2 px-4 text-xs',
                requiresConfirmBox: true,
                confirmTitle: 'Complete Reservation & Check In Guest',
                confirmDesc: 'Marks this booking as completed. Completed reservations cannot be reopened.',
                reasonLabel: 'Check-in / Completion Note (Optional)',
                reasonPlaceholder: 'Optional arrival or table note (max 255 chars)',
            };
        case 'rejected':
            return {
                targetStatus: 'rejected',
                label: 'Decline',
                pendingLabel: 'Declining…',
                buttonClass: 'btn btn-outline py-2 px-4 text-xs',
                requiresConfirmBox: true,
                confirmTitle: 'Decline Reservation Request',
                confirmDesc: 'Declining informs the guest that this request cannot be accommodated and cannot be undone.',
                reasonLabel: 'Decline Reason (Recommended, max 255 chars)',
                reasonPlaceholder: 'e.g., Dining room fully booked for requested slot',
            };
        case 'no_show':
            return {
                targetStatus: 'no_show',
                label: 'Mark No-Show',
                pendingLabel: 'Recording…',
                buttonClass: 'btn btn-outline py-2 px-4 text-xs',
                requiresConfirmBox: true,
                confirmTitle: 'Record Guest No-Show',
                confirmDesc: 'Marks this confirmed reservation as a no-show and closes further check-in actions.',
                reasonLabel: 'No-Show Note (Optional)',
                reasonPlaceholder: 'e.g., Party did not arrive after 30 minutes',
            };
        case 'cancelled':
            return {
                targetStatus: 'cancelled',
                label: 'Cancel Reservation',
                pendingLabel: 'Cancelling…',
                buttonClass: 'btn btn-outline py-2 px-4 text-xs',
                requiresConfirmBox: true,
                confirmTitle: 'Cancel Reservation on Behalf of Restaurant',
                confirmDesc: 'Cancelling closes this booking permanently and records your operator role as the cancellation actor.',
                reasonLabel: 'Cancellation Reason (Recommended, max 255 chars)',
                reasonPlaceholder: 'e.g., Guest called to cancel or schedule conflict',
            };
        default:
            return null;
    }
}

function initAdmin() {
    const adminMain = $('.admin-main');
    if (!adminMain) return;

    const ext = getDetailAndExploreExtension();
    const homeNavLink = document.querySelector('[data-admin="nav-home-link"]');
    if (homeNavLink) homeNavLink.setAttribute('href', `../index${ext}`);
    const gateExploreLink = document.querySelector('[data-admin="gate-explore-link"]');
    if (gateExploreLink) gateExploreLink.setAttribute('href', `explore${ext}`);

    const sidebarNav = $('.admin-nav');
    if (sidebarNav && !sidebarNav.dataset.adminBound) {
        sidebarNav.dataset.adminBound = 'true';
        const navLinks = sidebarNav.querySelectorAll('a[href^="#"]');

        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const targetId = link.getAttribute('href').slice(1);
                const targetEl = document.getElementById(targetId);
                if (targetEl) {
                    e.preventDefault();
                    navLinks.forEach(l => {
                        l.removeAttribute('aria-current');
                    });
                    link.setAttribute('aria-current', 'page');

                    if (typeof targetEl.scrollIntoView === 'function') {
                        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                    if (typeof window !== 'undefined' && window.history && typeof window.history.replaceState === 'function') {
                        window.history.replaceState(null, '', '#' + targetId);
                    }
                }
            });
        });
    }

    if (adminMain.dataset.adminPortalBound) return;
    adminMain.dataset.adminPortalBound = 'true';

    // Reset module state on fresh page boot
    adminPortalState.initialized = true;
    adminPortalState.user = null;
    adminPortalState.scope = null;
    adminPortalState.reservations = [];
    adminPortalState.restaurants = [];
    adminPortalState.selectedBookingCode = '';
    adminPortalState.pendingConfirmAction = null;
    adminPortalState.inFlightActions = new Set();
    adminPortalState.filters = { status: '', date: '', restaurant: '', q: '', page: 1 };

    const els = {
        sidebarRole: document.querySelector('[data-admin="sidebar-role"]'),
        pageTitle: document.querySelector('[data-admin="page-title"]'),
        pageSubtitle: document.querySelector('[data-admin="page-subtitle"]'),
        topbarCrudBtn: document.querySelector('[data-admin="topbar-crud-btn"]'),
        refreshBtn: document.querySelector('[data-admin="refresh-btn"]'),
        logoutBtn: document.querySelector('[data-admin="logout-btn"]'),
        topbarSignInBtn: document.querySelector('[data-admin="topbar-signin-btn"]'),
        accessGate: document.querySelector('[data-admin="access-gate"]'),
        gateBadge: document.querySelector('[data-admin="gate-badge"]'),
        gateTitle: document.querySelector('[data-admin="gate-title"]'),
        gateMessage: document.querySelector('[data-admin="gate-message"]'),
        gateActions: document.querySelector('[data-admin="gate-actions"]'),
        gateSignInLink: document.querySelector('[data-admin="gate-signin-link"]'),
        gateDashboardLink: document.querySelector('[data-admin="gate-dashboard-link"]'),
        workspace: document.querySelector('[data-admin="workspace"]'),
        scopePill: document.querySelector('[data-admin="scope-pill"]'),
        scopeRoleLabel: document.querySelector('[data-admin="scope-role-label"]'),
        scopeRestName: document.querySelector('[data-admin="scope-restaurant-name"]'),
        scopeDesc: document.querySelector('[data-admin="scope-description"]'),
        countTotal: document.querySelector('[data-admin="count-total"]'),
        countPending: document.querySelector('[data-admin="count-pending"]'),
        countConfirmed: document.querySelector('[data-admin="count-confirmed"]'),
        countCompleted: document.querySelector('[data-admin="count-completed"]'),
        countRejected: document.querySelector('[data-admin="count-rejected"]'),
        countCancelled: document.querySelector('[data-admin="count-cancelled"]'),
        countNoShow: document.querySelector('[data-admin="count-noshow"]'),
        queueMeta: document.querySelector('[data-admin="queue-meta"]'),
        feedback: document.querySelector('[data-admin="feedback"]'),
        filterForm: document.querySelector('[data-admin="filter-form"]'),
        restFilterGroup: document.querySelector('[data-admin="restaurant-filter-group"]'),
        filterRestSelect: document.querySelector('[data-admin="filter-restaurant"]'),
        filterStatusSelect: document.querySelector('[data-admin="filter-status"]'),
        filterDateInput: document.querySelector('[data-admin="filter-date"]'),
        filterSearchInput: document.querySelector('[data-admin="filter-search"]'),
        resetFiltersBtn: document.querySelector('[data-admin="reset-filters-btn"]'),
        listLoading: document.querySelector('[data-admin="list-loading"]'),
        listError: document.querySelector('[data-admin="list-error"]'),
        listErrorText: document.querySelector('[data-admin="list-error-text"]'),
        listRetryBtn: document.querySelector('[data-admin="list-retry-btn"]'),
        listEmpty: document.querySelector('[data-admin="list-empty"]'),
        listEmptyDesc: document.querySelector('[data-admin="list-empty-desc"]'),
        reservationList: document.querySelector('[data-admin="reservation-list"]'),
        pagination: document.querySelector('[data-admin="pagination"]'),
        pagePrevBtn: document.querySelector('[data-admin="page-prev-btn"]'),
        pageNextBtn: document.querySelector('[data-admin="page-next-btn"]'),
        pageInfo: document.querySelector('[data-admin="page-info"]'),
        detailCode: document.querySelector('[data-admin="detail-code"]'),
        detailBadge: document.querySelector('[data-admin="detail-status-badge"]'),
        detailPlaceholder: document.querySelector('[data-admin="detail-placeholder"]'),
        detailBody: document.querySelector('[data-admin="detail-body"]'),
        detailRest: document.querySelector('[data-admin="detail-restaurant"]'),
        detailGuest: document.querySelector('[data-admin="detail-guest"]'),
        detailPhone: document.querySelector('[data-admin="detail-phone"]'),
        detailEmail: document.querySelector('[data-admin="detail-email"]'),
        detailSchedule: document.querySelector('[data-admin="detail-schedule"]'),
        detailGuests: document.querySelector('[data-admin="detail-guests"]'),
        detailNotes: document.querySelector('[data-admin="detail-notes"]'),
        detailConfirmedAt: document.querySelector('[data-admin="detail-confirmed-at"]'),
        detailStatusNote: document.querySelector('[data-admin="detail-status-note"]'),
        detailCancelLabel: document.querySelector('[data-admin="detail-cancel-label"]'),
        detailCancelInfo: document.querySelector('[data-admin="detail-cancel-info"]'),
        detailNoteGroup: document.querySelector('[data-admin="detail-note-group"]'),
        detailNoteInput: document.querySelector('[data-admin="detail-note-input"]'),
        detailActions: document.querySelector('[data-admin="detail-actions"]'),
        confirmBox: document.querySelector('[data-admin="action-confirm-box"]'),
        confirmTitle: document.querySelector('[data-admin="action-confirm-title"]'),
        confirmDesc: document.querySelector('[data-admin="action-confirm-desc"]'),
        confirmReasonLabel: document.querySelector('[data-admin="action-confirm-reason-label"]'),
        confirmReasonInput: document.querySelector('[data-admin="action-confirm-reason"]'),
        confirmSubmitBtn: document.querySelector('[data-admin="action-confirm-submit"]'),
        confirmCancelBtn: document.querySelector('[data-admin="action-confirm-cancel"]'),
        detailTerminalHint: document.querySelector('[data-admin="detail-terminal-hint"]'),
    };

    function showAdminFeedback(message, kind = 'info') {
        if (!els.feedback) return;
        if (!message) {
            els.feedback.textContent = '';
            els.feedback.style.display = 'none';
            els.feedback.removeAttribute('data-feedback-kind');
            return;
        }
        els.feedback.textContent = message;
        els.feedback.setAttribute('data-feedback-kind', kind);
        els.feedback.style.display = '';
    }

    function showAccessGate(mode, messageOverride = '') {
        adminPortalState.reservations = [];
        adminPortalState.selectedBookingCode = '';
        adminPortalState.pendingConfirmAction = null;

        if (els.workspace) {
            els.workspace.style.display = 'none';
            els.workspace.setAttribute('aria-hidden', 'true');
        }
        if (els.accessGate) {
            els.accessGate.style.display = '';
        }

        const isSignedInCustomer = mode === 'forbidden' || mode === 'customer';
        if (els.topbarCrudBtn) els.topbarCrudBtn.style.display = 'none';
        if (els.refreshBtn) els.refreshBtn.style.display = 'none';
        if (els.logoutBtn) els.logoutBtn.style.display = isSignedInCustomer ? '' : 'none';
        if (els.topbarSignInBtn) els.topbarSignInBtn.style.display = isSignedInCustomer ? 'none' : '';

        if (mode === 'loading') {
            if (els.gateBadge) els.gateBadge.textContent = 'Session Check';
            if (els.gateTitle) els.gateTitle.textContent = 'Verifying operator session…';
            if (els.gateMessage) els.gateMessage.textContent = 'Checking your authenticated BiteMap role and restaurant access permissions.';
            if (els.gateActions) els.gateActions.style.display = 'none';
            return;
        }

        if (els.gateActions) els.gateActions.style.display = 'flex';

        if (isSignedInCustomer) {
            if (els.gateBadge) els.gateBadge.textContent = 'Access Restricted';
            if (els.gateTitle) els.gateTitle.textContent = 'Staff or Administrator Role Required';
            if (els.gateMessage) {
                els.gateMessage.textContent = messageOverride || 'Your current account is registered as a Customer and cannot access restaurant reservation operations.';
            }
            if (els.gateSignInLink) els.gateSignInLink.style.display = 'none';
            if (els.gateDashboardLink) els.gateDashboardLink.style.display = '';
            return;
        }

        if (mode === 'network-error') {
            if (els.gateBadge) els.gateBadge.textContent = 'Service Unavailable';
            if (els.gateTitle) els.gateTitle.textContent = 'Unable to Verify Operator Session';
            if (els.gateMessage) {
                els.gateMessage.textContent = messageOverride || 'The authentication service could not be reached right now. Please try again.';
            }
            if (els.gateSignInLink) els.gateSignInLink.style.display = '';
            if (els.gateDashboardLink) els.gateDashboardLink.style.display = '';
            return;
        }

        if (els.sidebarRole) els.sidebarRole.textContent = 'Portal';
        if (els.pageSubtitle) els.pageSubtitle.textContent = 'Verify your operator session to manage incoming and confirmed guest reservations.';
        if (els.gateBadge) els.gateBadge.textContent = 'Sign-In Required';
        if (els.gateTitle) els.gateTitle.textContent = 'Operator Sign-In Required';
        if (els.gateMessage) {
            els.gateMessage.textContent = messageOverride || 'Please sign in with an authorized Restaurant Staff or Administrator account to view and manage reservations.';
        }
        if (els.gateSignInLink) els.gateSignInLink.style.display = '';
        if (els.gateDashboardLink) els.gateDashboardLink.style.display = '';
    }

    function formatDisplayTimestamp(isoString) {
        if (!isoString || typeof isoString !== 'string') return '—';
        const d = new Date(isoString);
        if (Number.isNaN(d.getTime())) return isoString;
        try {
            return new Intl.DateTimeFormat('en-GB', {
                timeZone: 'Asia/Jakarta',
                day: '2-digit',
                month: 'short',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                hour12: false,
            }).format(d) + ' WIB';
        } catch (_) {
            return isoString;
        }
    }

    function closeActionConfirmBox() {
        adminPortalState.pendingConfirmAction = null;
        if (els.confirmBox) els.confirmBox.style.display = 'none';
        if (els.confirmReasonInput) els.confirmReasonInput.value = '';
        if (els.confirmSubmitBtn) {
            els.confirmSubmitBtn.disabled = false;
            els.confirmSubmitBtn.textContent = 'Confirm Action';
        }
    }

    function renderAdminSummaryAndScope() {
        const user = adminPortalState.user;
        const scope = adminPortalState.scope || {};
        const role = (scope.role || (user && user.role) || 'staff').toLowerCase();
        const isAdmin = role === 'admin';

        if (els.sidebarRole) els.sidebarRole.textContent = isAdmin ? 'Admin' : 'Staff';
        if (els.pageTitle) els.pageTitle.textContent = 'Reservation Operations';
        if (els.pageSubtitle && user) {
            const restName = scope.restaurant_name || user.restaurant_name || '';
            els.pageSubtitle.textContent = isAdmin
                ? `Signed in as ${user.name || 'Administrator'} (Administrator • Cross-restaurant view)`
                : `Signed in as ${user.name || 'Staff'} (${restName ? `Staff • ${restName}` : 'Staff • No restaurant assigned'})`;
        }

        if (els.scopePill) els.scopePill.textContent = isAdmin ? 'Administrator Scope' : 'Staff Scope';
        if (els.scopeRoleLabel) els.scopeRoleLabel.textContent = isAdmin ? 'Cross-Restaurant Access' : 'Assigned Restaurant';

        if (isAdmin) {
            if (els.scopeRestName) els.scopeRestName.textContent = 'All Partner Restaurants';
            if (els.scopeDesc) els.scopeDesc.textContent = 'Filter reservations across any restaurant and perform lifecycle updates. Manage restaurant listings via /backend/restaurants.';
        } else {
            const assignedName = scope.restaurant_name || (user && user.restaurant_name) || 'No Assigned Restaurant';
            const assignedSlug = scope.restaurant_slug || (user && user.restaurant_slug) || '';
            if (els.scopeRestName) els.scopeRestName.textContent = assignedName;
            if (els.scopeDesc) {
                els.scopeDesc.textContent = assignedSlug
                    ? `Strictly scoped to ${assignedName} (${assignedSlug}). Requests outside your restaurant are blocked by server policy.`
                    : 'No restaurant is currently assigned to your staff account. Contact an administrator to assign your venue.';
            }
        }

        if (els.restFilterGroup) {
            els.restFilterGroup.style.display = isAdmin ? '' : 'none';
        }
        if (isAdmin && els.filterRestSelect) {
            const prevVal = adminPortalState.filters.restaurant || '';
            els.filterRestSelect.innerHTML = '';
            const allOpt = document.createElement('option');
            allOpt.value = '';
            allOpt.textContent = 'All Restaurants';
            els.filterRestSelect.appendChild(allOpt);
            (adminPortalState.restaurants || []).forEach(r => {
                if (!r || !r.slug) return;
                const opt = document.createElement('option');
                opt.value = r.slug;
                opt.textContent = r.name || r.slug;
                els.filterRestSelect.appendChild(opt);
            });
            els.filterRestSelect.value = prevVal;
        }

        const sum = adminPortalState.summary || {};
        if (els.countTotal) els.countTotal.textContent = String(sum.total ?? 0);
        if (els.countPending) els.countPending.textContent = String(sum.pending ?? 0);
        if (els.countConfirmed) els.countConfirmed.textContent = String(sum.confirmed ?? 0);
        if (els.countCompleted) els.countCompleted.textContent = String(sum.completed ?? 0);
        if (els.countRejected) els.countRejected.textContent = String(sum.rejected ?? 0);
        if (els.countCancelled) els.countCancelled.textContent = String(sum.cancelled ?? 0);
        if (els.countNoShow) els.countNoShow.textContent = String(sum.no_show ?? 0);
    }

    function renderSelectedReservationDetail() {
        closeActionConfirmBox();

        const selected = adminPortalState.reservations.find(
            r => r && r.booking_code === adminPortalState.selectedBookingCode
        ) || null;

        if (!selected) {
            if (els.detailCode) els.detailCode.textContent = 'Select a reservation';
            if (els.detailBadge) els.detailBadge.style.display = 'none';
            if (els.detailPlaceholder) els.detailPlaceholder.style.display = '';
            if (els.detailBody) els.detailBody.style.display = 'none';
            return;
        }

        const pres = getReservationStatusPresentation(selected.status);
        const restObj = (selected.restaurant && typeof selected.restaurant === 'object') ? selected.restaurant : null;
        const restName = (restObj && restObj.name) || selected.restaurant_name || '—';
        const cleanDate = typeof selected.date === 'string' ? selected.date.trim() : '';
        const formattedDate = isValidReservationDateString(cleanDate) ? formatReservationDateDisplay(cleanDate) : (cleanDate || '—');
        const guestsCount = selected.guests ? (String(selected.guests) === '1' ? '1 Guest' : `${selected.guests} Guests`) : '—';

        if (els.detailPlaceholder) els.detailPlaceholder.style.display = 'none';
        if (els.detailBody) els.detailBody.style.display = 'flex';
        if (els.detailCode) els.detailCode.textContent = selected.booking_code || '—';
        if (els.detailBadge) {
            els.detailBadge.className = pres.dashboardBadgeClass;
            els.detailBadge.textContent = pres.dashboardBadgeLabel;
            els.detailBadge.style.display = '';
        }

        if (els.detailRest) els.detailRest.textContent = restName;
        if (els.detailGuest) els.detailGuest.textContent = selected.name || '—';
        if (els.detailPhone) els.detailPhone.textContent = selected.phone || '—';
        if (els.detailEmail) els.detailEmail.textContent = selected.email || '—';
        if (els.detailSchedule) els.detailSchedule.textContent = `${formattedDate} • ${selected.time || '—'}`;
        if (els.detailGuests) els.detailGuests.textContent = guestsCount;
        if (els.detailNotes) els.detailNotes.textContent = selected.notes || 'None';
        if (els.detailConfirmedAt) els.detailConfirmedAt.textContent = formatDisplayTimestamp(selected.confirmed_at);
        if (els.detailStatusNote) els.detailStatusNote.textContent = selected.status_note || '—';

        if (els.detailCancelLabel && els.detailCancelInfo) {
            if (selected.status === 'cancelled' || selected.cancellation_reason || selected.cancelled_at) {
                const parts = [];
                if (selected.cancelled_by) parts.push(`by ${selected.cancelled_by}`);
                if (selected.cancelled_at) parts.push(formatDisplayTimestamp(selected.cancelled_at));
                if (selected.cancellation_reason) parts.push(`Reason: ${selected.cancellation_reason}`);
                els.detailCancelLabel.textContent = selected.status === 'rejected' ? 'Decline Reason' : 'Cancellation';
                els.detailCancelInfo.textContent = parts.join(' • ') || '—';
                els.detailCancelLabel.style.display = '';
                els.detailCancelInfo.style.display = '';
            } else {
                els.detailCancelLabel.style.display = 'none';
                els.detailCancelInfo.style.display = 'none';
            }
        }

        const allowed = Array.isArray(selected.allowed_transitions) ? selected.allowed_transitions : [];
        const isLocked = adminPortalState.inFlightActions.has(selected.booking_code);

        if (els.detailNoteGroup) {
            els.detailNoteGroup.style.display = allowed.length > 0 ? '' : 'none';
        }
        if (els.detailTerminalHint) {
            els.detailTerminalHint.style.display = allowed.length === 0 ? '' : 'none';
        }

        if (els.detailActions) {
            els.detailActions.innerHTML = '';
            allowed.forEach(targetStatus => {
                const desc = getAdminActionDescriptor(targetStatus);
                if (!desc) return;
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = desc.buttonClass;
                btn.setAttribute('data-admin-action', targetStatus);
                btn.setAttribute('data-booking-code', selected.booking_code);
                btn.disabled = isLocked;
                btn.textContent = desc.label;

                btn.addEventListener('click', () => {
                    if (adminPortalState.inFlightActions.has(selected.booking_code)) return;
                    if (!desc.requiresConfirmBox) {
                        const noteVal = els.detailNoteInput ? els.detailNoteInput.value.trim() : '';
                        executeAdminTransition(selected.booking_code, targetStatus, noteVal, '');
                        return;
                    }
                    adminPortalState.pendingConfirmAction = {
                        bookingCode: selected.booking_code,
                        targetStatus,
                    };
                    if (els.confirmTitle) els.confirmTitle.textContent = desc.confirmTitle;
                    if (els.confirmDesc) els.confirmDesc.textContent = desc.confirmDesc;
                    if (els.confirmReasonLabel) els.confirmReasonLabel.textContent = desc.reasonLabel;
                    if (els.confirmReasonInput) {
                        els.confirmReasonInput.setAttribute('placeholder', desc.reasonPlaceholder);
                        els.confirmReasonInput.value = els.detailNoteInput ? els.detailNoteInput.value.trim() : '';
                    }
                    if (els.confirmBox) els.confirmBox.style.display = 'flex';
                    if (els.confirmReasonInput && typeof els.confirmReasonInput.focus === 'function') {
                        els.confirmReasonInput.focus();
                    }
                });

                els.detailActions.appendChild(btn);
            });
        }
    }

    function renderAdminReservationsList() {
        const list = adminPortalState.reservations || [];
        const meta = adminPortalState.meta || { current_page: 1, last_page: 1, per_page: 20, total: list.length };

        if (els.queueMeta) {
            els.queueMeta.textContent = `Showing ${list.length} of ${meta.total ?? list.length} matching reservation${(meta.total ?? list.length) === 1 ? '' : 's'}`;
        }

        if (els.reservationList) {
            els.reservationList.innerHTML = '';
        }

        if (list.length === 0) {
            if (els.listEmpty) els.listEmpty.style.display = 'flex';
            if (els.pagination) els.pagination.style.display = 'none';
            adminPortalState.selectedBookingCode = '';
            renderSelectedReservationDetail();
            return;
        }

        if (els.listEmpty) els.listEmpty.style.display = 'none';

        if (!adminPortalState.selectedBookingCode || !list.some(r => r.booking_code === adminPortalState.selectedBookingCode)) {
            adminPortalState.selectedBookingCode = list[0].booking_code;
        }

        if (els.reservationList) {
            const frag = document.createDocumentFragment();
            list.forEach(rec => {
                const pres = getReservationStatusPresentation(rec.status);
                const isSelected = rec.booking_code === adminPortalState.selectedBookingCode;
                const restObj = (rec.restaurant && typeof rec.restaurant === 'object') ? rec.restaurant : null;
                const restName = (restObj && restObj.name) || rec.restaurant_name || 'Restaurant';
                const cleanDate = typeof rec.date === 'string' ? rec.date.trim() : '';
                const formattedDate = isValidReservationDateString(cleanDate) ? formatReservationDateDisplay(cleanDate) : (cleanDate || '—');
                const guestsLabel = rec.guests ? (String(rec.guests) === '1' ? '1 Guest' : `${rec.guests} Guests`) : '—';

                const li = document.createElement('li');
                li.className = `card p-4 bg-white rounded-2xl border shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 transition-colors ${isSelected ? 'border-terracotta' : 'border-dark/15'}`;
                li.setAttribute('data-booking-code', rec.booking_code);
                if (isSelected) li.setAttribute('data-selected', 'true');

                const left = document.createElement('div');
                left.className = 'min-w-0';

                const topRow = document.createElement('div');
                topRow.className = 'inline-flex items-center gap-2 mb-1 flex-wrap';

                const badge = document.createElement('span');
                badge.className = pres.dashboardBadgeClass;
                badge.textContent = pres.dashboardBadgeLabel;

                const codeEl = document.createElement('span');
                codeEl.className = 'text-xs font-bold text-dark tracking-wide';
                codeEl.textContent = rec.booking_code;

                topRow.appendChild(badge);
                topRow.appendChild(codeEl);

                const nameEl = document.createElement('h3');
                nameEl.className = 'text-base font-bold text-dark mb-0.5';
                nameEl.textContent = `${rec.name || 'Guest'} • ${restName}`;

                const scheduleEl = document.createElement('p');
                scheduleEl.className = 'text-xs text-dark/70 m-0';
                scheduleEl.textContent = `${formattedDate} • ${rec.time || '—'} • ${guestsLabel}`;

                left.appendChild(topRow);
                left.appendChild(nameEl);
                left.appendChild(scheduleEl);

                const right = document.createElement('div');
                right.className = 'flex flex-wrap gap-2 shrink-0';

                const inspectBtn = document.createElement('button');
                inspectBtn.type = 'button';
                inspectBtn.className = isSelected ? 'btn btn-primary py-2 px-4 text-xs' : 'btn btn-outline py-2 px-4 text-xs';
                inspectBtn.setAttribute('data-admin-select', rec.booking_code);
                inspectBtn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
                inspectBtn.textContent = isSelected ? 'Selected' : 'Manage';
                inspectBtn.addEventListener('click', () => {
                    adminPortalState.selectedBookingCode = rec.booking_code;
                    renderAdminReservationsList();
                });

                right.appendChild(inspectBtn);
                li.appendChild(left);
                li.appendChild(right);
                frag.appendChild(li);
            });
            els.reservationList.appendChild(frag);
        }

        if (els.pagination) {
            const currentPage = Number(meta.current_page || 1);
            const lastPage = Number(meta.last_page || 1);
            els.pagination.style.display = lastPage > 1 ? 'flex' : 'none';
            if (els.pageInfo) els.pageInfo.textContent = `Page ${currentPage} of ${lastPage} (${meta.total ?? list.length} total)`;
            if (els.pagePrevBtn) els.pagePrevBtn.disabled = currentPage <= 1;
            if (els.pageNextBtn) els.pageNextBtn.disabled = currentPage >= lastPage;
        }

        renderSelectedReservationDetail();
    }

    async function loadAdminReservations(options = {}) {
        const requestSeq = ++adminPortalState.loadSeq;
        if (ADMIN_ABORT_REF.controller && typeof ADMIN_ABORT_REF.controller.abort === 'function') {
            ADMIN_ABORT_REF.controller.abort();
        }
        ADMIN_ABORT_REF.controller = typeof AbortController === 'function' ? new AbortController() : null;
        const signal = ADMIN_ABORT_REF.controller ? ADMIN_ABORT_REF.controller.signal : null;

        adminPortalState.loading = true;
        if (els.listLoading) els.listLoading.style.display = '';
        if (els.listError) els.listError.style.display = 'none';
        if (els.listEmpty) els.listEmpty.style.display = 'none';
        if (els.refreshBtn) {
            els.refreshBtn.disabled = true;
            els.refreshBtn.textContent = 'Refreshing…';
        }

        const outcome = await fetchAdminReservationsFromApi(adminPortalState.filters, signal);

        if (outcome.status === 'aborted' || requestSeq !== adminPortalState.loadSeq) {
            return null;
        }

        adminPortalState.loading = false;
        if (els.listLoading) els.listLoading.style.display = 'none';
        if (els.refreshBtn) {
            els.refreshBtn.disabled = false;
            els.refreshBtn.textContent = 'Refresh';
        }

        if (outcome.status === 'ok' && outcome.body) {
            adminPortalState.scope = outcome.body.scope || adminPortalState.scope;
            adminPortalState.summary = outcome.body.summary || adminPortalState.summary;
            adminPortalState.restaurants = Array.isArray(outcome.body.restaurants) ? outcome.body.restaurants : [];
            adminPortalState.meta = outcome.body.meta || { current_page: 1, last_page: 1, per_page: 20, total: 0 };
            adminPortalState.reservations = Array.isArray(outcome.body.data) ? outcome.body.data : [];

            if (!options.preserveFeedback && els.feedback && els.feedback.getAttribute('data-feedback-kind') === 'error') {
                showAdminFeedback('', 'info');
            }
            renderAdminSummaryAndScope();
            renderAdminReservationsList();
            return adminPortalState.reservations;
        }

        if (outcome.status === 'unauthenticated') {
            showAccessGate('unauthenticated', outcome.message);
            return null;
        }
        if (outcome.status === 'forbidden') {
            showAccessGate('forbidden', outcome.message);
            return null;
        }

        if (els.listError) els.listError.style.display = 'flex';
        if (els.listErrorText) els.listErrorText.textContent = outcome.message || 'Unable to load reservations.';
        return null;
    }

    async function executeAdminTransition(bookingCode, targetStatus, noteText, reasonText) {
        if (adminPortalState.inFlightActions.has(bookingCode)) return;
        adminPortalState.inFlightActions.add(bookingCode);

        const desc = getAdminActionDescriptor(targetStatus);
        if (els.detailActions) {
            els.detailActions.querySelectorAll('button').forEach(btn => {
                btn.disabled = true;
                if (btn.getAttribute('data-admin-action') === targetStatus && desc) {
                    btn.textContent = desc.pendingLabel;
                }
            });
        }
        if (els.confirmSubmitBtn && adminPortalState.pendingConfirmAction) {
            els.confirmSubmitBtn.disabled = true;
            els.confirmSubmitBtn.textContent = 'Submitting…';
        }

        const payload = { status: targetStatus };
        if (targetStatus === 'cancelled' || targetStatus === 'rejected') {
            if (reasonText) {
                payload.cancellation_reason = reasonText;
                payload.status_note = reasonText;
            }
        } else if (noteText || reasonText) {
            payload.status_note = reasonText || noteText;
        }

        const outcome = await updateAdminReservationStatusViaApi(bookingCode, payload);
        adminPortalState.inFlightActions.delete(bookingCode);

        if (outcome.status === 'unauthenticated') {
            showAccessGate('unauthenticated', outcome.message);
            return;
        }
        if (outcome.status === 'forbidden') {
            closeActionConfirmBox();
            showAdminFeedback(outcome.message, 'error');
            renderSelectedReservationDetail();
            return;
        }

        if (outcome.status === 'updated' && outcome.reservation) {
            closeActionConfirmBox();
            if (els.detailNoteInput) els.detailNoteInput.value = '';
            showAdminFeedback(outcome.message || 'Reservation status updated.', 'success');
            adminPortalState.selectedBookingCode = outcome.reservation.booking_code;
            await loadAdminReservations({ preserveFeedback: true });
            return;
        }

        if (outcome.status === 'rejected-transition') {
            closeActionConfirmBox();
            showAdminFeedback(outcome.message, 'error');
            await loadAdminReservations({ preserveFeedback: true });
            return;
        }

        closeActionConfirmBox();
        showAdminFeedback(outcome.message || 'Unable to update reservation status.', 'error');
        renderSelectedReservationDetail();
    }

    // Bind interactive controls cleanly
    if (els.filterForm) {
        els.filterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            adminPortalState.filters.status = els.filterStatusSelect ? els.filterStatusSelect.value : '';
            adminPortalState.filters.date = els.filterDateInput ? els.filterDateInput.value : '';
            adminPortalState.filters.restaurant = els.filterRestSelect ? els.filterRestSelect.value : '';
            adminPortalState.filters.q = els.filterSearchInput ? els.filterSearchInput.value.trim() : '';
            adminPortalState.filters.page = 1;
            showAdminFeedback('', 'info');
            loadAdminReservations();
        });
    }
    [els.filterStatusSelect, els.filterRestSelect, els.filterDateInput].forEach(ctrl => {
        if (!ctrl) return;
        ctrl.addEventListener('change', () => {
            adminPortalState.filters.status = els.filterStatusSelect ? els.filterStatusSelect.value : '';
            adminPortalState.filters.date = els.filterDateInput ? els.filterDateInput.value : '';
            adminPortalState.filters.restaurant = els.filterRestSelect ? els.filterRestSelect.value : '';
            adminPortalState.filters.q = els.filterSearchInput ? els.filterSearchInput.value.trim() : '';
            adminPortalState.filters.page = 1;
            loadAdminReservations();
        });
    });

    if (els.resetFiltersBtn) {
        els.resetFiltersBtn.addEventListener('click', () => {
            if (els.filterStatusSelect) els.filterStatusSelect.value = '';
            if (els.filterDateInput) els.filterDateInput.value = '';
            if (els.filterRestSelect) els.filterRestSelect.value = '';
            if (els.filterSearchInput) els.filterSearchInput.value = '';
            adminPortalState.filters = { status: '', date: '', restaurant: '', q: '', page: 1 };
            showAdminFeedback('', 'info');
            loadAdminReservations();
        });
    }

    document.querySelectorAll('[data-admin-summary]').forEach(cardBtn => {
        cardBtn.addEventListener('click', () => {
            const rawTarget = cardBtn.getAttribute('data-admin-summary') || 'all';
            const mapped = rawTarget === 'all' ? '' : rawTarget;
            if (els.filterStatusSelect) els.filterStatusSelect.value = mapped;
            adminPortalState.filters.status = mapped;
            adminPortalState.filters.page = 1;
            loadAdminReservations();
        });
    });

    if (els.refreshBtn) {
        els.refreshBtn.addEventListener('click', () => {
            showAdminFeedback('', 'info');
            loadAdminReservations();
        });
    }
    if (els.listRetryBtn) {
        els.listRetryBtn.addEventListener('click', () => {
            loadAdminReservations();
        });
    }
    if (els.pagePrevBtn) {
        els.pagePrevBtn.addEventListener('click', () => {
            if (adminPortalState.filters.page > 1) {
                adminPortalState.filters.page -= 1;
                loadAdminReservations();
            }
        });
    }
    if (els.pageNextBtn) {
        els.pageNextBtn.addEventListener('click', () => {
            const lastPage = Number((adminPortalState.meta && adminPortalState.meta.last_page) || 1);
            if (adminPortalState.filters.page < lastPage) {
                adminPortalState.filters.page += 1;
                loadAdminReservations();
            }
        });
    }
    if (els.confirmCancelBtn) {
        els.confirmCancelBtn.addEventListener('click', () => {
            closeActionConfirmBox();
        });
    }
    if (els.confirmSubmitBtn) {
        els.confirmSubmitBtn.addEventListener('click', () => {
            const pending = adminPortalState.pendingConfirmAction;
            if (!pending) return;
            const reasonVal = els.confirmReasonInput ? els.confirmReasonInput.value.trim() : '';
            const noteVal = els.detailNoteInput ? els.detailNoteInput.value.trim() : '';
            executeAdminTransition(pending.bookingCode, pending.targetStatus, noteVal, reasonVal);
        });
    }
    if (els.logoutBtn) {
        els.logoutBtn.addEventListener('click', async () => {
            if (els.logoutBtn.disabled) return;
            els.logoutBtn.disabled = true;
            els.logoutBtn.textContent = 'Signing Out…';
            const res = await logoutViaApi();
            els.logoutBtn.disabled = false;
            els.logoutBtn.textContent = 'Sign Out';
            if (res.status === 'logged-out') {
                adminPortalState.user = null;
                showAccessGate('unauthenticated', 'You have signed out. Sign in with an operator account to manage reservations.');
            } else {
                showAdminFeedback(res.message || 'Unable to sign out.', 'error');
            }
        });
    }

    // Bootstrap authenticated operator session immediately
    showAccessGate('loading');
    fetchCurrentAuthUser().then(authOutcome => {
        if (authOutcome.status === 'authenticated' && authOutcome.user) {
            adminPortalState.user = authOutcome.user;
            const role = typeof authOutcome.user.role === 'string'
                ? authOutcome.user.role.trim().toLowerCase()
                : 'customer';

            if (role !== 'admin' && role !== 'staff') {
                showAccessGate('customer');
                return;
            }

            if (els.accessGate) els.accessGate.style.display = 'none';
            if (els.workspace) {
                els.workspace.style.display = 'flex';
                els.workspace.removeAttribute('aria-hidden');
            }
            if (els.topbarCrudBtn) els.topbarCrudBtn.style.display = '';
            if (els.refreshBtn) els.refreshBtn.style.display = '';
            if (els.logoutBtn) els.logoutBtn.style.display = '';
            if (els.topbarSignInBtn) els.topbarSignInBtn.style.display = 'none';

            renderAdminSummaryAndScope();
            loadAdminReservations();
            return;
        }

        if (authOutcome.status === 'network-error') {
            showAccessGate('network-error', authOutcome.message);
            return;
        }

        showAccessGate('unauthenticated');
    });
}

// ==========================================
// Phase B, C & D: BiteMap — Culinary Quest, Map-First Discovery & XP Engine
// ==========================================

const QUEST_STORAGE_KEY = 'bitemap_quest_state';

/**
 * Canonical client-side quest definitions synchronized with data/quests.php & api/restaurants.php.
 */
const CULINARY_QUESTS = [
    {
        id: 'quest-malang-scout',
        title: 'Malang Culinary Scout',
        description: 'Inspect all 3 verified Malang culinary landmarks on the interactive map or restaurant detail pages.',
        category: 'Exploration',
        required_level: 1,
        min_xp: 0,
        xp_reward: 150,
        badge: {
            id: 'badge-malang-scout',
            name: 'Malang Scout',
            icon: '🧭',
            description: 'Explored all 3 verified culinary landmarks in Klojen.'
        },
        objectives: [
            { id: 'visit:okiru-ramen', label: 'Inspect Okiru Ramen (Jl. Bandung)', restaurant_id: 'okiru-ramen', action_type: 'visit', step_xp: 25 },
            { id: 'visit:dialogi-signature-malang', label: 'Inspect Dialoogi Signature (Jl. Bandung)', restaurant_id: 'dialogi-signature-malang', action_type: 'visit', step_xp: 25 },
            { id: 'visit:burger-king-ijen-besar-malang', label: 'Inspect Burger King (Ijen Boulevard)', restaurant_id: 'burger-king-ijen-besar-malang', action_type: 'visit', step_xp: 25 }
        ]
    },
    {
        id: 'quest-noodle-connoisseur',
        title: 'Ramen & Broth Connoisseur',
        description: 'Dive into Klojen’s Japanese ramen bar on Jl. Bandung by inspecting Okiru Ramen’s menu and logging a tasting check-in.',
        category: 'Asian Food',
        required_level: 1,
        min_xp: 0,
        xp_reward: 120,
        badge: {
            id: 'badge-broth-master',
            name: 'Broth Master',
            icon: '🍜',
            description: 'Completed the Okiru Ramen Paitan & Chintan menu exploration quest.'
        },
        objectives: [
            { id: 'visit:okiru-ramen', label: 'Inspect Okiru Ramen detail or map marker', restaurant_id: 'okiru-ramen', action_type: 'visit', step_xp: 25 },
            { id: 'checkin:okiru-ramen', label: 'Log a self-reported tasting check-in at Okiru Ramen', restaurant_id: 'okiru-ramen', action_type: 'checkin', step_xp: 25 }
        ]
    },
    {
        id: 'quest-bandung-artisan',
        title: 'Bandung Street Artisan',
        description: 'Bookmark Dialoogi Signature on Jl. Bandung No. 40 to your Favorites and record a demo dining check-in.',
        category: 'Restaurant',
        required_level: 1,
        min_xp: 0,
        xp_reward: 130,
        badge: {
            id: 'badge-artisan-explorer',
            name: 'Artisan Explorer',
            icon: '☕',
            description: 'Saved and checked in at Dialoogi Signature on Jl. Bandung.'
        },
        objectives: [
            { id: 'fav:dialogi-signature-malang', label: 'Save Dialoogi Signature to Favorites (♥)', restaurant_id: 'dialogi-signature-malang', action_type: 'favorite', step_xp: 25 },
            { id: 'checkin:dialogi-signature-malang', label: 'Log a self-reported check-in at Dialoogi Signature', restaurant_id: 'dialogi-signature-malang', action_type: 'checkin', step_xp: 25 }
        ]
    },
    {
        id: 'quest-midnight-ijen',
        title: 'Ijen 24-Hour Night Owl',
        description: 'Reach Level 2 (150+ XP) to unlock this quest, then inspect and check in at Burger King Ijen Boulevard (Open 24 Hours).',
        category: 'Fast Food',
        required_level: 2,
        min_xp: 150,
        xp_reward: 200,
        badge: {
            id: 'badge-night-owl',
            name: 'Ijen Night Owl',
            icon: '🦉',
            description: 'Reached Level 2 and completed the 24-hour Ijen Boulevard quest.'
        },
        objectives: [
            { id: 'visit:burger-king-ijen-besar-malang', label: 'Inspect Burger King Ijen (24-Hour Landmark)', restaurant_id: 'burger-king-ijen-besar-malang', action_type: 'visit', step_xp: 25 },
            { id: 'checkin:burger-king-ijen-besar-malang', label: 'Log a self-reported 24h check-in at Burger King Ijen', restaurant_id: 'burger-king-ijen-besar-malang', action_type: 'checkin', step_xp: 25 }
        ]
    }
];

const UNIQUE_STEP_ACTIONS = {
    'visit:okiru-ramen': 25,
    'visit:dialogi-signature-malang': 25,
    'visit:burger-king-ijen-besar-malang': 25,
    'checkin:okiru-ramen': 25,
    'checkin:dialogi-signature-malang': 25,
    'checkin:burger-king-ijen-besar-malang': 25,
    'fav:okiru-ramen': 25,
    'fav:dialogi-signature-malang': 25,
    'fav:burger-king-ijen-besar-malang': 25
};

const LEVEL_RANKS = [
    { level: 1, minXp: 0, title: 'Novice Taster' },
    { level: 2, minXp: 150, title: 'Street Scout' },
    { level: 3, minXp: 300, title: 'Malang Pathfinder' },
    { level: 4, minXp: 450, title: 'Culinary Connoisseur' },
    { level: 5, minXp: 600, title: 'Grand Master of Malang' }
];

function loadQuestState() {
    const fallback = {
        completedActions: {},
        completedQuests: {},
        unlockedBadges: {}
    };
    try {
        if (typeof window === 'undefined' || !window.localStorage) return fallback;
        const raw = window.localStorage.getItem(QUEST_STORAGE_KEY);
        if (!raw) return fallback;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') return fallback;
        return {
            completedActions: (parsed.completedActions && typeof parsed.completedActions === 'object') ? { ...parsed.completedActions } : {},
            completedQuests: (parsed.completedQuests && typeof parsed.completedQuests === 'object') ? { ...parsed.completedQuests } : {},
            unlockedBadges: (parsed.unlockedBadges && typeof parsed.unlockedBadges === 'object') ? { ...parsed.unlockedBadges } : {}
        };
    } catch (_) {
        return fallback;
    }
}

function saveQuestState(state) {
    try {
        if (typeof window === 'undefined' || !window.localStorage) return;
        window.localStorage.setItem(QUEST_STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
}

/**
 * Deterministically computes XP, Level, Rank Title, Quest statuses, and Badges
 * from the idempotent completedActions map.
 */
function calculatePlayerStats(state = null) {
    const activeState = state || loadQuestState();

    // Sync any currently saved favorites into completedActions
    BITEMAP_FAVORITES.forEach(restId => {
        const favKey = `fav:${restId}`;
        if (UNIQUE_STEP_ACTIONS[favKey] && !activeState.completedActions[favKey]) {
            activeState.completedActions[favKey] = new Date().toISOString();
        }
    });

    // 1. Base XP from unique step actions
    let xp = 0;
    Object.keys(activeState.completedActions).forEach(actionId => {
        if (UNIQUE_STEP_ACTIONS[actionId]) {
            xp += UNIQUE_STEP_ACTIONS[actionId];
        }
    });

    // 2. Evaluate quest completion in two passes so unlocking Level 2 can immediately evaluate Level 2 quests
    const newlyCompletedQuests = [];
    for (let pass = 0; pass < 2; pass++) {
        CULINARY_QUESTS.forEach(quest => {
            const isUnlocked = xp >= quest.min_xp;
            const allObjectivesDone = quest.objectives.every(obj => Boolean(activeState.completedActions[obj.id]));
            if (isUnlocked && allObjectivesDone) {
                if (!activeState.completedQuests[quest.id]) {
                    const nowIso = new Date().toISOString();
                    activeState.completedQuests[quest.id] = nowIso;
                    activeState.unlockedBadges[quest.badge.id] = nowIso;
                    newlyCompletedQuests.push(quest);
                }
            }
        });

        // Recalculate total XP including completed quest rewards
        xp = 0;
        Object.keys(activeState.completedActions).forEach(actionId => {
            if (UNIQUE_STEP_ACTIONS[actionId]) {
                xp += UNIQUE_STEP_ACTIONS[actionId];
            }
        });
        CULINARY_QUESTS.forEach(quest => {
            if (activeState.completedQuests[quest.id]) {
                xp += quest.xp_reward;
            }
        });
    }

    // 3. Determine current level and progress toward next level (150 XP per level)
    const XP_PER_LEVEL = 150;
    const level = Math.min(5, Math.floor(xp / XP_PER_LEVEL) + 1);
    const rankObj = LEVEL_RANKS.find(r => r.level === level) || LEVEL_RANKS[0];
    const currentLevelFloorXp = (level - 1) * XP_PER_LEVEL;
    const nextLevelTargetXp = level * XP_PER_LEVEL;
    const xpIntoLevel = xp - currentLevelFloorXp;
    const progressPercent = level >= 5 ? 100 : Math.min(100, Math.round((xpIntoLevel / XP_PER_LEVEL) * 100));
    const xpNeededForNext = level >= 5 ? 0 : Math.max(0, nextLevelTargetXp - xp);

    saveQuestState(activeState);

    return {
        state: activeState,
        xp,
        level,
        rankTitle: rankObj.title,
        progressPercent,
        xpNeededForNext,
        completedQuestsCount: Object.keys(activeState.completedQuests).length,
        unlockedBadgesCount: Object.keys(activeState.unlockedBadges).length,
        totalQuests: CULINARY_QUESTS.length,
        newlyCompletedQuests
    };
}

function showQuestToast(message, variant = 'success') {
    if (typeof document === 'undefined') return;
    let container = document.getElementById('quest-toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'quest-toast-container';
        container.className = 'fixed bottom-4 right-4 left-4 sm:left-auto z-50 flex flex-col gap-2 sm:max-w-[320px] pointer-events-none';
        container.setAttribute('aria-live', 'polite');
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    const bgClass = variant === 'quest-complete'
        ? 'bg-[#24211D] text-cream border-[#C85C3A]/50 shadow-lg'
        : (variant === 'info' ? 'bg-[#24211D] text-cream border-cream/15' : 'bg-white text-dark border-dark/15');
    toast.className = `pointer-events-auto px-4 py-3 rounded-xl border shadow-md text-xs font-medium flex items-center justify-between gap-2 transition-all duration-300 ${bgClass}`;
    toast.innerHTML = `<div class="leading-snug">${message}</div>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(6px)';
        setTimeout(() => toast.remove(), 300);
    }, 3200);
}

/**
 * Records a unique quest action (idempotent: prevents duplicate XP farming).
 *
 * @param {string} actionId e.g. "visit:okiru-ramen", "checkin:okiru-ramen", "fav:dialogi-signature-malang"
 * @param {string} [label] Human-readable action description
 * @param {boolean} [silentIfDuplicate=false]
 * @returns {boolean} True if newly recorded, false if already completed
 */
function recordQuestAction(actionId, label = '', silentIfDuplicate = false) {
    if (!actionId || !UNIQUE_STEP_ACTIONS[actionId]) return false;

    const state = loadQuestState();
    if (state.completedActions[actionId]) {
        if (!silentIfDuplicate) {
            showQuestToast('Already completed — XP is awarded once per unique step.', 'info');
        }
        renderQuestUI();
        return false;
    }

    state.completedActions[actionId] = new Date().toISOString();
    saveQuestState(state);

    const stepXp = UNIQUE_STEP_ACTIONS[actionId] || 25;
    const stats = calculatePlayerStats(state);
    renderQuestUI(stats);

    // Micro-interaction: brief pulse on header player HUD
    const navHud = document.getElementById('nav-player-hud');
    if (navHud && !(typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
        navHud.classList.remove('pulse-reward');
        void navHud.offsetWidth; // trigger reflow
        navHud.classList.add('pulse-reward');
        setTimeout(() => navHud.classList.remove('pulse-reward'), 400);
    }

    if (label) {
        showQuestToast(`+${stepXp} XP &middot; ${label} <span class="text-[10px] opacity-75">(Self-reported)</span>`);
    }

    if (stats.newlyCompletedQuests.length > 0) {
        stats.newlyCompletedQuests.forEach(q => {
            showQuestToast(
                `Trail Completed: <strong>${q.title}</strong> (+${q.xp_reward} XP &middot; ${q.badge.name} unlocked)`,
                'quest-complete'
            );
        });
    }

    return true;
}

function resetQuestProgress() {
    const emptyState = {
        completedActions: {},
        completedQuests: {},
        unlockedBadges: {}
    };
    saveQuestState(emptyState);
    const stats = calculatePlayerStats(emptyState);
    renderQuestUI(stats);
    showQuestToast('Demo quest progress reset to Level 1 (0 XP).', 'info');
}

/**
 * Synchronizes all Player HUD elements, Quest Cards, Objective Checklists,
 * Check-In Buttons, and Badge Showcases across the active page.
 */
function renderQuestUI(precomputedStats = null) {
    if (typeof document === 'undefined') return;
    const stats = precomputedStats || calculatePlayerStats();
    const { state, xp, level, rankTitle, progressPercent, xpNeededForNext, completedQuestsCount, unlockedBadgesCount, totalQuests } = stats;

    // 1. Update Header & Page HUD elements
    $$('[data-hud="level-badge"]').forEach(el => { el.textContent = `Lv. ${level}`; });
    $$('[data-hud="level-num"]').forEach(el => { el.textContent = String(level); });
    $$('[data-hud="rank-title"]').forEach(el => { el.textContent = rankTitle; });
    $$('[data-hud="xp-text"]').forEach(el => { el.textContent = `${xp} XP`; });
    $$('[data-hud="badges-text"]').forEach(el => { el.textContent = `${unlockedBadgesCount}/${totalQuests}`; });
    $$('[data-hud="quests-count"]').forEach(el => { el.textContent = `${completedQuestsCount}/${totalQuests}`; });
    $$('[data-hud="badges-count"]').forEach(el => { el.textContent = `${unlockedBadgesCount}/${totalQuests}`; });
    $$('[data-hud="xp-bar"]').forEach(el => { el.style.width = `${progressPercent}%`; });
    $$('[data-hud="next-level-text"]').forEach(el => {
        if (level >= 5) {
            el.textContent = 'Max Level Reached (Grand Master of Malang)';
        } else {
            const nextRank = LEVEL_RANKS.find(r => r.level === level + 1);
            el.textContent = `${xpNeededForNext} XP needed for Level ${level + 1}${nextRank ? ' (' + nextRank.title + ')' : ''}`;
        }
    });

    // 2. Update Quest Cards & Objectives
    CULINARY_QUESTS.forEach(quest => {
        const card = document.querySelector(`[data-quest-card="${quest.id}"]`);
        const isCompleted = Boolean(state.completedQuests[quest.id]);
        const isLocked = !isCompleted && xp < quest.min_xp;
        const doneCount = quest.objectives.filter(obj => Boolean(state.completedActions[obj.id])).length;
        const totalObj = quest.objectives.length;
        const pct = totalObj > 0 ? Math.round((doneCount / totalObj) * 100) : 0;

        $$(`[data-quest-progress-text="${quest.id}"]`).forEach(el => {
            el.textContent = `${doneCount} / ${totalObj}`;
        });
        $$(`[data-quest-progress-bar="${quest.id}"]`).forEach(el => {
            el.style.width = `${pct}%`;
            if (isCompleted) {
                el.classList.remove('bg-terracotta');
                el.classList.add('bg-[#6F8064]');
            } else {
                el.classList.add('bg-terracotta');
                el.classList.remove('bg-[#6F8064]');
            }
        });

        $$(`[data-quest-state="${quest.id}"]`).forEach(badgeEl => {
            if (isCompleted) {
                badgeEl.className = 'quest-state-badge inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#6F8064] text-white';
                badgeEl.textContent = 'Completed';
            } else if (isLocked) {
                badgeEl.className = 'quest-state-badge inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-dark/6 text-dark/55';
                badgeEl.innerHTML = `Locked &middot; Lv. ${quest.required_level}`;
            } else if (doneCount > 0) {
                badgeEl.className = 'quest-state-badge inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-terracotta/12 text-terracotta';
                badgeEl.textContent = 'In Progress';
            } else {
                badgeEl.className = 'quest-state-badge inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-terracotta/10 text-terracotta';
                badgeEl.textContent = 'Available';
            }
        });

        if (card) {
            if (isCompleted) {
                card.classList.add('bg-white', 'border-[#6F8064]/40');
                card.classList.remove('opacity-80', 'opacity-75', 'bg-cream/40', 'border-dark/10');
            } else if (isLocked) {
                card.classList.add('bg-white', 'opacity-75', 'border-dark/10');
                card.classList.remove('bg-cream/40', 'opacity-80', 'border-[#6F8064]/40');
            } else {
                card.classList.add('bg-white', 'border-dark/10');
                card.classList.remove('bg-cream/40', 'opacity-80', 'opacity-75', 'border-[#6F8064]/40');
            }
        }

        // Update individual objective rows
        quest.objectives.forEach(obj => {
            const objDone = Boolean(state.completedActions[obj.id]);
            $$(`[data-objective-icon="${obj.id}"]`).forEach(iconEl => {
                if (objDone) {
                    iconEl.className = 'objective-status-icon w-4 h-4 mt-0.5 rounded-full bg-[#6F8064] text-white flex items-center justify-center text-[10px] font-semibold shrink-0';
                    iconEl.innerHTML = '&#10003;';
                } else {
                    iconEl.className = 'objective-status-icon w-4 h-4 mt-0.5 rounded-full border border-dark/25 flex items-center justify-center text-[10px] font-semibold text-dark/40 shrink-0';
                    iconEl.innerHTML = '&#9675;';
                }
            });
            $$(`[data-objective-label="${obj.id}"]`).forEach(lblEl => {
                if (objDone) {
                    lblEl.classList.add('line-through', 'text-dark/45');
                } else {
                    lblEl.classList.remove('line-through', 'text-dark/45');
                }
            });
        });
    });

    // 3. Update Check-In Buttons across Cards, Map Inspectors, Quest Cards & Detail Page
    $$('.btn-quest-checkin').forEach(btn => {
        const restId = btn.getAttribute('data-checkin-restaurant');
        if (!restId) return;
        const isCheckedIn = Boolean(state.completedActions[`checkin:${restId}`]);
        const isTextLink = btn.classList.contains('bg-transparent');
        const isDarkInspector = btn.getAttribute('data-inspector') === 'checkin-btn'
            || Boolean(btn.closest('#home-selected-inspector, #selected-marker-inspector'));

        if (isCheckedIn) {
            btn.innerHTML = isTextLink ? 'Checked in' : '<span>Checked In</span>';
            if (isTextLink) {
                btn.classList.add('text-[#506346]', 'font-semibold');
                btn.classList.remove('text-terracotta');
            } else if (isDarkInspector) {
                btn.classList.add('bg-[#6F8064]/25', 'text-cream', 'border-[#6F8064]/60');
                btn.classList.remove('bg-cream/10', 'border-cream/15', 'bg-dark/[0.04]', 'text-dark/80', 'border-dark/12');
            } else {
                btn.classList.add('bg-[#6F8064]/12', 'text-[#6F8064]', 'border-[#6F8064]/25');
                btn.classList.remove('bg-dark/[0.04]', 'text-dark/80', 'border-dark/12');
            }
            btn.setAttribute('aria-pressed', 'true');
        } else {
            btn.innerHTML = isTextLink ? 'Check in' : '<span>Check In &middot; +25 XP</span>';
            if (isTextLink) {
                btn.classList.remove('text-[#506346]', 'font-semibold');
                btn.classList.add('text-terracotta');
            } else if (isDarkInspector) {
                btn.classList.remove('bg-[#6F8064]/25', 'border-[#6F8064]/60', 'bg-dark/[0.04]', 'text-dark/80', 'border-dark/12');
                btn.classList.add('bg-cream/10', 'text-cream', 'border-cream/15');
            } else {
                btn.classList.remove('bg-[#6F8064]/12', 'text-[#6F8064]', 'border-[#6F8064]/25');
                btn.classList.add('bg-dark/[0.04]', 'text-dark/80', 'border-dark/12');
            }
            btn.setAttribute('aria-pressed', 'false');
        }
    });

    // 4. Update Achievement Badge Showcase Cards
    CULINARY_QUESTS.forEach(quest => {
        const badgeId = quest.badge.id;
        const isUnlocked = Boolean(state.unlockedBadges[badgeId]);
        $$(`[data-badge-card="${badgeId}"]`).forEach(cardEl => {
            if (isUnlocked) {
                cardEl.classList.remove('opacity-80', 'opacity-60');
                cardEl.classList.add('border-[#6F8064]/40');
            } else {
                cardEl.classList.remove('opacity-60', 'border-[#6F8064]/40');
                cardEl.classList.add('opacity-80');
            }
        });
        $$(`[data-badge-status="${badgeId}"]`).forEach(statusEl => {
            if (isUnlocked) {
                statusEl.className = 'text-[10px] font-semibold text-[#6F8064] shrink-0';
                statusEl.textContent = 'Unlocked';
            } else {
                statusEl.className = 'text-[10px] font-medium text-dark/55 shrink-0';
                statusEl.textContent = 'Locked';
            }
        });
    });

    // 5. Populate Dashboard Badges Grid if on dashboard.html
    const dashboardBadgesGrid = document.getElementById('dashboard-badges-grid');
    if (dashboardBadgesGrid) {
        dashboardBadgesGrid.innerHTML = CULINARY_QUESTS.map(quest => {
            const b = quest.badge;
            const isUnlocked = Boolean(state.unlockedBadges[b.id]);
            return `
                <div class="p-3.5 rounded-xl border ${isUnlocked ? 'bg-white border-[#6F8064]/40' : 'bg-cream/30 border-dark/10 opacity-80'} flex items-start gap-3">
                    <div class="w-10 h-10 rounded-lg bg-cream/80 border border-dark/8 flex items-center justify-center text-lg shrink-0">${b.icon}</div>
                    <div class="min-w-0 flex-1">
                        <div class="flex items-center justify-between gap-2">
                            <h3 class="text-xs font-semibold text-dark leading-snug">${b.name}</h3>
                            <span class="text-[10px] font-medium shrink-0 ${isUnlocked ? 'text-[#6F8064] font-semibold' : 'text-dark/55'}">${isUnlocked ? 'Unlocked' : 'Locked'}</span>
                        </div>
                        <p class="text-xs text-dark/70 leading-snug mt-0.5">${b.description}</p>
                    </div>
                </div>
            `;
        }).join('');
    }
}

// ==========================================
// Phase B: Interactive Multi-Marker Discovery Maps (Explore & Home)
// ==========================================

let activeExploreDiscoveryMap = null;
let activeHomeDiscoveryMap = null;

function getPrimaryQuestForRestaurant(restaurantId) {
    return CULINARY_QUESTS.find(q => q.id !== 'quest-malang-scout' && q.objectives.some(o => o.restaurant_id === restaurantId))
        || CULINARY_QUESTS[0];
}

function getDistrictName(restaurant) {
    if (restaurant && restaurant.location && restaurant.location.includes('Klojen')) return 'KLOJEN';
    return 'KLOJEN';
}

function updateSelectedInspector(inspectorEl, restaurant, isHome = false) {
    if (!inspectorEl || !restaurant) return;
    const stopEl = inspectorEl.querySelector('[data-inspector="stop-label"]');
    const nameEl = inspectorEl.querySelector('[data-inspector="name"]');
    const metaEl = inspectorEl.querySelector('[data-inspector="meta"]');
    const questEl = inspectorEl.querySelector('[data-inspector="quest-tag"]');
    const questSep = inspectorEl.querySelector('[data-inspector="quest-sep"]')
        || (questEl && questEl.previousElementSibling && questEl.previousElementSibling.getAttribute('aria-hidden') === 'true'
            ? questEl.previousElementSibling
            : null);
    const checkinBtn = inspectorEl.querySelector('[data-inspector="checkin-btn"]');
    const detailLink = inspectorEl.querySelector('[data-inspector="detail-link"]');

    if (stopEl) {
        const stopCode = getAtlasStopCode(restaurant);
        const district = getDistrictName(restaurant);
        stopEl.textContent = stopCode ? `${stopCode} \u00b7 ${district}` : district;
    }
    if (nameEl) nameEl.textContent = restaurant.name;
    if (metaEl) {
        metaEl.textContent = `${restaurant.category}${restaurant.cuisine ? ' \u00b7 ' + restaurant.cuisine : ''} \u00b7 ${restaurant.location || 'Malang'}`;
    }
    if (questEl) {
        const questText = '';
        questEl.textContent = questText;
        const isEmpty = questText.trim() === '';
        questEl.classList.toggle('hidden', isEmpty);
        if (questSep) {
            questSep.classList.toggle('hidden', isEmpty);
        }
    }
    if (checkinBtn) {
        checkinBtn.setAttribute('data-checkin-restaurant', restaurant.id);
        checkinBtn.setAttribute('data-restaurant-name', restaurant.name);
    }
    if (detailLink) {
        const ext = getPageExtension();
        const prefix = isHome ? 'pages/' : '';
        detailLink.setAttribute('href', `${prefix}restaurant${ext}?id=${encodeURIComponent(restaurant.id)}`);
    }
    renderQuestUI();
}

function buildMultiMarkerMap(containerId, inspectorId, isHome = false) {
    const container = document.getElementById(containerId);
    if (!container) return null;

    if (typeof window === 'undefined' || !window.L || typeof window.L.map !== 'function') {
        container.innerHTML = '<div class="p-6 text-center text-xs text-dark/60">Interactive map requires Leaflet.js. Use the restaurant cards below to explore.</div>';
        return null;
    }

    container.innerHTML = '';
    const L = window.L;

    function getMapSourceRestaurants() {
        const list = isHome ? getOrderedHomeRestaurants(getRestaurants()) : getRestaurants();
        return list.filter(r => isValidRestaurantCoordinate(r.latitude, r.longitude));
    }

    const restaurants = getMapSourceRestaurants();
    const defaultCenter = restaurants.length > 0 ? [restaurants[0].latitude, restaurants[0].longitude] : [-7.9580, 112.6215];

    const map = L.map(container, {
        center: defaultCenter,
        zoom: 14,
        scrollWheelZoom: false
    });

    const apiKey = (typeof window !== 'undefined' && window.GEOAPIFY_API_KEY) || GEOAPIFY_API_KEY;
    const hasCustomGeoKey = Boolean(apiKey && typeof apiKey === 'string' && apiKey !== 'YOUR_API_KEY');
    const tileUrl = hasCustomGeoKey
        ? `https://maps.geoapify.com/v1/tile/osm-bright/{z}/{x}/{y}.png?apiKey=${encodeURIComponent(apiKey)}`
        : 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';

    L.tileLayer(tileUrl, {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors'
    }).addTo(map);

    const markersById = new Map();
    const markerLayer = L.layerGroup().addTo(map);
    const inspectorEl = document.getElementById(inspectorId);
    let currentSelectedId = restaurants[0] ? restaurants[0].id : null;
    let activeCategoryFilter = 'all';

    function createPinIcon(restaurant, isSelected) {
        const stopCode = getAtlasStopCode(restaurant);
        const stopNum = stopCode ? stopCode.replace('STOP ', '') : '';
        const safeName = escapeMapHtml(restaurant.name || '');
        if (isSelected) {
            const stopBadge = stopCode
                ? `<span style="display:inline-block;padding:1px 5px;background:rgba(0,0,0,0.22);border-radius:999px;font-size:9px;font-weight:700;letter-spacing:0.04em;">${escapeMapHtml(stopCode)}</span>`
                : '';
            return L.divIcon({
                className: 'bitemap-quest-pin bitemap-quest-pin--selected',
                html: `<div style="display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;background:#C85C3A;color:#fff;font-weight:600;font-size:11px;box-shadow:0 3px 12px rgba(200,92,58,0.4);border:2px solid #fff;white-space:nowrap;">${stopBadge}<span>${safeName}</span></div>`,
                iconSize: [120, 28],
                iconAnchor: [60, 14],
                popupAnchor: [0, -16]
            });
        }
        return L.divIcon({
            className: 'bitemap-quest-pin',
            html: `<div style="display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:999px;background:#24211D;color:#fff;font-weight:700;font-size:11px;letter-spacing:0.02em;box-shadow:0 2px 8px rgba(36,33,29,0.3);border:2px solid #fff;"><span>${escapeMapHtml(stopNum || '\u2022')}</span></div>`,
            iconSize: [28, 28],
            iconAnchor: [14, 14],
            popupAnchor: [0, -16]
        });
    }

    function syncCardHighlights(selectedId, shouldScrollCard = false) {
        $$('.restaurant-card').forEach(card => {
            if (selectedId && (card.dataset.id === selectedId || card.dataset.restaurantId === selectedId)) {
                card.classList.add('ring-2', 'ring-terracotta');
                if (shouldScrollCard && !isHome) {
                    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }
            } else {
                card.classList.remove('ring-2', 'ring-terracotta');
            }
        });
    }

    function selectRestaurantOnMap(restaurant, shouldScrollCard = false, recordVisit = false) {
        if (!restaurant) return;
        currentSelectedId = restaurant.id;
        updateSelectedInspector(inspectorEl, restaurant, isHome);

        // Update marker icons so active marker is highlighted cleanly
        markersById.forEach((entry, id) => {
            entry.marker.setIcon(createPinIcon(entry.restaurant, id === currentSelectedId));
        });

        // Highlight matching card in DOM
        syncCardHighlights(currentSelectedId, shouldScrollCard);

        const entry = markersById.get(restaurant.id);
        if (entry && entry.marker) {
            map.flyTo([restaurant.latitude, restaurant.longitude], 15, { duration: 0.5 });
            entry.marker.openPopup();
        }

        if (recordVisit) {
            recordQuestAction(`visit:${restaurant.id}`, `Inspected ${restaurant.name}`, true);
        }
    }

    // Bind "Next Stop" button if present in the inspector
    const nextBtn = inspectorEl ? inspectorEl.querySelector('[data-inspector="next-stop-btn"]') : null;
    if (nextBtn && !nextBtn.dataset.boundNext) {
        nextBtn.dataset.boundNext = 'true';
        nextBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const allActive = Array.from(markersById.values()).map(entry => entry.restaurant);
            if (allActive.length === 0) return;
            const currentIdx = allActive.findIndex(r => r.id === currentSelectedId);
            const nextIdx = (currentIdx + 1) % allActive.length;
            selectRestaurantOnMap(allActive[nextIdx], true, true);
        });
    }

    function renderMarkers(list) {
        markerLayer.clearLayers();
        markersById.clear();
        const bounds = [];

        list.forEach((r, idx) => {
            if (!isValidRestaurantCoordinate(r.latitude, r.longitude)) return;
            const ext = getPageExtension();
            const detailHref = `${isHome ? 'pages/' : ''}restaurant${ext}?id=${encodeURIComponent(r.id)}`;
            const isSelected = currentSelectedId ? (r.id === currentSelectedId) : (idx === 0);
            const stopCode = getAtlasStopCode(r);
            const districtName = getDistrictName(r);
            const popupEyebrow = stopCode
                ? `${escapeMapHtml(stopCode)} &middot; ${escapeMapHtml(districtName)}`
                : escapeMapHtml(districtName);

            const marker = L.marker([r.latitude, r.longitude], {
                icon: createPinIcon(r, isSelected),
                title: r.name
            });

            // Minimal popup: stop code (when defined), district, restaurant name, category, and one primary action
            marker.bindPopup(`
                <div style="min-width:175px;font-family:'Poppins',sans-serif;padding:3px 0;">
                    <div style="font-size:10px;font-weight:700;letter-spacing:0.08em;color:#C85C3A;text-transform:uppercase;margin-bottom:2px;">${popupEyebrow}</div>
                    <div style="font-size:13px;font-weight:600;color:#24211D;line-height:1.3;">${escapeMapHtml(r.name || '')}</div>
                    <div style="font-size:11px;color:rgba(36,33,29,0.65);margin:2px 0 8px;">${escapeMapHtml(r.category || '')}</div>
                    <a href="${escapeMapHtml(detailHref)}" style="display:inline-block;font-size:11px;font-weight:600;color:#C85C3A;text-decoration:none;">View Details &rarr;</a>
                </div>
            `);

            marker.on('click', () => {
                selectRestaurantOnMap(r, true, true);
            });

            marker.addTo(markerLayer);
            markersById.set(r.id, { marker, restaurant: r });
            bounds.push([r.latitude, r.longitude]);
        });

        if (bounds.length > 1) {
            map.fitBounds(bounds, { padding: [40, 40], maxZoom: 15 });
        } else if (bounds.length === 1) {
            map.setView(bounds[0], 15);
        }
    }

    function syncFilteredRestaurants(list) {
        const candidates = Array.isArray(list) ? list : [];
        const valid = candidates.filter(r => isValidRestaurantCoordinate(r.latitude, r.longitude));
        const preserved = currentSelectedId ? valid.find(r => r.id === currentSelectedId) : null;
        const nextSelected = preserved || valid[0] || null;
        currentSelectedId = nextSelected ? nextSelected.id : null;

        renderMarkers(valid);

        if (nextSelected) {
            markersById.forEach((entry, id) => {
                entry.marker.setIcon(createPinIcon(entry.restaurant, id === currentSelectedId));
            });
            updateSelectedInspector(inspectorEl, nextSelected, isHome);
        }
        syncCardHighlights(currentSelectedId, false);
        return valid.length;
    }

    function refreshCatalog(categoryOverride = undefined) {
        if (typeof categoryOverride === 'string') {
            activeCategoryFilter = categoryOverride || 'all';
        }
        const valid = getMapSourceRestaurants();
        const subset = activeCategoryFilter === 'all'
            ? valid
            : valid.filter(r => (r.category || '').toLowerCase() === activeCategoryFilter.toLowerCase());
        return syncFilteredRestaurants(subset);
    }

    syncFilteredRestaurants(restaurants);

    setTimeout(() => {
        try { map.invalidateSize(); } catch (_) {}
    }, 200);

    return {
        map,
        renderMarkers,
        syncFilteredRestaurants,
        refreshCatalog,
        selectRestaurantOnMap,
        syncCardHighlights,
        getSelectedRestaurantId: () => currentSelectedId,
        getMarkerIds: () => Array.from(markersById.keys()),
        getFilterCategory: () => activeCategoryFilter,
        fitAll: () => {
            const pts = Array.from(markersById.values()).map(entry => entry.marker.getLatLng());
            if (pts.length > 1) {
                map.fitBounds(L.latLngBounds(pts), { padding: [40, 40], maxZoom: 15 });
            } else if (pts.length === 1) {
                map.setView(pts[0], 15);
            }
        }
    };
}

function syncExploreMapMarkers(filteredRestaurants) {
    if (!activeExploreDiscoveryMap) return;
    if (typeof activeExploreDiscoveryMap.syncFilteredRestaurants === 'function') {
        activeExploreDiscoveryMap.syncFilteredRestaurants(filteredRestaurants || []);
        return;
    }
    activeExploreDiscoveryMap.renderMarkers(filteredRestaurants || []);
    if (Array.isArray(filteredRestaurants) && filteredRestaurants.length > 0) {
        const inspectorEl = document.getElementById('selected-marker-inspector');
        updateSelectedInspector(inspectorEl, filteredRestaurants[0], false);
    }
}

function initDiscoveryMaps() {
    if (document.getElementById('explore-discovery-map') && !activeExploreDiscoveryMap) {
        activeExploreDiscoveryMap = buildMultiMarkerMap('explore-discovery-map', 'selected-marker-inspector', false);
        const resetBtn = document.getElementById('btn-reset-map-bounds');
        if (resetBtn && activeExploreDiscoveryMap && !resetBtn.dataset.boundReset) {
            resetBtn.dataset.boundReset = 'true';
            resetBtn.addEventListener('click', () => activeExploreDiscoveryMap.fitAll());
        }
    }

    if (document.getElementById('home-discovery-map') && !activeHomeDiscoveryMap) {
        activeHomeDiscoveryMap = buildMultiMarkerMap('home-discovery-map', 'home-selected-inspector', true);
        const homeResetBtn = document.getElementById('btn-home-reset-map');
        if (homeResetBtn && activeHomeDiscoveryMap && !homeResetBtn.dataset.boundReset) {
            homeResetBtn.dataset.boundReset = 'true';
            homeResetBtn.addEventListener('click', () => activeHomeDiscoveryMap.fitAll());
        }

        // Bind Homepage Map Category Filter Chips once
        $$('.btn-home-map-filter').forEach(btn => {
            if (btn.dataset.homeFilterBound) return;
            btn.dataset.homeFilterBound = 'true';
            btn.addEventListener('click', () => {
                const cat = btn.getAttribute('data-map-category') || 'all';
                $$('.btn-home-map-filter').forEach(b => {
                    b.classList.remove('bg-dark', 'text-white', 'border-dark', 'is-active');
                    b.classList.add('bg-white', 'text-dark/75', 'border-dark/12');
                });
                btn.classList.add('bg-dark', 'text-white', 'border-dark', 'is-active');
                btn.classList.remove('bg-white', 'text-dark/75', 'border-dark/12');

                const count = activeHomeDiscoveryMap.refreshCatalog(cat);
                if (count > 0) {
                    const selectedId = activeHomeDiscoveryMap.getSelectedRestaurantId();
                    const selectedRest = selectedId ? getRestaurantById(selectedId) : null;
                    if (selectedRest) {
                        activeHomeDiscoveryMap.selectRestaurantOnMap(selectedRest, false, false);
                    }
                }
            });
        });
    }
}

function initCulinaryQuestSystem() {
    if (typeof document === 'undefined') return;

    // 1. Automatically record visit:<id> when viewing a restaurant detail page
    const params = new URLSearchParams(window.location.search);
    const detailId = params.get('id');
    if (detailId && document.getElementById('restaurant-name')) {
        const rest = getRestaurantById(detailId);
        if (rest) {
            recordQuestAction(`visit:${rest.id}`, `Explored ${rest.name} detail page`, true);
        }
    }

    // 2. Delegate clicks for "Focus on Map", "Check In (+25 XP)", "Save ♥" quest buttons, and "Reset Progress"
    if (!document.body.dataset.questEventsBound) {
        document.body.dataset.questEventsBound = 'true';

        document.body.addEventListener('click', (e) => {
            const focusBtn = e.target.closest('.btn-focus-map');
            if (focusBtn) {
                e.preventDefault();
                const restId = focusBtn.getAttribute('data-focus-restaurant');
                const rest = getRestaurantById(restId);
                if (rest) {
                    const targetMap = activeExploreDiscoveryMap || activeHomeDiscoveryMap;
                    if (targetMap) {
                        targetMap.selectRestaurantOnMap(rest, false, true);
                        const mapEl = document.getElementById('explore-discovery-map') || document.getElementById('home-discovery-map');
                        if (mapEl) mapEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    }
                }
                return;
            }

            const checkinBtn = e.target.closest('.btn-quest-checkin');
            if (checkinBtn) {
                e.preventDefault();
                const restId = checkinBtn.getAttribute('data-checkin-restaurant');
                const rest = getRestaurantById(restId);
                const restName = (rest && rest.name) || checkinBtn.getAttribute('data-restaurant-name') || 'Restaurant';
                if (restId) {
                    // Recording check-in also counts as having visited/inspected the spot
                    recordQuestAction(`visit:${restId}`, '', true);
                    recordQuestAction(`checkin:${restId}`, `Checked in at ${restName}`);
                }
                return;
            }

            const questFavBtn = e.target.closest('.btn-quest-fav');
            if (questFavBtn) {
                e.preventDefault();
                const restId = questFavBtn.getAttribute('data-fav-restaurant');
                const rest = getRestaurantById(restId);
                if (restId) {
                    if (!isFavorite(restId)) {
                        toggleFavorite(restId);
                        refreshAllFavoriteButtons();
                    } else {
                        recordQuestAction(`fav:${restId}`, `Saved ${rest ? rest.name : restId} to Favorites`);
                    }
                }
                return;
            }

            const resetBtn = e.target.closest('.btn-reset-quest-progress');
            if (resetBtn) {
                e.preventDefault();
                resetQuestProgress();
            }
        });
    }

    renderQuestUI();
}

// ==========================================
// Shared Initialization
// ==========================================

/**
 * Refreshes Home discovery surfaces (Featured cards, Home Atlas markers/inspector,
 * and Quest button states) cleanly once async catalog hydration settles.
 * Leaves non-Home views untouched.
 */
function refreshHomeAfterCatalogHydration() {
    if (typeof document === 'undefined') return;
    const isRemoteReady = getCatalogStatus() === 'ready';
    renderHomepageRails({ force: isRemoteReady });
    if (activeHomeDiscoveryMap && isRemoteReady && typeof activeHomeDiscoveryMap.refreshCatalog === 'function') {
        activeHomeDiscoveryMap.refreshCatalog();
    }
    if (typeof renderQuestUI === 'function') {
        renderQuestUI();
    }
}

function initBiteMap() {
    try {
        if (typeof window !== 'undefined' && window.sessionStorage && typeof window.location !== 'undefined') {
            const directExt = getPageExtension();
            const curPage = getCurrentPage();
            const isHtmlOnlyPage = curPage === 'reservation' || curPage === 'reservation-ticket' || curPage === 'dashboard' || curPage === 'login' || curPage === 'register' || curPage === 'admin';
            if (directExt === '.php') {
                window.sessionStorage.setItem('bitemap_runtime_ext', '.php');
            } else if (!isHtmlOnlyPage) {
                window.sessionStorage.setItem('bitemap_runtime_ext', '.html');
            }
        }
    } catch (_) {}

    const catalogPromise = hydrateRestaurantCatalog();
    if (catalogPromise && typeof catalogPromise.then === 'function') {
        if (typeof boundDetailCatalogPromises !== 'undefined' && boundDetailCatalogPromises) {
            boundDetailCatalogPromises.add(catalogPromise);
        }
        if (typeof boundReservationCatalogPromises !== 'undefined' && boundReservationCatalogPromises) {
            boundReservationCatalogPromises.add(catalogPromise);
        }
        if (typeof boundTicketCatalogPromises !== 'undefined' && boundTicketCatalogPromises) {
            boundTicketCatalogPromises.add(catalogPromise);
        }
        if (typeof boundDashboardCatalogPromises !== 'undefined' && boundDashboardCatalogPromises) {
            boundDashboardCatalogPromises.add(catalogPromise);
        }
        catalogPromise.then(async () => {
            if (typeof refreshHomeAfterCatalogHydration === 'function') {
                refreshHomeAfterCatalogHydration();
            }
            if (typeof refreshExploreAfterCatalogHydration === 'function') {
                refreshExploreAfterCatalogHydration({ preservePageLimit: true });
            }
            if (typeof refreshDetailAfterCatalogHydration === 'function') {
                await refreshDetailAfterCatalogHydration();
            }
            if (typeof reconcileReservationAfterHydration === 'function') {
                await reconcileReservationAfterHydration();
            }
            if (typeof reconcileTicketAfterHydration === 'function') {
                await reconcileTicketAfterHydration({ catalogHydrationOnly: true });
            }
            if (typeof document !== 'undefined') {
                refreshAllFavoriteButtons();
                renderDashboardFavoritesGrid();
            }
            if (typeof reconcileDashboardReservationPreview === 'function') {
                await reconcileDashboardReservationPreview({ catalogHydrationOnly: true });
            }
        });
    }
    initHeroSearch();
    // Render dynamic cards on explore page only if not already server-rendered by PHP
    const exploreSearch = $('#explore-search');
    const exploreGrid = $('.restaurant-grid');
    if (exploreSearch && exploreGrid && exploreGrid.querySelectorAll('.restaurant-card').length === 0) {
        renderRestaurantCards(getRestaurants(), exploreGrid);
    }
    renderHomepageRails();
    initDiscoveryMaps();
    initCulinaryQuestSystem();
    initNearbyDiscovery();
    initLocationAutocomplete();
    initRestaurantDetail();
    initDashboard();
    initMobileNavigation();
    initExploreFilters();
    initFavorites();
    initFavoritesCrossTabSync();
    initRestaurantGallery();
    initReservation();
    initReservationTicket();
    initAuth();
    initAdmin();
}

initBiteMap();