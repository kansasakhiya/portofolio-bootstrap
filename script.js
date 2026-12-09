/**
 * ==========================================================================
 * SCRIPT.JS — PORTOFOLIO KHANSA SAKHIYA PUTRI
 * Tema: Full Dark Maroon & Velvet Burgundy
 * Fitur: Dukungan 2 Bahasa (ID & EN), Galeri Projek IT & Khansa Beauty Nails,
 *        Sertifikat, Lightbox Modal, dan Animasi GSAP + ScrollTrigger
 * ==========================================================================
 */

/**
 * 1. STATE GLOBAL BAHASA, FILTER & MODAL LIGHTBOX
 */
let currentLang = 'id';
let currentFilter = 'all';
let activeModalList = [];
let currentModalIndex = 0;

/**
 * 2. KAMUS TERJEMAHAN BILINGUAL (BAHASA INDONESIA & ENGLISH)
 */
const translations = {
  id: {
    nav_about: 'Tentang',
    nav_skills: 'Keahlian',
    nav_gallery: 'Projek & Galeri',
    nav_certificates: 'Sertifikat',
    nav_contact: 'Kontak',
    hero_badge: 'Pelajar SMKN 1 Blitar • TKJ',
    hero_eyebrow: 'Portofolio Pribadi & Kreatif',
    hero_subtitle:
      'Pelajar jurusan <strong class="text-burgundy-dark fw-semibold">Teknik Komputer dan Jaringan (TKJ)</strong> di SMKN 1 Blitar yang menekuni pengembangan database MySQL &amp; aplikasi web sebagai <strong class="text-burgundy-main fw-semibold">Junior IT</strong>, sekaligus merintis brand kecantikan kuku <strong class="text-burgundy-accent fw-semibold">Khansa Beauty Nails</strong>.',
    pill_junior_it: 'Junior IT (TKJ)',
    pill_mysql: 'MySQL & Web App',
    hero_cta_primary: 'Lihat Karya & Galeri',
    hero_cta_secondary: 'Hubungi Saya',
    badge_it_sub: 'TKJ • MySQL & Web',
    badge_nail_sub: 'Nail Art Studio',
    about_badge: 'Tentang Saya',
    about_title: 'Memadukan Logika Teknologi & Sentuhan Seni Kecantikan',
    about_p1:
      'Halo! Saya <strong class="text-burgundy-dark">Khansa Sakhiya Putri</strong>, pelajar aktif jurusan <strong class="text-burgundy-main">Teknik Komputer dan Jaringan (TKJ)</strong> di <strong class="text-burgundy-dark">SMKN 1 Blitar</strong>. Saya memiliki ketertarikan kuat dalam pengelolaan basis data relasional MySQL, pembuatan aplikasi kasir berbasis web, serta konfigurasi dasar jaringan komputer.',
    about_p2:
      'Di samping dunia teknologi informasi, saya juga mengelola <em class="fst-italic">small business</em> kecantikan kuku bernama <strong class="text-burgundy-accent">Khansa Beauty Nails</strong>. Melalui usaha ini, saya menghadirkan layanan manicure, <em class="fst-italic">gel polish</em>, desain <em class="fst-italic">nail art</em> estetik, dan <em class="fst-italic">nail extension</em> yang mengutamakan ketelitian, kebersihan, serta kepuasan setiap pelanggan.',
    role_it_tag: 'Kompetensi TKJ',
    role_it_desc:
      'Fokus pada perancangan struktur basis data yang rapi, pengembangan aplikasi web operasional, serta pemahaman infrastruktur jaringan komputer.',
    role_it_li1: 'Perancangan &amp; manajemen basis data relasional <strong>MySQL</strong> (ERD &amp; Query SQL).',
    role_it_li2: 'Pengembangan <strong>Aplikasi Kasir Berbasis Web</strong> untuk pencatatan transaksi &amp; stok.',
    role_it_li3: 'Konfigurasi dasar jaringan komputer, IP addressing, dan troubleshooting perangkat.',
    role_it_link: 'Lihat Projek IT',
    role_nail_tag: 'Small Business',
    role_nail_desc:
      'Menghadirkan layanan perawatan kuku, gel polish, dan desain nail art estetik yang higienis serta personal bagi setiap klien.',
    role_nail_li1: 'Layanan <strong>Nail Gel Polish</strong>, manicure prep higienis, dan <strong>Nail Extension</strong>.',
    role_nail_li2: 'Desain <strong>Custom Nail Art</strong> bertema soft pink coquette, chrome glaze, hingga floral.',
    role_nail_li3: 'Layanan konsultasi desain, reservasi jadwal fleksibel, serta perawatan <strong>Gel Removal</strong>.',
    role_nail_link: 'Lihat Galeri & Pricelist',
    skills_badge: 'Kompetensi & Keterampilan',
    skills_title: 'Keahlian Saya',
    skills_subtitle:
      'Keterampilan praktis yang saya kuasai dan terus kembangkan di bidang teknologi informasi maupun seni perawatan kuku.',
    skills_it_sub: 'Database, Pemrograman Web & Jaringan Komputer',
    skills_nail_sub: 'Estetika Kuku, Nail Art & Layanan Pelanggan',
    gallery_badge: 'Portofolio & Dokumentasi',
    gallery_title: 'Projek IT & Khansa Beauty Nails',
    gallery_subtitle:
      'Klik pada kartu projek atau hasil karya nail art untuk melihat <strong>Full Dokumentasi</strong> dalam tampilan pratinjau penuh.',
    filter_all: 'Semua',
    filter_it: 'Projek IT',
    card_full_doc: 'Full Dokumentasi',
    card_hover_zoom: 'Klik untuk Full Dokumentasi',
    cert_badge: 'Sertifikasi Kompetensi',
    cert_title: 'Sertifikat Saya',
    cert_subtitle:
      'Sertifikat resmi pencapaian kompetensi keahlian di bidang Teknik Komputer dan Jaringan.',
    cert_btn_preview: 'Lihat Full Sertifikat',
    contact_badge: 'Terhubung & Reservasi',
    contact_title: 'Mari Terhubung dengan Saya',
    contact_subtitle:
      'Ingin berdiskusi seputar projek IT atau melakukan reservasi nail art di <strong>Khansa Beauty Nails</strong>? Hubungi saya melalui saluran resmi di bawah ini.',
    contact_ig_personal_label: 'Instagram Pribadi',
    contact_ig_personal_desc: 'Ikuti keseharian dan aktivitas belajar saya di SMKN 1 Blitar.',
    contact_ig_nail_label: 'Instagram Khansa Beauty Nails',
    contact_ig_nail_desc: 'Lihat katalog desain nail art terbaru, promo bulanan, dan testimoni klien.',
    contact_wa_label: 'WhatsApp Khansa Beauty Nails',
    btn_open_ig: 'Buka Instagram',
    btn_open_catalog: 'Lihat Katalog IG',
    btn_chat_wa: 'Chat WhatsApp Otomatis',
    footer_copyright:
      '&copy; 2026 <strong class="text-white">Khansa Sakhiya Putri</strong> &mdash; Pelajar SMKN 1 Blitar &amp; Founder Khansa Beauty Nails',
    footer_back_top: 'Kembali ke Atas',
    toast_copied: 'berhasil disalin ke clipboard!'
  },
  en: {
    nav_about: 'About',
    nav_skills: 'Skills',
    nav_gallery: 'Projects & Gallery',
    nav_certificates: 'Certificates',
    nav_contact: 'Contact',
    hero_badge: 'Student at SMKN 1 Blitar • TKJ',
    hero_eyebrow: 'Personal & Creative Portfolio',
    hero_subtitle:
      'A <strong class="text-burgundy-dark fw-semibold">Computer &amp; Network Engineering (TKJ)</strong> student at SMKN 1 Blitar passionate about MySQL database systems and web applications as a <strong class="text-burgundy-main fw-semibold">Junior IT</strong>, while running her nail art studio <strong class="text-burgundy-accent fw-semibold">Khansa Beauty Nails</strong>.',
    pill_junior_it: 'Junior IT (TKJ)',
    pill_mysql: 'MySQL & Web App',
    hero_cta_primary: 'View Works & Gallery',
    hero_cta_secondary: 'Contact Me',
    badge_it_sub: 'TKJ • MySQL & Web',
    badge_nail_sub: 'Nail Art Studio',
    about_badge: 'About Me',
    about_title: 'Blending Technology Logic with the Art of Beauty',
    about_p1:
      'Hello! I am <strong class="text-burgundy-dark">Khansa Sakhiya Putri</strong>, an active student majoring in <strong class="text-burgundy-main">Computer and Network Engineering (TKJ)</strong> at <strong class="text-burgundy-dark">SMKN 1 Blitar</strong>. I enjoy designing structured MySQL relational databases, building web-based cashier applications, and configuring fundamental computer networks.',
    about_p2:
      'Alongside my journey in information technology, I founded and manage a nail beauty small business called <strong class="text-burgundy-accent">Khansa Beauty Nails</strong>. Through this brand, I offer hygienic manicures, <em class="fst-italic">gel polish</em>, aesthetic <em class="fst-italic">nail art</em>, and <em class="fst-italic">nail extensions</em> crafted with precision and care.',
    role_it_tag: 'TKJ Competency',
    role_it_desc:
      'Focused on clean database architecture, operational web application development, and foundational network infrastructure.',
    role_it_li1: 'Relational database design &amp; management using <strong>MySQL</strong> (ERD &amp; SQL Queries).',
    role_it_li2: 'Developing a <strong>Web-Based Cashier App</strong> for transaction &amp; inventory tracking.',
    role_it_li3: 'Basic network configuration, IP addressing, and hardware/software troubleshooting.',
    role_it_link: 'Explore IT Projects',
    role_nail_tag: 'Small Business',
    role_nail_desc:
      'Delivering hygienic nail care, glossy gel polish, and personalized aesthetic nail art designs for every client.',
    role_nail_li1: '<strong>Nail Gel Polish</strong>, hygienic cuticle manicure prep, and <strong>Nail Extensions</strong>.',
    role_nail_li2: '<strong>Custom Nail Art</strong> designs ranging from soft pink coquette to rose gold chrome and floral tips.',
    role_nail_li3: 'Design consultation, flexible appointment scheduling, and gentle <strong>Gel Removal</strong> care.',
    role_nail_link: 'View Gallery & Pricelist',
    skills_badge: 'Skills & Expertise',
    skills_title: 'My Skills',
    skills_subtitle:
      'Practical capabilities I have developed across both information technology and professional nail care.',
    skills_it_sub: 'Database Management, Web Apps & Networking',
    skills_nail_sub: 'Nail Aesthetics, Custom Nail Art & Client Care',
    gallery_badge: 'Portfolio & Documentation',
    gallery_title: 'IT Projects & Khansa Beauty Nails',
    gallery_subtitle:
      'Click any project or nail documentation card to open its <strong>Full Documentation</strong> in full-screen preview.',
    filter_all: 'All',
    filter_it: 'IT Projects',
    card_full_doc: 'Full Documentation',
    card_hover_zoom: 'Click for Full Documentation',
    cert_badge: 'Competency Certification',
    cert_title: 'My Certificate',
    cert_subtitle:
      'Official competency certification in Computer and Network Engineering (TKJ).',
    cert_btn_preview: 'View Full Certificate',
    contact_badge: 'Connect & Booking',
    contact_title: 'Let’s Get in Touch',
    contact_subtitle:
      'Interested in discussing an IT project or booking a nail session at <strong>Khansa Beauty Nails</strong>? Reach out through the official channels below.',
    contact_ig_personal_label: 'Personal Instagram',
    contact_ig_personal_desc: 'Follow my daily life and school journey at SMKN 1 Blitar.',
    contact_ig_nail_label: 'Khansa Beauty Nails Instagram',
    contact_ig_nail_desc: 'Browse the latest nail art catalog, monthly promos, and client reviews.',
    contact_wa_label: 'Khansa Beauty Nails WhatsApp',
    btn_open_ig: 'Open Instagram',
    btn_open_catalog: 'View IG Catalog',
    btn_chat_wa: 'Auto WhatsApp Chat',
    footer_copyright:
      '&copy; 2026 <strong class="text-white">Khansa Sakhiya Putri</strong> &mdash; SMKN 1 Blitar Student &amp; Founder of Khansa Beauty Nails',
    footer_back_top: 'Back to Top',
    toast_copied: 'copied to clipboard!'
  }
};

/**
 * 3. DATA KEAHLIAN BILINGUAL
 */
const skillsData = {
  it: [
    {
      icon: 'database',
      name: { id: 'MySQL & Perancangan Database', en: 'MySQL & Database Design' },
      desc: {
        id: 'Pembuatan ERD, normalisasi tabel, relasi Primary/Foreign Key, dan query SQL.',
        en: 'ERD modeling, table normalization, Primary/Foreign Key relations, and SQL queries.'
      }
    },
    {
      icon: 'shopping-bag',
      name: { id: 'Aplikasi Kasir Berbasis Web', en: 'Web-Based Cashier Application' },
      desc: {
        id: 'Pengembangan sistem Point of Sale (POS) untuk pencatatan transaksi dan manajemen stok.',
        en: 'Developing Point of Sale (POS) systems for transaction tracking and inventory control.'
      }
    },
    {
      icon: 'network',
      name: { id: 'Jaringan Komputer Dasar (TKJ)', en: 'Computer Networking Fundamentals' },
      desc: {
        id: 'Konfigurasi jaringan lokal (LAN), pengalamatan IP, crimping kabel, dan routing dasar.',
        en: 'Local Area Network (LAN) setup, IP addressing, cabling, and basic routing configuration.'
      }
    },
    {
      icon: 'code',
      name: { id: 'HTML, CSS & Logika Pemrograman', en: 'HTML, CSS & Programming Logic' },
      desc: {
        id: 'Membangun tampilan antarmuka web responsif dan alur logika CRUD terstruktur.',
        en: 'Building responsive web interfaces and structured CRUD application logic.'
      }
    }
  ],
  nailish: [
    {
      icon: 'sparkles',
      name: { id: 'Nail Gel Polish & Manicure Prep', en: 'Nail Gel Polish & Manicure Prep' },
      desc: {
        id: 'Perawatan kutikula higienis dan aplikasi gel polish halus dengan hasil berkilau tahan lama.',
        en: 'Hygienic cuticle preparation and smooth gel polish application with long-lasting shine.'
      }
    },
    {
      icon: 'heart',
      name: { id: 'Custom Nail Art Design', en: 'Custom Nail Art Design' },
      desc: {
        id: 'Melukis desain coquette bow, floral minimalis, French tip, hingga aksen mutiara & charm.',
        en: 'Hand-painted coquette bows, minimalist florals, French tips, and pearl/charm accents.'
      }
    },
    {
      icon: 'gem',
      name: { id: 'Nail Extension & Gel Removal', en: 'Nail Extension & Gel Removal' },
      desc: {
        id: 'Pemasangan soft gel nail extension presisi serta pembersihan gel aman bagi kuku alami.',
        en: 'Precision soft gel nail extensions and gentle gel removal safe for natural nails.'
      }
    },
    {
      icon: 'store',
      name: { id: 'Manajemen Khansa Beauty Nails', en: 'Khansa Beauty Nails Management' },
      desc: {
        id: 'Pengelolaan jadwal booking pelanggan, katalog media sosial, dan pelayanan klien.',
        en: 'Managing client appointment bookings, social media catalogs, and customer care.'
      }
    }
  ]
};

/**
 * 4. DATA PORTOFOLIO BILINGUAL
 */
const portfolioItems = [
  {
    id: 'it-mysql',
    category: 'it',
    badge: { id: 'Projek IT • Database', en: 'IT Project • Database' },
    title: { id: 'Sistem Database MySQL', en: 'MySQL Database System' },
    shortDesc: {
      id: 'Perancangan skema basis data relasional (ERD), normalisasi tabel 3NF, serta query SQL terstruktur untuk pengelolaan data transaksi.',
      en: 'Relational database schema design (ERD), 3NF table normalization, and structured SQL queries for transaction data management.'
    },
    fullDesc: {
      id: 'Dokumentasi lengkap projek Sistem Database MySQL yang dikerjakan pada kompetensi TKJ SMKN 1 Blitar. Mencakup perancangan Entity Relationship Diagram (ERD), relasi antar tabel pelanggan, produk, dan transaksi menggunakan Primary Key & Foreign Key, serta implementasi query JOIN untuk laporan data yang akurat.',
      en: 'Full documentation of the MySQL Database System project built during TKJ studies at SMKN 1 Blitar. Includes Entity Relationship Diagram (ERD) modeling, relational mapping across customer, product, and transaction tables with Primary/Foreign Keys, and JOIN queries for accurate reporting.'
    },
    meta1Label: { id: 'Teknologi', en: 'Technologies' },
    meta1Value: { id: 'MySQL, SQL Query, ERD Design, Normalisasi 3NF', en: 'MySQL, SQL Queries, ERD Design, 3NF Normalization' },
    meta2Label: { id: 'Status Projek', en: 'Project Status' },
    meta2Value: { id: 'Dokumentasi Praktikum TKJ • Selesai', en: 'TKJ Lab Documentation • Completed' },
    image: 'database.jpeg',
    githubUrl: null,
    actionUrl: null
  },
  {
    id: 'it-cashier',
    category: 'it',
    badge: { id: 'Projek IT • Web App', en: 'IT Project • Web App' },
    title: { id: 'Aplikasi Kasir Berbasis Web', en: 'Web-Based Cashier App' },
    shortDesc: {
      id: 'Aplikasi Point of Sale (POS) berbasis web untuk pencatatan transaksi penjualan, kalkulasi total otomatis, dan pembaruan stok.',
      en: 'Web-based Point of Sale (POS) application for recording sales transactions, automatic total calculation, and real-time stock updates.'
    },
    fullDesc: {
      id: 'Aplikasi Kasir Berbasis Web yang dirancang untuk membantu operasional usaha kecil maupun toko. Mendukung input item layanan/produk, perhitungan total pembayaran otomatis, pencatatan riwayat transaksi terintegrasi database MySQL, serta rekap pendapatan harian.',
      en: 'A Web-Based Cashier Application built to streamline small business and retail operations. Supports product/service item entry, automatic payment calculation, MySQL-integrated transaction history, and daily revenue summaries.'
    },
    meta1Label: { id: 'Tech Stack', en: 'Tech Stack' },
    meta1Value: { id: 'HTML, CSS, JavaScript, PHP & MySQL', en: 'HTML, CSS, JavaScript, PHP & MySQL' },
    meta2Label: { id: 'Repository', en: 'Repository' },
    meta2Value: { id: 'Tersedia di GitHub', en: 'Available on GitHub' },
    image: 'kasir.jpeg',
    githubUrl: 'https://github.com/khansasakhiya/aplikasi-kasir-web',
    actionLabel: { id: 'Buka Repository GitHub', en: 'Open GitHub Repository' },
    actionUrl: 'https://github.com/khansasakhiya/aplikasi-kasir-web'
  },
  {
    id: 'nail-result-1',
    category: 'nailish',
    badge: { id: 'Hasil Nail Art #1', en: 'Nail Art Result #1' },
    title: { id: 'Red Cat Eye', en: 'Red Cat Eye' },
    shortDesc: {
      id: 'Desain press-on nails dengan perpaduan warna merah yang elegan dan efek cat eye yang memberikan kilauan indah saat terkena cahaya. Tampilan ini menciptakan kesan mewah, anggun, dan menawan, cocok untuk kamu yang ingin tampil percaya diri dengan sentuhan kuku yang memikat.',
      en: 'A beautiful press-on nails design featuring an elegant red shade with a stunning cat-eye effect that creates a captivating shine under the light. This design brings a luxurious, graceful, and charming look, perfect for adding a touch of elegance to your style.'
    },
    fullDesc: {
      id: 'Desain press-on nails dengan perpaduan warna merah yang elegan dan efek cat eye yang memberikan kilauan indah saat terkena cahaya. Tampilan ini menciptakan kesan mewah, anggun, dan menawan, cocok untuk kamu yang ingin tampil percaya diri dengan sentuhan kuku yang memikat.',
      en: 'A beautiful press-on nails design featuring an elegant red shade with a stunning cat-eye effect that creates a captivating shine under the light. This design brings a luxurious, graceful, and charming look, perfect for adding a touch of elegance to your style.'
    },
    meta1Label: { id: 'Jenis & Efek', en: 'Style & Finish' },
    meta1Value: { id: 'Press-On Nails • Red Magnetic Cat Eye', en: 'Press-On Nails • Red Magnetic Cat Eye' },
    meta2Label: { id: 'Kesan Tampilan', en: 'Look & Vibe' },
    meta2Value: { id: 'Mewah, Anggun & Menawan', en: 'Luxurious, Graceful & Charming' },
    image: 'cateye.jpeg',
    githubUrl: null,
    actionLabel: { id: 'Tanya Desain Ini via WhatsApp', en: 'Inquire This Design on WhatsApp' },
    actionUrl: 'https://wa.me/62857085242456?text=halo%20kak%20mau%20tanya%20tanya%20tentang%20nails'
  },
  {
    id: 'nail-result-2',
    category: 'nailish',
    badge: { id: 'Hasil Nail Art #2', en: 'Nail Art Result #2' },
    title: { id: 'Red Nail Art Motif', en: 'Red Nail Art Motif' },
    shortDesc: {
      id: 'Desain kuku dengan perpaduan warna merah dan sentuhan motif nail art yang memberikan tampilan unik dan menarik. Setiap detail motif menambah keindahan kuku, menciptakan kesan manis, artistik, dan elegan.',
      en: 'A nail art design featuring a combination of red shades and beautiful artistic details. Each motif adds a unique and charming touch, creating a sweet, creative, and elegant look.'
    },
    fullDesc: {
      id: 'Desain kuku dengan perpaduan warna merah dan sentuhan motif nail art yang memberikan tampilan unik dan menarik. Setiap detail motif menambah keindahan kuku, menciptakan kesan manis, artistik, dan elegan.',
      en: 'A nail art design featuring a combination of red shades and beautiful artistic details. Each motif adds a unique and charming touch, creating a sweet, creative, and elegant look.'
    },
    meta1Label: { id: 'Teknik & Desain', en: 'Technique & Design' },
    meta1Value: { id: 'Red Shades & Hand-Painted Motif Art', en: 'Red Shades & Hand-Painted Motif Art' },
    meta2Label: { id: 'Kesan Tampilan', en: 'Look & Vibe' },
    meta2Value: { id: 'Manis, Artistik & Elegan', en: 'Sweet, Creative & Elegant' },
    image: 'estetik.jpeg',
    githubUrl: null,
    actionLabel: { id: 'Tanya Desain Ini via WhatsApp', en: 'Inquire This Design on WhatsApp' },
    actionUrl: 'https://wa.me/62857085242456?text=halo%20kak%20mau%20tanya%20tanya%20tentang%20nails'
  },
  {
    id: 'nail-result-3',
    category: 'nailish',
    badge: { id: 'Hasil Nail Art #3', en: 'Nail Art Result #3' },
    title: { id: 'Press-On Nails', en: 'Press-On Nails' },
    shortDesc: {
      id: 'Press-on nails merupakan kuku palsu praktis yang dapat dipasang dan dilepas dengan mudah. Dirancang agar bisa digunakan kembali, sehingga memberikan kemudahan bagi siapa saja untuk mengganti tampilan kuku sesuai keinginan.',
      en: 'Press-on nails are practical artificial nails that can be easily applied and removed. They are designed to be reusable, allowing you to change your nail look whenever you like.'
    },
    fullDesc: {
      id: 'Press-on nails merupakan kuku palsu praktis yang dapat dipasang dan dilepas dengan mudah. Dirancang agar bisa digunakan kembali, sehingga memberikan kemudahan bagi siapa saja untuk mengganti tampilan kuku sesuai keinginan.',
      en: 'Press-on nails are practical artificial nails that can be easily applied and removed. They are designed to be reusable, allowing you to change your nail look whenever you like.'
    },
    meta1Label: { id: 'Keunggulan', en: 'Key Features' },
    meta1Value: { id: 'Praktis, Mudah Dipasang & Reusable', en: 'Practical, Easy to Apply & Reusable' },
    meta2Label: { id: 'Cocok Untuk', en: 'Best For' },
    meta2Value: { id: 'Ganti Tampilan Kuku Kapan Saja', en: 'Switching Nail Looks Anytime' },
    image: 'kotak.jpeg',
    githubUrl: null,
    actionLabel: { id: 'Tanya Desain Ini via WhatsApp', en: 'Inquire This Design on WhatsApp' },
    actionUrl: 'https://wa.me/62857085242456?text=halo%20kak%20mau%20tanya%20tanya%20tentang%20nails'
  },
  {
    id: 'nail-pricelist',
    category: 'nailish',
    badge: { id: 'Pricelist Resmi', en: 'Official Pricelist' },
    title: { id: 'Pricelist Khansa Beauty Nails', en: 'Khansa Beauty Nails Pricelist' },
    shortDesc: {
      id: 'Daftar harga resmi berbagai layanan perawatan dan kecantikan kuku di Khansa Beauty Nails, mulai dari Nail Gel Polish, Custom Nail Art, Press-On Nails, Nail Extension, hingga Gel Removal. Dilengkapi rincian paket yang jelas dan terjangkau agar kamu lebih mudah memilih perawatan sesuai keinginan.',
      en: 'Official price list for nail care and beauty treatments at Khansa Beauty Nails, ranging from Nail Gel Polish, Custom Nail Art, Press-On Nails, and Nail Extensions to Gel Removal. Designed with clear and affordable package details so you can easily choose your preferred treatment.'
    },
    fullDesc: {
      id: 'Daftar harga resmi berbagai layanan perawatan dan kecantikan kuku di Khansa Beauty Nails, mulai dari Nail Gel Polish, Custom Nail Art, Press-On Nails, Nail Extension, hingga Gel Removal. Dilengkapi rincian paket yang jelas dan terjangkau agar kamu lebih mudah memilih perawatan kuku sesuai kebutuhan dan gaya favoritmu.',
      en: 'Official price list for nail care and beauty treatments at Khansa Beauty Nails, ranging from Nail Gel Polish, Custom Nail Art, Press-On Nails, and Nail Extensions to Gel Removal. Designed with clear and affordable package details so you can easily choose the treatment that best matches your needs and favorite style.'
    },
    meta1Label: { id: 'Daftar Layanan', en: 'Available Services' },
    meta1Value: { id: 'Gel Polish, Custom Nail Art, Press-On, Extension & Removal', en: 'Gel Polish, Custom Nail Art, Press-On, Extension & Removal' },
    meta2Label: { id: 'Reservasi', en: 'Booking' },
    meta2Value: { id: 'WhatsApp & Instagram @khansa_beautynails', en: 'WhatsApp & Instagram @khansa_beautynails' },
    image: 'pl.jpeg',
    githubUrl: null,
    actionLabel: { id: 'Booking Sekarang via WhatsApp', en: 'Book Now via WhatsApp' },
    actionUrl: 'https://wa.me/62857085242456?text=halo%20kak%20mau%20tanya%20tanya%20tentang%20nails'
  }
];

/**
 * 5. DATA SERTIFIKAT BILINGUAL
 */
const certificateItem = {
  id: 'cert-tkj-smkn1blitar',
  badge: { id: 'Sertifikat Kompetensi • TKJ', en: 'Competency Certificate • TKJ' },
  title: {
    id: 'Sertifikat Kompetensi Teknik Komputer dan Jaringan (TKJ)',
    en: 'Competency Certificate in Computer and Network Engineering (TKJ)'
  },
  issuer: {
    id: 'Diterbitkan oleh SMKN 1 Blitar • Kompetensi Keahlian TKJ',
    en: 'Issued by SMKN 1 Blitar • Computer & Network Engineering Program'
  },
  fullDesc: {
    id: 'Sertifikat resmi yang menyatakan bahwa Khansa Sakhiya Putri telah mengikuti dan lulus uji kompetensi keahlian Teknik Komputer dan Jaringan (TKJ) di SMKN 1 Blitar.',
    en: 'Official certificate confirming that Khansa Sakhiya Putri has completed and passed the competency assessment in Computer and Network Engineering (TKJ) at SMKN 1 Blitar.'
  },
  meta1Label: { id: 'Institusi Penerbit', en: 'Issuing Institution' },
  meta1Value: { id: 'SMKN 1 Blitar (Jurusan TKJ)', en: 'SMKN 1 Blitar (TKJ Department)' },
  meta2Label: { id: 'Status Sertifikasi', en: 'Certification Status' },
  meta2Value: { id: 'Kompeten • Terverifikasi', en: 'Competent • Verified' },
  image: 'sertif.jpeg',
  actionUrl: null
};

/**
 * 6. FUNGSI RENDER DAFTAR KEAHLIAN
 */
function renderSkills() {
  const itContainer = document.getElementById('itSkillsContainer');
  const nailContainer = document.getElementById('nailSkillsContainer');
  if (!itContainer || !nailContainer) return;

  itContainer.innerHTML = skillsData.it.map(skill => `
    <div class="skill-item-box d-flex align-items-start gap-3">
      <span class="skill-item-icon-soft flex-shrink-0 mt-1">
        <i data-lucide="${skill.icon}" class="icon-xs"></i>
      </span>
      <div>
        <span class="skill-pill-badge mb-1">
          ${skill.name[currentLang]}
        </span>
        <p class="skill-item-desc m-0">
          ${skill.desc[currentLang]}
        </p>
      </div>
    </div>
  `).join('');

  nailContainer.innerHTML = skillsData.nailish.map(skill => `
    <div class="skill-item-box skill-item-box-accent d-flex align-items-start gap-3">
      <span class="skill-item-icon-gradient flex-shrink-0 mt-1">
        <i data-lucide="${skill.icon}" class="icon-xs"></i>
      </span>
      <div>
        <span class="skill-pill-badge skill-pill-badge-gold mb-1">
          ${skill.name[currentLang]}
        </span>
        <p class="skill-item-desc m-0">
          ${skill.desc[currentLang]}
        </p>
      </div>
    </div>
  `).join('');
}

/**
 * 7. FUNGSI RENDER KARTU PORTOFOLIO & GALERI
 */
function renderPortfolio(filter = 'all', animateCards = false) {
  const grid = document.getElementById('portfolioGrid');
  if (!grid) return;

  const filtered = filter === 'all'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === filter);

  const t = translations[currentLang];

  grid.innerHTML = filtered.map(item => {
    const isIt = item.category === 'it';
    return `
      <div class="col-md-6 col-lg-4 portfolio-card-col">
        <article
          onclick="openLightbox('portfolio', '${item.id}')"
          class="portfolio-card h-100 d-flex flex-column"
        >
          <!-- Bingkai Gambar Terbatas Tinggi Tetap 215px -->
          <div class="gallery-image-frame">
            <img
              src="${item.image}"
              alt="${item.title[currentLang]}"
            />
            <div class="gallery-hover-overlay">
              <span class="gallery-zoom-chip">
                <i data-lucide="maximize-2" class="icon-xs"></i>
                ${t.card_hover_zoom}
              </span>
            </div>

            <!-- Badge Kategori -->
            <span class="gallery-cat-badge ${isIt ? 'badge-it-dark' : 'badge-burgundy-solid'}">
              ${item.badge[currentLang]}
            </span>
          </div>

          <!-- Kontainer Teks Dark Velvet Burgundy di Bawah Gambar -->
          <div class="p-4 flex-grow-1 d-flex flex-column justify-content-between">
            <div class="mb-3">
              <h3 class="portfolio-card-title mb-2">
                ${item.title[currentLang]}
              </h3>
              <p class="portfolio-card-desc m-0">
                ${item.shortDesc[currentLang]}
              </p>
            </div>

            <!-- Footer Kartu -->
            <div class="portfolio-card-footer pt-3 d-flex align-items-center justify-content-between gap-2">
              <button type="button" class="btn-doc-trigger d-inline-flex align-items-center gap-1">
                <i data-lucide="eye" class="icon-xs"></i>
                <span>${t.card_full_doc}</span>
              </button>

              ${
                item.githubUrl
                  ? `<a
                      href="${item.githubUrl}"
                      target="_blank"
                      rel="noopener noreferrer"
                      onclick="event.stopPropagation()"
                      class="btn-github-chip"
                    >
                      <i data-lucide="github" class="icon-xs"></i>
                      <span>GitHub</span>
                    </a>`
                  : `<span class="tag-origin-chip">
                      ${isIt ? 'SMKN 1 Blitar' : 'Khansa Beauty Nails'}
                    </span>`
              }
            </div>
          </div>
        </article>
      </div>
    `;
  }).join('');

  if (animateCards && typeof gsap !== 'undefined') {
    gsap.fromTo(
      '.portfolio-card-col',
      { opacity: 0, y: 24, scale: 0.98 },
      { opacity: 1, y: 0, scale: 1, duration: 0.45, stagger: 0.08, ease: 'power2.out' }
    );
  }
}

/**
 * 8. FUNGSI RENDER SERTIFIKAT TUNGGAL
 */
function renderCertificate() {
  const container = document.getElementById('certificateContainer');
  if (!container) return;

  const t = translations[currentLang];

  container.innerHTML = `
    <article
      onclick="openLightbox('certificate', '${certificateItem.id}')"
      class="certificate-card d-flex flex-column"
    >
      <!-- Bingkai Gambar Sertifikat -->
      <div class="certificate-image-frame">
        <img
          src="${certificateItem.image}"
          alt="${certificateItem.title[currentLang]}"
        />
        <div class="certificate-hover-overlay">
          <span class="gallery-zoom-chip">
            <i data-lucide="zoom-in" class="icon-xs"></i>
            ${t.cert_btn_preview}
          </span>
        </div>
      </div>

      <!-- Kontainer Teks Sertifikat -->
      <div class="p-4 p-sm-5">
        <span class="cert-eyebrow d-block mb-1">
          ${certificateItem.badge[currentLang]}
        </span>
        <h3 class="portfolio-card-title mb-2">
          ${certificateItem.title[currentLang]}
        </h3>
        <p class="portfolio-card-desc mb-4">
          ${certificateItem.issuer[currentLang]}
        </p>

        <div class="pt-3 border-top border-burgundy-subtle">
          <button
            type="button"
            class="btn btn-cert-preview w-100 d-inline-flex align-items-center justify-content-center gap-2"
          >
            <i data-lucide="file-check-2" class="icon-sm"></i>
            <span>${t.cert_btn_preview}</span>
          </button>
        </div>
      </div>
    </article>
  `;
}

/**
 * 9. FUNGSI PENGALIH BAHASA DINAMIS (ID | EN)
 */
function setLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll('.lang-btn').forEach(btn => {
    const isSelected = btn.getAttribute('data-lang') === lang;
    btn.classList.toggle('active', isSelected);
  });

  const dict = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  renderSkills();
  renderPortfolio(currentFilter, false);
  renderCertificate();

  const modalEl = document.getElementById('lightboxModal');
  if (modalEl && !modalEl.classList.contains('d-none')) {
    updateLightboxContent();
  }

  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

/**
 * 10. FILTER KATEGORI GALERI
 */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    currentFilter = btn.getAttribute('data-filter');
    renderPortfolio(currentFilter, true);

    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  });
});

/**
 * 11. KONTROL FULL-SCREEN LIGHTBOX MODAL
 */
const lightboxModal = document.getElementById('lightboxModal');
const lightboxDialog = document.getElementById('lightboxDialog');
const modalImage = document.getElementById('modalImage');
const modalCategoryBadge = document.getElementById('modalCategoryBadge');
const modalCounter = document.getElementById('modalCounter');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalMeta1Label = document.getElementById('modalMeta1Label');
const modalMeta1Value = document.getElementById('modalMeta1Value');
const modalMeta2Label = document.getElementById('modalMeta2Label');
const modalMeta2Value = document.getElementById('modalMeta2Value');
const modalActionWrapper = document.getElementById('modalActionWrapper');
const modalActionLink = document.getElementById('modalActionLink');
const modalActionText = document.getElementById('modalActionText');
const prevModalBtn = document.getElementById('prevModalBtn');
const nextModalBtn = document.getElementById('nextModalBtn');

function openLightbox(type, itemId) {
  if (type === 'portfolio') {
    activeModalList = currentFilter === 'all'
      ? portfolioItems
      : portfolioItems.filter(item => item.category === currentFilter);
  } else {
    activeModalList = [certificateItem];
  }

  const idx = activeModalList.findIndex(item => item.id === itemId);
  currentModalIndex = idx >= 0 ? idx : 0;

  updateLightboxContent();
  lightboxModal.classList.remove('d-none');
  lightboxModal.classList.add('d-flex');
  document.body.style.overflow = 'hidden';

  if (typeof gsap !== 'undefined' && lightboxDialog) {
    gsap.fromTo(
      lightboxDialog,
      { opacity: 0, scale: 0.94, y: 18 },
      { opacity: 1, scale: 1, y: 0, duration: 0.35, ease: 'power3.out' }
    );
  }
}

function updateLightboxContent() {
  const item = activeModalList[currentModalIndex];
  if (!item) return;

  modalImage.src = item.image;
  modalImage.alt = item.title[currentLang];
  modalCategoryBadge.textContent = item.badge[currentLang];
  modalCounter.textContent = `${currentModalIndex + 1} / ${activeModalList.length}`;
  modalTitle.textContent = item.title[currentLang];
  modalDescription.textContent = item.fullDesc[currentLang];
  modalMeta1Label.textContent = item.meta1Label[currentLang];
  modalMeta1Value.textContent = item.meta1Value[currentLang];
  modalMeta2Label.textContent = item.meta2Label[currentLang];
  modalMeta2Value.textContent = item.meta2Value[currentLang];

  const showNav = activeModalList.length > 1;
  prevModalBtn.classList.toggle('d-none', !showNav);
  nextModalBtn.classList.toggle('d-none', !showNav);

  if (item.actionUrl && item.actionLabel) {
    modalActionWrapper.classList.remove('d-none');
    modalActionLink.href = item.actionUrl;
    modalActionText.textContent = item.actionLabel[currentLang];
  } else {
    modalActionWrapper.classList.add('d-none');
  }
}

function navigateModal(step) {
  if (activeModalList.length <= 1) return;
  currentModalIndex = (currentModalIndex + step + activeModalList.length) % activeModalList.length;
  updateLightboxContent();

  if (typeof gsap !== 'undefined' && modalImage) {
    gsap.fromTo(
      modalImage,
      { opacity: 0.35, scale: 0.97 },
      { opacity: 1, scale: 1, duration: 0.28, ease: 'power2.out' }
    );
  }
}

function closeLightbox() {
  lightboxModal.classList.add('d-none');
  lightboxModal.classList.remove('d-flex');
  document.body.style.overflow = '';
}

document.getElementById('closeModalBtn').addEventListener('click', closeLightbox);
prevModalBtn.addEventListener('click', () => navigateModal(-1));
nextModalBtn.addEventListener('click', () => navigateModal(1));

lightboxModal.addEventListener('click', (e) => {
  if (e.target === lightboxModal) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (lightboxModal.classList.contains('d-none')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') navigateModal(-1);
  if (e.key === 'ArrowRight') navigateModal(1);
});

// Gestur Swipe Sentuh pada Modal Mobile
let touchStartX = 0;
lightboxModal.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

lightboxModal.addEventListener('touchend', (e) => {
  const diff = touchStartX - e.changedTouches[0].screenX;
  if (Math.abs(diff) > 50) {
    navigateModal(diff > 0 ? 1 : -1);
  }
}, { passive: true });

/**
 * 12. TUTUP MENU NAVBAR MOBILE OTOMATIS SAAT LINK DIKLIK (BOOTSTRAP 5)
 */
document.querySelectorAll('#mainNavbarCollapse .nav-link').forEach(link => {
  link.addEventListener('click', () => {
    const navbarCollapse = document.getElementById('mainNavbarCollapse');
    if (navbarCollapse && navbarCollapse.classList.contains('show') && typeof bootstrap !== 'undefined') {
      const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse) || new bootstrap.Collapse(navbarCollapse, { toggle: false });
      bsCollapse.hide();
    }
  });
});

/**
 * 13. SALIN TEKS KE CLIPBOARD & NOTIFIKASI TOAST
 */
let toastTimer;
function showToast(text) {
  const toast = document.getElementById('toastNotification');
  const toastMsg = document.getElementById('toastMessage');
  toastMsg.textContent = text;
  toast.classList.add('show');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2600);
}

function copyToClipboard(value) {
  const tempInput = document.createElement('textarea');
  tempInput.value = value;
  tempInput.style.position = 'fixed';
  tempInput.style.opacity = '0';
  document.body.appendChild(tempInput);
  tempInput.select();
  try {
    document.execCommand('copy');
    showToast(`${value} ${translations[currentLang].toast_copied}`);
  } catch (err) {
    showToast(value);
  }
  document.body.removeChild(tempInput);
}

/**
 * 14. ANIMASI GSAP & SCROLLTRIGGER
 */
function initGsapAnimations() {
  if (typeof gsap === 'undefined') return;

  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  // 1. Animasi Masuk Hero Section
  gsap.from('.hero-animate', {
    y: 28,
    opacity: 0,
    duration: 0.8,
    stagger: 0.12,
    ease: 'power3.out'
  });

  gsap.from('.hero-photo-animate', {
    scale: 0.92,
    opacity: 0,
    duration: 0.9,
    delay: 0.2,
    ease: 'power3.out'
  });

  // 2. Animasi Melayang Halus pada Floating Badges
  gsap.to('.float-badge-1', {
    y: -8,
    duration: 2.3,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });

  gsap.to('.float-badge-2', {
    y: 8,
    duration: 2.7,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });

  // 3. Animasi Muncul Bertahap saat Scroll (ScrollTrigger)
  if (typeof ScrollTrigger !== 'undefined') {
    gsap.utils.toArray('.gsap-reveal').forEach((elem) => {
      gsap.from(elem, {
        scrollTrigger: {
          trigger: elem,
          start: 'top 86%',
          once: true
        },
        y: 30,
        opacity: 0,
        duration: 0.75,
        ease: 'power2.out'
      });
    });
  }
}

/**
 * 15. INISIALISASI HALAMAN
 */
window.addEventListener('DOMContentLoaded', () => {
  setLanguage('id');
  initGsapAnimations();
});