// Data buku. Tiap buku adalah satu objek di array dataBuku.
// publisher/year/pages boleh dikosongkan (""). Rating & jumlah ulasan cuma data contoh.
const dataBuku = [
    {
        title: "Laut Bercerita",
        author: "Leila S. Chudori",
        genre: "Drama",
        image: "images/laut-bercerita.jpg",
        publisher: "Kepustakaan Populer Gramedia",
        year: "2017",
        pages: "379 halaman",
        rating: 4.9,
        reviewCount: 42,
        synopsis: "Novel ini mengikuti perjalanan Biru Laut, seorang mahasiswa yang terlibat dalam gerakan aktivisme pada masa Orde Baru. Bersama rekan-rekannya, ia memperjuangkan kebebasan dan keadilan di tengah situasi politik yang penuh tekanan. Cerita juga menggambarkan perjuangan keluarga yang terus mencari anggota keluarganya yang hilang."
    },
    {
        title: "Bumi",
        author: "Tere Liye",
        genre: "Fantasi",
        image: "images/bumi.jpg",
        publisher: "Gramedia Pustaka Utama",
        year: "2014",
        pages: "",
        rating: 4.8,
        reviewCount: 56,
        synopsis: "Raib, seorang remaja yang memiliki kemampuan menghilang, menemukan bahwa dirinya terhubung dengan dunia paralel. Bersama Seli dan Ali, ia memulai petualangan untuk mengungkap rahasia dunia yang selama ini tersembunyi."
    },
    {
        title: "Bulan",
        author: "Tere Liye",
        genre: "Fantasi",
        image: "images/bulan.jpg",
        publisher: "Gramedia Pustaka Utama",
        year: "2015",
        pages: "",
        rating: 4.7,
        reviewCount: 39,
        synopsis: "Petualangan Raib, Seli, dan Ali berlanjut ke dunia paralel yang penuh tantangan. Mereka harus menghadapi berbagai ancaman sekaligus memahami kekuatan dan tanggung jawab yang mereka miliki."
    },
    {
        title: "Hujan",
        author: "Tere Liye",
        genre: "Drama",
        image: "images/hujan.jpg",
        publisher: "Gramedia Pustaka Utama",
        year: "2016",
        pages: "",
        rating: 4.9,
        reviewCount: 64,
        synopsis: "Berlatar masa depan, novel ini menceritakan perjalanan Lail dan Esok setelah sebuah bencana besar mengubah kehidupan manusia. Kisah persahabatan, kehilangan, cinta, dan kenangan menjadi bagian penting dari perjalanan mereka."
    },
    {
        title: "Tentang Kamu",
        author: "Tere Liye",
        genre: "Drama",
        image: "images/tentang_kamu.jpg",
        publisher: "Republika Penerbit",
        year: "2016",
        pages: "",
        rating: 4.8,
        reviewCount: 47,
        synopsis: "Seorang pengacara muda bernama Zaman ditugaskan mengurus harta warisan seorang perempuan bernama Sri Ningsih. Penelusuran terhadap masa lalu Sri membawanya menemukan kisah kehidupan yang penuh perjuangan, pengorbanan, dan keteguhan hati."
    },
    {
        title: "Seporsi Mie Ayam Sebelum Mati",
        author: "Brian Khrisna",
        genre: "Drama",
        image: "images/seporsi-mie-ayam.jpg",
        publisher: "Gramedia Widiasarana Indonesia",
        year: "2025",
        pages: "",
        rating: 4.9,
        reviewCount: 31,
        synopsis: "Novel ini mengangkat kisah Ale, seorang laki-laki yang sedang menghadapi persoalan hidup dan kehilangan arah. Melalui perjalanan sederhana yang berpusat pada keinginan menikmati semangkuk mi ayam, ia mulai melihat kembali arti kehidupan."
    },
    {
        title: "Home Sweet Loan",
        author: "Almira Bastari",
        genre: "Romansa",
        image: "images/home_sweet_loan.jpg",
        publisher: "",
        year: "",
        pages: "",
        rating: 4.7,
        reviewCount: 35,
        synopsis: "Empat sahabat dengan kehidupan dan persoalan masing-masing berusaha mewujudkan impian memiliki rumah. Di tengah tekanan pekerjaan, kebutuhan hidup, dan harga properti, mereka belajar tentang prioritas serta arti tempat pulang."
    },
    {
        title: "Perahu Kertas",
        author: "Dee Lestari",
        genre: "Romansa",
        image: "images/perahu_kertas.jpg",
        publisher: "Bentang Pustaka",
        year: "2009",
        pages: "",
        rating: 4.6,
        reviewCount: 29,
        synopsis: "Kugy dan Keenan memiliki impian serta cara pandang yang berbeda tentang kehidupan. Pertemuan keduanya menghadirkan persahabatan, cinta, dan perjalanan panjang untuk menemukan jati diri serta mengejar cita-cita."
    },
    {
        title: "Dilan 1990",
        author: "Pidi Baiq",
        genre: "Romansa",
        image: "images/dilan-1990.jpg",
        publisher: "Pastel Books",
        year: "2014",
        pages: "",
        rating: 4.5,
        reviewCount: 51,
        synopsis: "Milea, seorang siswi pindahan, bertemu dengan Dilan, siswa SMA yang memiliki kepribadian unik. Hubungan mereka berkembang melalui percakapan, perhatian kecil, dan berbagai pengalaman masa remaja di Bandung tahun 1990."
    },
    {
        title: "Geez & Ann",
        author: "Rintik Sedu",
        genre: "Romansa",
        image: "images/gezz_ann.jpg",
        publisher: "",
        year: "",
        pages: "",
        rating: 4.4,
        reviewCount: 22,
        synopsis: "Ann bertemu dengan Geez, seorang laki-laki yang memiliki kepribadian menarik dan misterius. Hubungan mereka berkembang menjadi kisah cinta yang diwarnai jarak, perbedaan, harapan, dan proses pendewasaan."
    },
    {
        title: "Laskar Pelangi",
        author: "Andrea Hirata",
        genre: "Drama",
        image: "images/laskar-pelangi.jpg",
        publisher: "Bentang Pustaka",
        year: "2005",
        pages: "",
        rating: 4.9,
        reviewCount: 73,
        synopsis: "Bercerita tentang sepuluh anak dari keluarga sederhana di Belitung yang berjuang mendapatkan pendidikan. Bersama guru-guru mereka, anak-anak tersebut menghadapi keterbatasan dengan semangat, persahabatan, dan mimpi besar."
    },
    {
        title: "Sang Pemimpi",
        author: "Andrea Hirata",
        genre: "Drama",
        image: "images/sang_pemimpi.jpg",
        publisher: "Bentang Pustaka",
        year: "2006",
        pages: "",
        rating: 4.8,
        reviewCount: 41,
        synopsis: "Ikal, Arai, dan Jimbron tumbuh di Belitung dengan kondisi kehidupan yang sederhana. Mereka memiliki impian besar untuk melanjutkan pendidikan hingga ke luar negeri dan berusaha mewujudkannya melalui perjuangan."
    },
    {
        title: "Bumi Manusia",
        author: "Pramoedya Ananta Toer",
        genre: "Sastra",
        image: "images/bumi-manusia.jpg",
        publisher: "Hasta Mitra",
        year: "1980",
        pages: "",
        rating: 5.0,
        reviewCount: 68,
        synopsis: "Minke, seorang pemuda pribumi terpelajar pada masa kolonial, menghadapi ketidakadilan sosial dan diskriminasi. Melalui hubungannya dengan Annelies dan keluarga Mellema, novel ini menggambarkan pergulatan identitas, pendidikan, dan kebebasan."
    },
    {
        title: "Cantik Itu Luka",
        author: "Eka Kurniawan",
        genre: "Sastra",
        image: "images/cantik_itu_luka.jpg",
        publisher: "Gramedia Pustaka Utama",
        year: "2015",
        pages: "",
        rating: 4.8,
        reviewCount: 44,
        synopsis: "Kisah Dewi Ayu dan keturunannya berlangsung di tengah sejarah Indonesia yang penuh kekerasan dan perubahan. Novel ini memadukan realisme, sejarah, humor gelap, dan unsur magis untuk menggambarkan kehidupan keluarga lintas generasi."
    },
    {
        title: "Aroma Karsa",
        author: "Dee Lestari",
        genre: "Misteri",
        image: "images/aroma_krasa.jpg",
        publisher: "Bentang Pustaka",
        year: "2018",
        pages: "",
        rating: 4.8,
        reviewCount: 37,
        synopsis: "Jati Wesi memiliki kemampuan penciuman yang luar biasa. Kemampuannya membawanya terlibat dalam pencarian Puspa Karsa, bunga misterius yang dipercaya memiliki kekuatan istimewa."
    },
    {
        title: "Negeri 5 Menara",
        author: "Ahmad Fuadi",
        genre: "Drama",
        image: "images/negri-5-menara.jpg",
        publisher: "Gramedia Pustaka Utama",
        year: "2009",
        pages: "",
        rating: 4.7,
        reviewCount: 49,
        synopsis: "Alif menempuh pendidikan di sebuah pesantren di Jawa Timur. Bersama lima sahabatnya, ia belajar tentang persahabatan, kedisiplinan, dan pentingnya menjaga impian melalui keyakinan bahwa usaha sungguh-sungguh dapat membuka jalan menuju cita-cita."
    },
    {
        title: "Ronggeng Dukuh Paruk",
        author: "Ahmad Tohari",
        genre: "Sastra",
        image: "images/ronggeng_dukuh_paruk.jpg",
        publisher: "Gramedia Pustaka Utama",
        year: "2003",
        pages: "",
        rating: 4.8,
        reviewCount: 33,
        synopsis: "Berlatar sebuah desa kecil bernama Dukuh Paruk, novel ini mengikuti kehidupan Srintil yang terpilih menjadi ronggeng. Kisahnya menggambarkan tradisi, cinta, kemiskinan, dan perubahan sosial yang memengaruhi masyarakat desa."
    },
    {
        title: "Ayat-Ayat Cinta",
        author: "Habiburrahman El Shirazy",
        genre: "Romansa",
        image: "images/ayat_ayat_cinta.jpg",
        publisher: "Republika Penerbit",
        year: "2004",
        pages: "",
        rating: 4.6,
        reviewCount: 45,
        synopsis: "Fahri, seorang mahasiswa Indonesia yang belajar di Mesir, menjalani kehidupan yang dipenuhi persoalan cinta, persahabatan, dan keyakinan. Ia harus mengambil keputusan sulit ketika berbagai peristiwa menguji prinsip hidupnya."
    },
    {
        title: "5 cm",
        author: "Donny Dhirgantoro",
        genre: "Petualangan",
        image: "images/5cm.jpg",
        publisher: "Grasindo",
        year: "2005",
        pages: "",
        rating: 4.7,
        reviewCount: 52,
        synopsis: "Lima sahabat yang telah lama bersama memutuskan mengambil jarak untuk menemukan diri masing-masing. Mereka kemudian melakukan perjalanan mendaki Gunung Semeru yang menguji persahabatan, keberanian, dan impian."
    },
    {
        title: "Matahari",
        author: "Tere Liye",
        genre: "Fantasi",
        image: "images/matahari.jpg",
        publisher: "Gramedia Pustaka Utama",
        year: "2016",
        pages: "",
        rating: 4.7,
        reviewCount: 34,
        synopsis: "Petualangan Raib, Seli, dan Ali berlanjut dengan penjelajahan dunia paralel. Mereka menghadapi misteri baru dan ancaman yang membuat persahabatan serta keberanian mereka semakin diuji."
    },
    {
        title: "Bintang",
        author: "Tere Liye",
        genre: "Fantasi",
        image: "images/bintang.jpg",
        publisher: "Gramedia Pustaka Utama",
        year: "2017",
        pages: "",
        rating: 4.7,
        reviewCount: 30,
        synopsis: "Raib, Seli, dan Ali terlibat dalam petualangan yang membawa mereka menghadapi persoalan besar di dunia paralel. Mereka berusaha mengungkap rahasia sekaligus melindungi keseimbangan antardunia."
    },
    {
        title: "Komet",
        author: "Tere Liye",
        genre: "Fantasi",
        image: "images/komet.jpg",
        publisher: "Gramedia Pustaka Utama",
        year: "2018",
        pages: "",
        rating: 4.6,
        reviewCount: 27,
        synopsis: "Petualangan tiga sahabat berlanjut menuju dunia Klan Komet. Mereka menghadapi berbagai rintangan dan bertemu dengan tokoh-tokoh baru dalam usaha melanjutkan misi mereka."
    },
    {
        title: "Komet Minor",
        author: "Tere Liye",
        genre: "Fantasi",
        image: "images/komet-minor.jpg",
        publisher: "Gramedia Pustaka Utama",
        year: "2019",
        pages: "",
        rating: 4.7,
        reviewCount: 25,
        synopsis: "Raib, Seli, dan Ali melanjutkan perjalanan dalam dunia paralel untuk menghadapi ancaman yang semakin besar. Keberanian, kerja sama, dan kemampuan mereka kembali diuji."
    },
    {
        title: "Di Tanah Lada",
        author: "Ziggy Zezsyazeoviennazabrizkie",
        genre: "Drama",
        image: "images/ditanah_lada.jpg",
        publisher: "Gramedia Pustaka Utama",
        year: "2015",
        pages: "",
        rating: 4.8,
        reviewCount: 28,
        synopsis: "Melalui sudut pandang seorang anak bernama Salva, novel ini menggambarkan kehidupan keluarga yang tidak sederhana. Cerita mengajak pembaca melihat dunia orang dewasa melalui pemikiran polos seorang anak."
    },
    {
        title: "Pulang",
        author: "Tere Liye",
        genre: "Drama",
        image: "images/pulang.jpg",
        publisher: "Republika Penerbit",
        year: "2015",
        pages: "",
        rating: 4.8,
        reviewCount: 46,
        synopsis: "Bujang tumbuh dalam kehidupan yang keras dan kemudian terlibat dalam dunia organisasi rahasia yang penuh persaingan. Perjalanannya menjadi kisah tentang keluarga, kesetiaan, kekuasaan, dan pencarian jati diri."
    },
    {
        title: "Pergi",
        author: "Tere Liye",
        genre: "Petualangan",
        image: "images/pergi.jpg",
        publisher: "Republika Penerbit",
        year: "2018",
        pages: "",
        rating: 4.7,
        reviewCount: 36,
        synopsis: "Setelah berbagai peristiwa dalam hidupnya, Bujang kembali menjalani perjalanan yang penuh tantangan. Ia menghadapi persoalan masa lalu, persaingan, dan tanggung jawab yang semakin besar."
    },
    {
        title: "Rindu",
        author: "Tere Liye",
        genre: "Drama",
        image: "images/rindu.jpg",
        publisher: "Republika Penerbit",
        year: "2014",
        pages: "",
        rating: 4.8,
        reviewCount: 40,
        synopsis: "Dalam perjalanan panjang menggunakan kapal menuju Tanah Suci, sejumlah penumpang membawa kisah dan pertanyaan hidup masing-masing. Perjalanan tersebut menjadi ruang untuk memahami cinta, kehilangan, dan makna kerinduan."
    },
    {
        title: "Janji",
        author: "Tere Liye",
        genre: "Drama",
        image: "images/janji.jpg",
        publisher: "Sabak Grip Nusantara",
        year: "2021",
        pages: "",
        rating: 4.7,
        reviewCount: 29,
        synopsis: "Tiga murid diminta menelusuri keberadaan seorang guru lama yang dikenal memiliki pengaruh besar. Pencarian itu membawa mereka pada berbagai kisah tentang masa lalu, persahabatan, dan nilai kehidupan."
    },
    {
        title: "Funiculi Funicula",
        author: "Toshikazu Kawaguchi",
        genre: "Drama",
        image: "images/funicula_funicula.jpg",
        publisher: "Gramedia Pustaka Utama",
        year: "2021",
        pages: "",
        rating: 4.6,
        reviewCount: 32,
        synopsis: "Di sebuah kedai kopi di Tokyo, pengunjung memiliki kesempatan untuk kembali ke masa lalu dengan sejumlah aturan khusus. Melalui beberapa kisah pengunjung, novel ini mengeksplorasi penyesalan, hubungan manusia, dan kesempatan untuk berdamai dengan masa lalu."
    },
    {
        title: "Perpustakaan Tengah Malam",
        author: "Matt Haig",
        genre: "Fantasi",
        image: "images/perpustakaan.jpg",
        publisher: "Gramedia Pustaka Utama",
        year: "2021",
        pages: "368 halaman",
        rating: 4.7,
        reviewCount: 38,
        synopsis: "Nora Seed menemukan sebuah perpustakaan misterius di antara hidup dan kematian. Setiap buku membawanya ke kehidupan alternatif yang mungkin ia jalani jika dahulu mengambil keputusan berbeda."
    },
    {
        title: "Mariposa",
        author: "Luluk HF",
        genre: "Romansa",
        image: "images/mariposa.jpg",
        publisher: "Coconut Books",
        year: "2018",
        pages: "",
        rating: 4.4,
        reviewCount: 43,
        synopsis: "Acha adalah seorang siswi yang berusaha mendapatkan perhatian Iqbal, siswa pintar yang dikenal dingin dan sulit didekati. Kisah mereka menghadirkan romansa remaja, kegigihan, dan proses mengenal perasaan."
    },
    {
        title: "Imperfect",
        author: "Meira Anastasia",
        genre: "Drama",
        image: "images/imperfect.jpg",
        publisher: "Gramedia Pustaka Utama",
        year: "2018",
        pages: "",
        rating: 4.6,
        reviewCount: 26,
        synopsis: "Buku ini membahas pengalaman menerima diri sendiri di tengah standar kecantikan dan tekanan sosial. Melalui cerita personal dan refleksi, pembaca diajak memahami bahwa setiap orang memiliki keunikan."
    },
    {
        title: "Danur",
        author: "Risa Saraswati",
        genre: "Horor",
        image: "images/danur.jpg",
        publisher: "Bukune",
        year: "2011",
        pages: "",
        rating: 4.5,
        reviewCount: 39,
        synopsis: "Risa Saraswati menceritakan pengalaman dan kisah pertemuannya dengan sosok-sosok tak kasatmata sejak masa kecil. Novel ini menghadirkan pengalaman horor yang berkaitan dengan persahabatan dan dunia gaib."
    },
    {
        title: "KKN di Desa Penari",
        author: "SimpleMan",
        genre: "Horor",
        image: "images/kkn.jpg",
        publisher: "Bukune",
        year: "2019",
        pages: "",
        rating: 4.5,
        reviewCount: 58,
        synopsis: "Sekelompok mahasiswa menjalani kegiatan KKN di sebuah desa terpencil. Namun, sejumlah kejadian ganjil membuat mereka menyadari bahwa desa tersebut menyimpan misteri dan aturan yang tidak boleh dilanggar."
    },
    {
        title: "Pulang-Pergi",
        author: "Tere Liye",
        genre: "Petualangan",
        image: "images/pp.jpg",
        publisher: "Sabak Grip Nusantara",
        year: "2021",
        pages: "",
        rating: 4.7,
        reviewCount: 24,
        synopsis: "Bujang kembali terlibat dalam perjalanan yang penuh konflik dan intrik. Kisah ini melanjutkan petualangan dalam dunia organisasi rahasia dengan persoalan kesetiaan, persahabatan, dan kekuasaan."
    },
    {
        title: "Hati Suhita",
        author: "Khilma Anis",
        genre: "Romansa",
        image: "images/hati_suhita.jpg",
        publisher: "Telaga Aksara",
        year: "2019",
        pages: "",
        rating: 4.7,
        reviewCount: 31,
        synopsis: "Alina Suhita menjalani pernikahan yang tidak berjalan sesuai harapannya. Di tengah konflik batin dan hubungan keluarga, ia berusaha mempertahankan martabat serta menemukan jalan menuju kebahagiaan."
    },
    {
        title: "Garis Waktu",
        author: "Fiersa Besari",
        genre: "Romansa",
        image: "images/garis_waktu.jpg",
        publisher: "Media Kita",
        year: "2016",
        pages: "",
        rating: 4.6,
        reviewCount: 37,
        synopsis: "Melalui rangkaian tulisan dan refleksi, buku ini mengisahkan perjalanan perasaan seseorang dalam menghadapi cinta, perpisahan, dan proses menerima kenyataan."
    },
    {
        title: "Konspirasi Alam Semesta",
        author: "Fiersa Besari",
        genre: "Romansa",
        image: "images/konspirasi.jpg",
        publisher: "Media Kita",
        year: "2017",
        pages: "",
        rating: 4.6,
        reviewCount: 29,
        synopsis: "Kisah perjalanan cinta dan kehidupan yang mempertemukan tokoh-tokohnya dengan berbagai kejadian tidak terduga. Novel ini membahas takdir, kehilangan, dan hubungan manusia."
    },
    {
        title: "Sunset Bersama Rosie",
        author: "Tere Liye",
        genre: "Drama",
        image: "images/sunset.jpg",
        publisher: "Mahaka Publishing",
        year: "2011",
        pages: "",
        rating: 4.7,
        reviewCount: 33,
        synopsis: "Tegar menghadapi perubahan besar dalam hidup setelah sebuah peristiwa tragis menimpa keluarga sahabatnya, Rosie. Kisah ini berbicara tentang cinta, kehilangan, kesetiaan, dan proses melanjutkan hidup."
    },
    {
        title: "Negeri Para Bedebah",
        author: "Tere Liye",
        genre: "Misteri",
        image: "images/negeri_para_bedebah.jpg",
        publisher: "Gramedia Pustaka Utama",
        year: "2012",
        pages: "",
        rating: 4.8,
        reviewCount: 44,
        synopsis: "Thomas, seorang konsultan keuangan, terlibat dalam persoalan besar ketika sebuah bank menghadapi krisis. Ia harus menghadapi permainan kekuasaan, kepentingan ekonomi, dan berbagai konspirasi."
    },
    {
        title: "Selamat Tinggal",
        author: "Tere Liye",
        genre: "Drama",
        image: "images/st.jpg",
        publisher: "Gramedia Pustaka Utama",
        year: "2020",
        pages: "",
        rating: 4.7,
        reviewCount: 27,
        synopsis: "Novel ini mengikuti perjalanan Sintong, seorang mahasiswa yang bekerja di toko buku bajakan. Ia mulai mempertanyakan pilihan hidup, idealisme, dan hubungannya dengan dunia literasi."
    },
    {
        title: "Pulang",
        author: "Leila S. Chudori",
        genre: "Drama",
        image: "images/pulangls.jpg",
        publisher: "Kepustakaan Populer Gramedia",
        year: "2012",
        pages: "",
        rating: 4.9,
        reviewCount: 48,
        synopsis: "Novel ini mengikuti Dimas Suryo dan beberapa rekannya yang hidup di luar negeri setelah peristiwa politik Indonesia pada 1965. Kisahnya membahas identitas, keluarga, sejarah, dan kerinduan terhadap tanah air."
    },
    {
        title: "Amba",
        author: "Laksmi Pamuntjak",
        genre: "Sastra",
        image: "images/amba.jpg",
        publisher: "Gramedia Pustaka Utama",
        year: "2012",
        pages: "",
        rating: 4.8,
        reviewCount: 23,
        synopsis: "Amba menjalani kisah cinta dengan Bhisma di tengah gejolak politik Indonesia pada masa 1960-an. Novel ini menghubungkan kisah personal dengan sejarah, ingatan, dan dampak peristiwa politik terhadap kehidupan manusia."
    },
    {
        title: "Lelaki Harimau",
        author: "Eka Kurniawan",
        genre: "Sastra",
        image: "images/lh.jpg",
        publisher: "Gramedia Pustaka Utama",
        year: "2004",
        pages: "",
        rating: 4.7,
        reviewCount: 21,
        synopsis: "Novel ini dibuka dengan sebuah peristiwa pembunuhan di sebuah desa. Melalui kisah keluarga dan masa lalu para tokohnya, pembaca diajak memahami rangkaian peristiwa yang membentuk tragedi tersebut."
    },
    {
        title: "Rara Mendut",
        author: "Y.B. Mangunwijaya",
        genre: "Sastra",
        image: "images/rara_mendut.jpg",
        publisher: "Gramedia Pustaka Utama",
        year: "1983",
        pages: "",
        rating: 4.8,
        reviewCount: 19,
        synopsis: "Mengangkat kisah Rara Mendut pada masa kerajaan Mataram, novel ini menggambarkan perjuangan seorang perempuan mempertahankan kebebasan dan pilihannya di tengah kekuasaan."
    },
    {
        title: "Sabtu Bersama Bapak",
        author: "Adhitya Mulya",
        genre: "Drama",
        image: "images/sabtu.jpg",
        publisher: "GagasMedia",
        year: "2014",
        pages: "",
        rating: 4.8,
        reviewCount: 45,
        synopsis: "Gunawan meninggalkan pesan-pesan kehidupan untuk kedua anaknya sebelum meninggal. Melalui rekaman yang dipersiapkan, ia tetap hadir dalam proses tumbuh kembang anak-anaknya."
    },
    {
        title: "Nanti Kita Cerita Tentang Hari Ini",
        author: "Marchella FP",
        genre: "Drama",
        image: "images/nanti_kita_cerita.jpg",
        publisher: "Kepustakaan Populer Gramedia",
        year: "2018",
        pages: "",
        rating: 4.6,
        reviewCount: 41,
        synopsis: "Buku ini menyajikan kumpulan refleksi singkat tentang keluarga, perasaan, hubungan, dan kehidupan sehari-hari. Setiap bagian mengajak pembaca memahami bahwa tidak semua hal harus diselesaikan sekaligus."
    },
    {
        title: "Kata",
        author: "Rintik Sedu",
        genre: "Romansa",
        image: "images/kata.jpg",
        publisher: "GagasMedia",
        year: "2018",
        pages: "",
        rating: 4.5,
        reviewCount: 34,
        synopsis: "Binta menjalani kehidupan dengan berbagai persoalan keluarga dan perasaan. Pertemuannya dengan Nugraha dan tokoh lain menghadirkan perjalanan tentang cinta, kehilangan, serta keberanian untuk membuka hati."
    },
    {
        title: "Kisah Tanah Jawa",
        author: "Tim Kisah Tanah Jawa",
        genre: "Horor",
        image: "images/kisah_tanah_jawa.jpg",
        publisher: "GagasMedia",
        year: "2018",
        pages: "",
        rating: 4.6,
        reviewCount: 36,
        synopsis: "Buku ini mengangkat berbagai cerita misteri, mitos, dan kisah urban legend yang berkembang di berbagai wilayah Jawa. Pembahasannya menggabungkan penelusuran tempat dan cerita masyarakat."
    },
    {
        title: "Sewu Dino",
        author: "SimpleMan",
        genre: "Horor",
        image: "images/sewu_dino.jpg",
        publisher: "Bukune",
        year: "2022",
        pages: "",
        rating: 4.6,
        reviewCount: 47,
        synopsis: "Sri menerima pekerjaan yang membawanya ke sebuah rumah terpencil untuk menjalankan tugas merawat seseorang. Seiring waktu, ia menemukan bahwa pekerjaan tersebut berkaitan dengan ritual dan rahasia mengerikan."
    }
];

// penanda yang muncul di sampul. kuncinya "Judul::Penulis"
const PENANDA_BUKU = {
    "Laut Bercerita::Leila S. Chudori": "Pilihan Editor",
    "Bumi Manusia::Pramoedya Ananta Toer": "Pilihan Editor",
    "Cantik Itu Luka::Eka Kurniawan": "Pilihan Editor",
    "Pulang::Leila S. Chudori": "Pilihan Editor",
    "Seporsi Mie Ayam Sebelum Mati::Brian Khrisna": "Pilihan Editor",
    "Laskar Pelangi::Andrea Hirata": "Terlaris",
    "Hujan::Tere Liye": "Terlaris",
    "KKN di Desa Penari::SimpleMan": "Terlaris",
    "Sewu Dino::SimpleMan": "Terlaris"
};

// ulasan contoh per genre (bukan ulasan asli)
const ULASAN_CONTOH = {
    Drama: [
        { name: "Nadia Putri", rating: 5, comment: "Ceritanya dekat banget sama kehidupan sehari-hari, aku sampai ikut kebawa perasaan." },
        { name: "Raka Pratama", rating: 4, comment: "Karakternya hidup dan konfliknya rapi, jadi betah baca sampai habis." }
    ],
    Romansa: [
        { name: "Salsa Maharani", rating: 5, comment: "Interaksi antartokohnya hangat dan nggak lebay." },
        { name: "Dimas Saputra", rating: 4, comment: "Ringan buat dibaca pas santai, tapi tetap ngena." }
    ],
    Fantasi: [
        { name: "Fajar Nugroho", rating: 5, comment: "Dunianya luas banget dan petualangannya bikin penasaran terus." },
        { name: "Alya Rahma", rating: 4, comment: "Alurnya cepat, tiap bab ada aja kejutannya." }
    ],
    Sastra: [
        { name: "Bima Kusuma", rating: 5, comment: "Pilihan katanya kuat dan latar sejarahnya terasa hidup." },
        { name: "Tari Wijaya", rating: 5, comment: "Dibaca berulang kali pun isu sosialnya masih relevan." }
    ],
    Misteri: [
        { name: "Reza Mahendra", rating: 5, comment: "Petunjuknya disebar dari awal, jadi seru nebak-nebak pelakunya." },
        { name: "Intan Permata", rating: 4, comment: "Tegangnya terjaga sampai akhir cerita." }
    ],
    Horor: [
        { name: "Galih Pratama", rating: 5, comment: "Seramnya pelan-pelan dan nggak mengandalkan jumpscare murahan." },
        { name: "Dina Lestari", rating: 4, comment: "Cerita lokalnya terasa asli dan masih kepikiran setelah selesai baca." }
    ],
    Petualangan: [
        { name: "Bagas Setiawan", rating: 5, comment: "Persahabatan dan rintangan perjalanannya seru diikuti." },
        { name: "Nisa Amalia", rating: 4, comment: "Tempat-tempatnya digambarkan jelas, gampang dibayangkan." }
    ]
};

const KARAKTER_HTML = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

// fungsi bantu yang dipakai di semua halaman
const DataBuku = {
    // kunci unik buku: "Judul::Penulis"
    kunci(buku) {
        return buku.title + "::" + buku.author;
    },

    // huruf besar/kecil diabaikan supaya wishlist lama tetap cocok
    cariDariKunci(kunci) {
        const kunciKecil = String(kunci).trim().toLowerCase();
        return dataBuku.find((b) => DataBuku.kunci(b).toLowerCase() === kunciKecil) || null;
    },

    urlDetail(buku) {
        return "detail.html?title=" + encodeURIComponent(buku.title) +
            "&author=" + encodeURIComponent(buku.author);
    },

    // "Pilihan Editor" / "Terlaris", atau "" kalau tidak ada
    penanda(buku) {
        return PENANDA_BUKU[DataBuku.kunci(buku)] || "";
    },

    // daftar genre + jumlah bukunya, yang terbanyak di atas
    daftarGenre() {
        const jumlahPerGenre = {};
        dataBuku.forEach((buku) => {
            jumlahPerGenre[buku.genre] = (jumlahPerGenre[buku.genre] || 0) + 1;
        });

        const hasil = Object.keys(jumlahPerGenre).map((nama) => {
            return { nama: nama, jumlah: jumlahPerGenre[nama] };
        });
        hasil.sort((a, b) => b.jumlah - a.jumlah || a.nama.localeCompare(b.nama, "id"));
        return hasil;
    },

    // supaya teks dari input tidak dibaca sebagai HTML
    amankanTeks(teks) {
        return String(teks).replace(/[&<>"']/g, (karakter) => KARAKTER_HTML[karakter]);
    }
};

// kalau gambar sampul gagal dimuat, pakai gambar default
document.addEventListener("error", (event) => {
    const gambar = event.target;
    const gambarSampul = gambar && gambar.tagName === "IMG" && gambar.classList.contains("js-cover");
    if (gambarSampul && !gambar.dataset.fallback) {
        gambar.dataset.fallback = "1";
        gambar.src = "images/default-cover.svg";
    }
}, true);
