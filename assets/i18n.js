/* ==========================================================================
   KAFA AL GANIYU — BILINGUAL TRANSLATION ENGINE (EN <-> ID)
   Covers index.html, experience.html, organization.html, project-1..4.html
   ========================================================================== */

(() => {
  const norm = (s) => String(s || '').replace(/\s+/g, ' ').trim();

  // Exact plain-text dictionary (EN -> ID)
  const TEXT_MAP = new Map([
    // Document Titles
    ['Kafa Al Ganiyu | Data Analyst & Statistics Specialist', 'Kafa Al Ganiyu | Data Analyst & Tenaga Ahli Statistika'],
    ['Kafa Al Ganiyu : Data Analyst Portfolio', 'Kafa Al Ganiyu : Portofolio Data Analyst'],
    ['Work Experience Details : Kafa Al Ganiyu', 'Detail Pengalaman Kerja : Kafa Al Ganiyu'],
    ['Organization Experience Details : Kafa Al Ganiyu', 'Detail Pengalaman Organisasi : Kafa Al Ganiyu'],
    ['Superstore Sales & Profit Performance Dashboard : Power BI : Kafa Al Ganiyu', 'Dashboard Penjualan & Profit Superstore : Power BI : Kafa Al Ganiyu'],
    ['Spotify Artist Streaming Analytics & BI Dashboard : PostgreSQL & Power BI : Kafa Al Ganiyu', 'Analitik Streaming Artis Spotify & Dashboard BI : PostgreSQL & Power BI : Kafa Al Ganiyu'],
    ['UIN Jakarta University Tracer Study Analytics & Executive Report : Pusat Karier : Kafa Al Ganiyu', 'Analitik Tracer Study UIN Jakarta & Laporan Eksekutif : Pusat Karier : Kafa Al Ganiyu'],
    ['Every Child Deserves to Be Free from Bullying : Asesmen Nasional 2022 : Kafa Al Ganiyu', 'Setiap Anak Berhak Terbebas dari Bullying : Asesmen Nasional 2022 : Kafa Al Ganiyu'],

    // Timeline-01 Experience Entries (EN <-> ID)
    ['View job details →', 'Lihat detail pekerjaan →'],
    ['Risk Mapping', 'Pemetaan Risiko'],
    ['SD/SMP Survey', 'Survei SD/SMP'],
    ['Policy Report', 'Laporan Kebijakan'],
    ['Centralized Database', 'Database Terpusat'],
    ['Data Entry', 'Entri Data'],
    ['Quality Validation', 'Validasi Kualitas'],
    ['Remote Operations', 'Operasional Jarak Jauh'],
    ['Career Center (Pusat Karier), UIN Jakarta', 'Pusat Karier, UIN Jakarta'],
    ['10 Staff Led', '10 Staf Dipimpin'],
    ['13 Faculties', '13 Fakultas'],
    ['15+ Workflows', '15+ Alur Kerja'],
    ['Automation', 'Otomatisasi'],
    ['Statistical and policy-support study on school dropout risk mapping and prevention—identifying vulnerable sub-districts (kecamatan) and urban villages (kelurahan), uncovering root drivers, and prioritizing municipal education interventions.', 'Kajian statistika dan dukungan kebijakan pemetaan serta pengurangan risiko putus sekolah—mengidentifikasi kecamatan dan kelurahan rawan, mengungkap faktor penyebab, dan menentukan prioritas penanganan pendidikan daerah.'],
    ['Led a 10-person data specialist team governing institutional alumni dataset pipelines across 13 faculties (7,530+ graduates, 3,862 verified responses) and delivering executive Tracer Study briefings to university leadership.', 'Memimpin tim berisi 10 spesialis data yang mengelola pipeline data alumni lintas 13 fakultas (7.530+ lulusan, 3.862 responden terverifikasi) serta menyampaikan paparan eksekutif Tracer Study ke pimpinan universitas.'],

    // Section Headings (Sentence-Style EN <-> ID) & Closing Quote
    ['About', 'Tentang'],
    ['Leadership', 'Kepemimpinan'],
    ['The person behind the data.', 'Orang di balik datanya.'],
    ['Where I’ve been tested.', 'Tempat saya ditempa.'],
    ['Hands-on engagements across policy analytics, remote data operations, and team leadership.', 'Pengalaman langsung di analitik kebijakan, operasional data jarak jauh, dan kepemimpinan tim.'],
    ['Data that speaks for itself.', 'Data yang sudah bicara.'],
    ['How I take problems apart.', 'Cara saya membongkar masalah.'],
    ['The analytics stack, query engines, and statistical methods behind every project.', 'Perangkat analitik, mesin query, dan metode statistika di balik setiap proyek.'],
    ['Growing by helping others grow.', 'Tumbuh dengan menumbuhkan orang lain.'],
    ['Student leadership, human resource development, and collaborative execution.', 'Kepemimpinan mahasiswa, pengembangan SDM, dan eksekusi kolaboratif.'],
    ['Got data? Let’s dig in.', 'Punya data? Mari kita bedah.'],
    ['“Where others see complexity, I seek clarity.”', '“Di mana orang lain melihat kerumitan, saya mencari kejelasan.”'],

    // Obsidian Theme Navigation & Hero
    ['Data is not just what I work with. It’s what keeps me curious.', 'Data bukan sekadar apa yang saya kerjakan. Data adalah hal yang terus membuat saya penasaran.'],
    ['Kafa Al Ganiyu turns raw datasets into statistical insights, clean SQL pipelines, and executive-ready dashboards.', 'Kafa Al Ganiyu mengolah data mentah menjadi temuan statistika, pipeline SQL yang rapi, dan dashboard eksekutif.'],
    ['Explore my work', 'Lihat karya saya'],
    ['View work experience →', 'Lihat pengalaman kerja →'],
    ['Show back', 'Lihat belakang'],
    ['Show front', 'Lihat depan'],
    ['Drag to swing · Click to flip', 'Seret untuk mengayun · Klik untuk membalik'],
    ['Available now', 'Tersedia'],
    ['Statistics & BI Engineering', 'Statistika & Rekayasa BI'],
    ['Analytics & Policy', 'Analitik & Kebijakan'],
    ['Turning school, alumni, and business datasets into clean SQL pipelines and decision-ready visuals.', 'Mengubah dataset sekolah, alumni, dan bisnis menjadi pipeline SQL rapi dan visual siap keputusan.'],
    ['Data Specialists Led', 'Spesialis Data Dipimpin'],
    ['Active Engagements', 'Pengalaman Aktif'],
    ['Case Studies', 'Studi Kasus'],
    ['Analytics & Policy Workspace', 'Ruang Kerja Analitik & Kebijakan'],
    ['Data Analyst & Statistics Specialist based in Jakarta, Indonesia.', 'Data Analyst & Tenaga Ahli Statistika berbasis di Jakarta, Indonesia.'],
    ['End-to-End Case Studies', 'Studi Kasus End-to-End'],
    ['Power BI, PostgreSQL, SQL ETL, KNIME, and statistical policy research.', 'Power BI, PostgreSQL, SQL ETL, KNIME, dan riset statistika kebijakan.'],
    ['About & Experience', 'Tentang & Pengalaman'],
    ['Transforming fragmented datasets into structured databases, statistical findings, and clear decisions.', 'Mengubah dataset terpecah menjadi basis data terstruktur, temuan statistika, dan keputusan yang jelas.'],
    ['Profile & Background', 'Profil & Latar Belakang'],
    ['B.Sc. Information Systems · 2024 – Present · GPA 3.47 / 4.00', 'S1 Sistem Informasi · 2024 – Sekarang · IPK 3,47 / 4,00'],
    ['Collected & analyzed school, socioeconomic, and kecamatan/kelurahan data; designed SD/SMP questionnaires; and produced risk maps, databases, and policy recommendations.', 'Mengumpulkan & menganalisis data sekolah, sosial ekonomi, serta kecamatan/kelurahan; menyusun kuesioner SD/SMP; dan menghasilkan peta risiko, database, serta rekomendasi kebijakan.'],
    ['Managing structured data entry pipelines, database organization, quality validation, and remote operational data administration.', 'Mengelola alur entri data terstruktur, pengorganisasian basis data, validasi kualitas, dan administrasi data operasional jarak jauh.'],
    ['Led 10 staff managing institutional alumni dataset pipelines across 13 faculties with automated spreadsheet validation and executive Tracer Study reporting.', 'Memimpin 10 staf mengelola alur data alumni lintas 13 fakultas dengan validasi spreadsheet otomatis dan pelaporan eksekutif Tracer Study.'],
    ['View detailed breakdown per role →', 'Lihat rincian lengkap per peran →'],
    ['Selected Case Studies', 'Studi Kasus Pilihan'],
    ['From relational PostgreSQL pipelines to Power BI dashboards and policy storytelling.', 'Dari pipeline PostgreSQL relasional hingga dashboard Power BI dan storytelling kebijakan.'],
    ['Toolkit, Credentials & Community', 'Keahlian, Sertifikat & Komunitas'],
    ['The analytics stack, verified certifications, and student leadership behind the work.', 'Perangkat analitik, sertifikasi terverifikasi, dan kepemimpinan organisasi mahasiswa.'],
    ['Student leadership, human resource development, and verified analytics credentials.', 'Kepemimpinan mahasiswa, pengembangan sumber daya manusia, dan kredensial analitik terverifikasi.'],
    ['Analytical Toolkit', 'Perangkat Analitik'],
    ['Community & Leadership', 'Komunitas & Kepemimpinan'],
    ['Verified Credentials', 'Sertifikat Terverifikasi'],
    ['Click any certificate to zoom', 'Klik sertifikat untuk memperbesar'],
    ['Open to data analytics collaborations, research studies, and BI engineering roles.', 'Terbuka untuk kolaborasi analitik data, kajian riset, dan peran rekayasa BI.'],
    ['Direct Channels', 'Kanal Langsung'],
    ['Based in Jakarta, Indonesia. Reach out directly via email or social profiles.', 'Berbasis di Jakarta, Indonesia. Hubungi langsung melalui email atau media sosial.'],
    ['Send a message', 'Kirim pesan'],
    ['Topic', 'Topik'],
    ['Preferred call day (optional)', 'Pilih hari diskusi (opsional)'],
    ['Name (optional)', 'Nama (opsional)'],
    ['Message *', 'Pesan *'],
    ['Clean Theme Navigation & Hero', 'Navigasi & Hero'],
    ['About me', 'Tentang saya'],
    ['Work', 'Karya'],
    ['Beyond', 'Lainnya'],
    ['Get in touch', 'Hubungi saya'],
    ['← Back to About', '← Kembali ke Profil'],
    ['← Back to Beyond', '← Kembali ke Lainnya'],
    ['← Back to Work', '← Kembali ke Karya'],
    ['← All Work', '← Semua Karya'],
    ['All Work', 'Semua Karya'],
    ['Case Study 01', 'Studi Kasus 01'],
    ['Case Study 02', 'Studi Kasus 02'],
    ['Case Study 03', 'Studi Kasus 03'],
    ['Case Study 04', 'Studi Kasus 04'],
    ['← Prev: Case Study 01', '← Sebelumnya: Studi Kasus 01'],
    ['← Prev: Case Study 02', '← Sebelumnya: Studi Kasus 02'],
    ['← Prev: Case Study 03', '← Sebelumnya: Studi Kasus 03'],
    ['Next: Case Study 02 (Spotify BI) →', 'Berikutnya: Studi Kasus 02 (Spotify BI) →'],
    ['Next: Case Study 03 (Tracer Study) →', 'Berikutnya: Studi Kasus 03 (Tracer Study) →'],
    ['Next: Case Study 04 (Policy Data) →', 'Berikutnya: Studi Kasus 04 (Data Kebijakan) →'],
    ['Explore More Analytics Case Studies', 'Jelajahi Studi Kasus Analitik Lainnya'],
    ['I’ll make sure my analysis brings a clear and measurable impact to every decision.', 'Saya memastikan setiap analisis data memberikan dampak yang terukur bagi setiap keputusan.'],
    ['Available now', 'Siap berkolaborasi'],
    ['It’s Kafa Al Ganiyu', 'Saya Kafa Al Ganiyu'],
    ["Hello, I'm Kafa, a Data Analyst & Statistics Specialist based in Indonesia.", 'Halo, saya Kafa, Data Analyst & Tenaga Ahli Statistika di Indonesia.'],
    ['Living data & analytics', 'Analitik data & BI'],
    ['Get to know about me', 'Kenali profil saya'],

    // Clean Section 1: #about
    ['Simply a data analyst who loves turning complexity into clarity.', 'Seorang analis data yang mengubah kompleksitas angka menjadi kejelasan keputusan.'],
    ['Data Analyst based in Indonesia.', 'Data Analyst berbasis di Indonesia.'],
    ['Data Analyst & Statistics Specialist based in Indonesia.', 'Data Analyst & Tenaga Ahli Statistika berbasis di Indonesia.'],
    ['Working Experience', 'Pengalaman Kerja'],
    ['View details per role →', 'Lihat detail per peran →'],
    ['Roote Trails · Remote', 'Roote Trails · Jarak Jauh'],
    ['Career Center UIN Syarif Hidayatullah Jakarta', 'Pusat Karier UIN Syarif Hidayatullah Jakarta'],
    ['Dec 2026', 'Des 2026'],
    ['Nov 2026 - Present', 'Nov 2026 - Sekarang'],
    ['Nov 2025 - Jul 2026', 'Nov 2025 - Jul 2026'],
    ["Because for me, working with data isn't just about charts. It's a craft.", 'Karena bagi saya, mengolah data bukan sekadar membuat grafik. Ini adalah sebuah keahlian.'],

    // Clean Section 2: #work
    ['From relational PostgreSQL pipelines to Power BI dashboards, I’ve got you covered.', 'Dari pipeline PostgreSQL relasional hingga dashboard Power BI, saya siap membantu.'],
    ['All Projects (4)', 'Semua Proyek (4)'],
    ['9,994 orders · 4 yrs', '9.994 pesanan · 4 thn'],
    ['85,000+ tracks · 10B+ streams', '85.000+ lagu · 10M+ pemutaran'],
    ['3,862 alumni · 13 faculties', '3.862 alumni · 13 fakultas'],
    ['66.6 safety score · SD/MI', 'Skor aman 66,6 · SD/MI'],
    ['Superstore Sales & Profit Dashboard', 'Dashboard Penjualan & Profit Superstore'],
    ['Interactive Power BI analytics visualizing multi-year sales velocity, regional profit margin distributions, customer segments, and DAX measures via Power Query ETL.', 'Analitik Power BI interaktif yang memvisualisasikan tren penjualan multi-tahun, distribusi margin laba regional, segmen pelanggan, serta ukuran DAX melalui Power Query ETL.'],
    ['Spotify Artist Streaming Analytics', 'Analitik Streaming Artis Spotify'],
    ['End-to-end music intelligence pipeline cleaning 24+ monthly transaction tables, optimizing relational SQL in PostgreSQL 18, and visualizing global stream dynamics in Power BI.', 'Pipeline intelijen musik end-to-end yang membersihkan 24+ tabel transaksi bulanan, mengoptimalkan SQL relasional di PostgreSQL 18, dan memvisualisasikan tren global di Power BI.'],
    ['UIN Jakarta Tracer Study & Executive Report', 'Tracer Study UIN Jakarta & Laporan Eksekutif'],
    ['University-wide institutional research evaluating 3,862 graduate respondents across 13 faculties (Wisuda 135–138), automated validation pipelines, and executive policy slides.', 'Riset institusional universitas yang mengevaluasi 3.862 responden lulusan lintas 13 fakultas (Wisuda 135–138), pipeline validasi otomatis, dan presentasi eksekutif.'],
    ['Anti-Bullying Insights (Asesmen Nasional 2022)', 'Wawasan Anti-Bullying (Asesmen Nasional 2022)'],
    ['Data storytelling & key influencer analysis on Indonesia’s 2022 National Assessment (SD/MI), highlighting school vulnerability gaps and teacher guidance factors.', 'Data storytelling & analisis faktor pendorong pada Asesmen Nasional 2022 (SD/MI), menyoroti kesenjangan kerentanan sekolah dan peran bimbingan guru.'],
    ['Explore case study →', 'Pelajari studi kasus →'],

    // Clean Section 3: #beyond
    ['Education, verified certifications, and the student communities I build with.', 'Pendidikan, sertifikasi terverifikasi, dan komunitas tempat saya bertumbuh.'],
    ['Education', 'Pendidikan'],
    ['2024 – Present', '2024 – Sekarang'],
    ['Universitas Islam Negeri Syarif Hidayatullah Jakarta', 'Universitas Islam Negeri Syarif Hidayatullah Jakarta'],
    ['Bachelor of Information Systems · Current GPA: 3.47 / 4.00', 'S1 Sistem Informasi · IPK Saat Ini: 3,47 / 4,00'],
    ['Focus: Database Systems, Business Intelligence, Data Mining & Statistical Analytics', 'Fokus: Sistem Basis Data, Business Intelligence, Data Mining & Analitik Statistik'],
    ['5 certifications in BI visualization, data preparation, Excel & analytics. Click any to preview.', '5 sertifikasi dalam visualisasi BI, persiapan data, Excel & analitik. Klik untuk memperbesar.'],
    ['Tableau Mastery', 'Tableau Mastery'],
    ['Data & Preparation', 'Persiapan Data'],
    ['Excel Data Management', 'Manajemen Data Excel'],
    ['Intro to Data Analytics', 'Pengantar Analitik Data'],
    ['Community', 'Komunitas'],
    ['HIMSI UIN Jakarta · 2026 – Present', 'HIMSI UIN Jakarta · 2026 – Sekarang'],
    ['Governed human resource development, implemented Work Breakdown Structures (WBS), and evaluated department KPIs.', 'Mengelola pengembangan SDM, menerapkan Work Breakdown Structure (WBS), dan mengevaluasi KPI departemen.'],
    ['Organizing Committee Chairman · 2024', 'Ketua Pelaksana · 2024'],
    ['Led 40 committee staff across 8 operational divisions for a milestone celebration with 180+ attendees.', 'Memimpin 40 panitia di 8 divisi operasional untuk acara puncak dengan 180+ peserta.'],
    ['View organization details →', 'Lihat detail organisasi →'],

    // Clean Section 4: #contact & #message
    ['This section highlights my analytical skill set and contact information. Thank you!', 'Bagian ini merangkum keahlian analitik serta informasi kontak saya. Terima kasih!'],
    ['Core Capabilities', 'Kompetensi Utama'],
    ['Primary Stack', 'Teknologi Utama'],
    ['SQL & Databases', 'SQL & Basis Data'],
    ['Wrangling & Stats', 'Pengolahan & Statistika'],
    ['Show all tools', 'Lihat semua keahlian'],
    ['This is my analytical toolkit that I can deliver to you.', 'Berikut perangkat analitik yang siap saya terapkan untuk Anda.'],
    ['Based in', 'Domisili'],
    ['Jakarta, Indonesia', 'Jakarta, Indonesia'],
    ['or send a message below ↓', 'atau kirim pesan di bawah ↓'],
    ['Have a data project in mind, a research collaboration, or a role? Pick a topic, choose an optional day to chat, and reach out directly.', 'Punya proyek data, kolaborasi riset, atau peluang kerja? Pilih topik, pilih hari diskusi opsional, dan hubungi langsung.'],
    ['Data analytics project', 'Proyek analitik data'],
    ['Full-time / Intern role', 'Posisi penuh waktu / magang'],
    ['Research & policy study', 'Riset & kajian kebijakan'],
    ['Other', 'Lainnya'],
    ['(optional)', '(opsional)'],
    ['Send via Email', 'Kirim lewat Email'],
    ['Message on LinkedIn', 'Pesan di LinkedIn'],
    ["✓ Message prepared! Opening your mail client to kafaalganiyu.work@gmail.com...", '✓ Pesan siap dikirim! Membuka aplikasi email ke kafaalganiyu.work@gmail.com...'],
    ['Software, query engines, and analytical domains used across projects.', 'Perangkat lunak, mesin query, dan domain analitik yang digunakan di berbagai proyek.'],

    // Preloader & Navbar
    ['LOADING WORLD...', 'MEMUAT DUNIA...'],
    ['KAFA AL GANIYU // DATA ANALYST', 'KAFA AL GANIYU // DATA ANALYST'],
    ['Stats', 'Profil'],
    ['Quests', 'Pengalaman'],
    ['Skills', 'Keahlian'],
    ['Projects', 'Proyek'],
    ['Badges', 'Sertifikat'],
    ['Save Point', 'Kontak'],
    ['PRESS START', 'HUBUNGI SAYA'],
    ['SOUND', 'SUARA'],
    ['MUTED', 'BISU'],
    ['Home', 'Beranda'],
    ['Work Experience', 'Pengalaman Kerja'],
    ['Organization Experience', 'Pengalaman Organisasi'],
    ['Quest 01', 'Proyek 01'],
    ['Quest 02', 'Proyek 02'],
    ['Quest 03', 'Proyek 03'],
    ['Quest 04', 'Proyek 04'],
    ['← Back to Home', '← Kembali ke Beranda'],
    ['← Back to Projects', '← Kembali ke Proyek'],

    // Hero Menu
    ['> SELECT MENU TO CONTINUE:', '> PILIH MENU UNTUK MELANJUTKAN:'],
    ['[↑↓] MOVE · [ENTER] GO', '[↑↓] PILIH · [ENTER] BUKA'],
    ['Projects & Case Studies', 'Proyek & Studi Kasus'],
    ['Work Experience & Skills', 'Pengalaman Kerja & Keahlian'],
    ['About Me & Profile', 'Tentang Saya & Profil'],
    ['Contact & Socials', 'Kontak & Media Sosial'],
    ['PROJECTS', 'PROYEK'],
    ['EXPERIENCE', 'PENGALAMAN'],
    ['PROFILE', 'PROFIL'],
    ['CONTACT', 'KONTAK'],
    ['Explore 4 end-to-end BI, PostgreSQL, and policy analytics case studies.', 'Jelajahi 4 studi kasus BI, PostgreSQL, dan analitik kebijakan end-to-end.'],
    ['View Tangsel study, Roote Trails, Pusat Karier, and toolkit.', 'Lihat kajian Tangsel, Roote Trails, Pusat Karier, dan keahlian teknis.'],
    ["Read Kafa's biography, academic background, and career summary.", 'Baca biografi, latar belakang akademik, dan ringkasan karier Kafa.'],
    ['Get in touch via Email, LinkedIn, Instagram, or the contact form.', 'Hubungi melalui Email, LinkedIn, Instagram, atau formulir pesan.'],

    // Stage 01: Profile / About
    ['STAGE 01 : CHARACTER PROFILE', 'TAHAP 01 : PROFIL KARAKTER'],
    ["Hello, I'm Kafa!", 'Halo, Saya Kafa!'],
    ['Data Analyst, Project-Based Data Analysis & Statistics Specialist for Dinas Pendidikan Kota Tangerang Selatan, Data Entry & Management Intern at Roote Trails, and Information Systems student at UIN Syarif Hidayatullah Jakarta.', 'Data Analyst, Tenaga Ahli Data Analisis dan Statistika (Per-Project) Dinas Pendidikan Kota Tangerang Selatan, Data Entry & Management Intern di Roote Trails, dan mahasiswa Sistem Informasi di UIN Syarif Hidayatullah Jakarta.'],
    ['ACADEMIC XP (GPA)', 'IPK AKADEMIK'],
    ['Send Email', 'Kirim Email'],
    ['LinkedIn Profile', 'Profil LinkedIn'],
    ['Instagram Profile', 'Profil Instagram'],
    ['> PLAYER BIOGRAPHY', '> BIOGRAFI SINGKAT'],
    ['Analytics Case Studies', 'Studi Kasus Analitik'],
    ['Alumni Records Governed', 'Data Alumni Dikelola'],
    ['Data Staff Mentored', 'Staf Data Dibimbing'],

    // Stage 02: Experience, Education, Organization, Skills
    ['STAGE 02 : QUEST LOG & INVENTORY', 'TAHAP 02 : PENGALAMAN & KEAHLIAN'],
    ['Experience, Education & Toolkit', 'Pengalaman, Pendidikan & Keahlian'],
    ['Active internships, institutional data leadership, academic progression, and equipped analytics software.', 'Pengalaman magang aktif, kepemimpinan data institusional, riwayat pendidikan, dan perangkat analitik yang dikuasai.'],
    ['PROJECT-BASED · DEC 2026', 'PER-PROJECT · DES 2026'],
    ['Data Analysis & Statistics Specialist (Project-Based)', 'Tenaga Ahli Data Analisis dan Statistika (Per-Project)'],
    ['Dinas Pendidikan Kota Tangerang Selatan · Project-Based Study', 'Dinas Pendidikan Kota Tangerang Selatan · Kajian Per-Project'],
    ['December 2026 · Kota Tangerang Selatan, Banten · School Dropout Risk Mapping & Prevention', 'Desember 2026 · Kota Tangerang Selatan, Banten · Pemetaan & Pengurangan Risiko Putus Sekolah'],
    ['Collecting and analyzing school, socioeconomic, and regional data across sub-districts (kecamatan) and urban villages (kelurahan); designing SD/SMP school questionnaires; and producing tables, charts, vulnerability risk maps, a centralized database, and policy recommendations to prioritize dropout prevention.', 'Mengumpulkan dan menganalisis data sekolah, sosial ekonomi masyarakat, serta data wilayah per kecamatan dan kelurahan; menyusun kuesioner sekolah SD/SMP; serta menghasilkan tabel, grafik, peta wilayah rawan, database terpusat, dan laporan rekomendasi kebijakan prioritas penanganan putus sekolah.'],
    ['View Job Details →', 'Lihat Detail Pekerjaan →'],
    ['ACTIVE QUEST · NOV 2026 – PRESENT', 'MAGANG AKTIF · NOV 2026 – SEKARANG'],
    ['Data Entry & Management (Intern)', 'Data Entry & Management (Magang)'],
    ['Roote Trails · Internship (Magang)', 'Roote Trails · Magang'],
    ['Daerah Istimewa Yogyakarta, Indonesia · Remote (Jarak Jauh)', 'Daerah Istimewa Yogyakarta, Indonesia · Jarak Jauh (Remote)'],
    ['Managing structured data entry pipelines, database organization, quality validation, and operational data administration remotely for Roote Trails.', 'Mengelola alur entri data terstruktur, pengorganisasian basis data, validasi kualitas, dan administrasi data operasional secara jarak jauh untuk Roote Trails.'],
    ['Leader of Data Specialist', 'Leader of Data Specialist'],
    ['Career Center (Pusat Karier), UIN Syarif Hidayatullah Jakarta', 'Career Center (Pusat Karier), UIN Syarif Hidayatullah Jakarta'],
    ['November 2025 – July 2026 · DKI Jakarta, Indonesia · Official Internship', 'November 2025 – Juli 2026 · DKI Jakarta, Indonesia · Magang Resmi'],
    ['Led 10 staff managing institutional alumni dataset pipelines across 13 faculties with automated spreadsheet validation and executive Tracer Study dashboard reporting.', 'Memimpin 10 staf dalam mengelola alur dataset alumni institusi di 13 fakultas dengan validasi spreadsheet otomatis dan pelaporan dashboard eksekutif Tracer Study.'],
    ['View Work Experience Details →', 'Lihat Detail Pengalaman Kerja →'],
    ['Education', 'Pendidikan'],
    ['2024 – NOW', '2024 – SEKARANG'],
    ['Information Systems · Faculty of Science and Technology', 'Sistem Informasi · Fakultas Sains dan Teknologi'],
    ['Current GPA: 3.47 / 4.00', 'IPK Saat Ini: 3.47 / 4.00'],
    ['Focus: Database Systems, Business Intelligence, Data Mining & Statistical Analytics.', 'Fokus: Sistem Basis Data, Business Intelligence, Data Mining & Analitik Statistik.'],
    ['Organizational Leadership', 'Kepemimpinan Organisasi'],
    ['2026 – NOW', '2026 – SEKARANG'],
    ['Head of PSDM Department', 'Kepala Departemen PSDM'],
    ['HIMSI UIN Jakarta (Student Association)', 'HIMSI UIN Jakarta (Himpunan Mahasiswa)'],
    ['Governed human resource development, implemented Work Breakdown Structures (WBS), and evaluated department work program KPIs.', 'Mengelola pengembangan sumber daya manusia, menerapkan Work Breakdown Structure (WBS), serta mengevaluasi KPI program kerja departemen.'],
    ['Project Director : HIMSI Anniversary', 'Project Director : HIMSI Anniversary'],
    ['Organizing Committee Chairman', 'Ketua Pelaksana Kepanitiaan'],
    ['Directly led 40 committee staff members across 8 operational divisions for a milestone celebration with 180+ attendees.', 'Memimpin langsung 40 staf panitia lintas 8 divisi operasional untuk acara perayaan besar dengan 180+ peserta.'],
    ['View Organizational Details →', 'Lihat Detail Organisasi →'],
    ['Equipped Toolkit', 'Perangkat & Keahlian'],
    ['SOFTWARE & BI TOOLS', 'PERANGKAT LUNAK & BI'],
    ['ANALYTICAL DOMAINS', 'BIDANG ANALITIK'],
    ['Data Modeling', 'Pemodelan Data'],
    ['Business Intelligence', 'Business Intelligence'],
    ['ETL Data Pipelines', 'Pipeline Data ETL'],
    ['Data Cleaning & Validation', 'Pembersihan & Validasi Data'],
    ['Executive Storytelling', 'Penyajian Data Eksekutif'],

    // Stage 03: Projects
    ['STAGE 03 : COMPLETED MISSIONS', 'TAHAP 03 : PROYEK SELESAI'],
    ['Featured Analytics Projects', 'Proyek Analitik Unggulan'],
    ['End-to-end data pipelines, relational SQL staging, national education research, and interactive Power BI case studies.', 'Pipeline data end-to-end, pemodelan SQL relasional, riset pendidikan nasional, dan studi kasus Power BI interaktif.'],
    ['ALL QUESTS (4)', 'SEMUA PROYEK (4)'],
    ['QUEST 01', 'PROYEK 01'],
    ['QUEST 02', 'PROYEK 02'],
    ['QUEST 03', 'PROYEK 03'],
    ['QUEST 04 · NEW', 'PROYEK 04 · BARU'],
    ['CLEAR!', 'SELESAI!'],
    ['9,994 ORDERS · 4 YRS', '9.994 TRANSAKSI · 4 THN'],
    ['85,000+ TRACKS · 10B+ STREAMS', '85.000+ LAGU · 10 MILIAR+ STREAM'],
    ['3,862 ALUMNI · 13 FACULTIES', '3.862 ALUMNI · 13 FAKULTAS'],
    ['66.6 SAFETY SCORE · SD/MI', 'SKOR KEAMANAN 66,6 · SD/MI'],
    ['Superstore Sales & Profit Performance Dashboard', 'Dashboard Kinerja Penjualan & Profit Superstore'],
    ['Interactive Power BI analytics dashboard developed using the Kaggle Superstore Dataset. Visualizes multi-year sales velocity, regional profit margin distributions, customer segment dynamics, and category contributions using DAX and Power Query ETL.', 'Dashboard analitik Power BI interaktif menggunakan Kaggle Superstore Dataset. Memvisualisasikan tren penjualan multi-tahun, distribusi margin profit per wilayah, dinamika segmen pelanggan, serta kontribusi kategori menggunakan DAX dan Power Query ETL.'],
    ['Spotify Artist Streaming Analytics & BI Dashboard', 'Analitik Streaming Artis Spotify & Dashboard BI'],
    ['End-to-end music intelligence pipeline: cleaned 24+ monthly transaction datasets, staged and optimized relational queries in PostgreSQL 18 with pgAdmin, and engineered a dark-themed Power BI executive dashboard analyzing 85,000+ tracks, artist stream totals, and release dynamics.', 'Pipeline analitik musik end-to-end: membersihkan 24+ dataset transaksi bulanan, menyusun dan mengoptimalkan query relasional di PostgreSQL 18 dengan pgAdmin, serta merancang dashboard eksekutif Power BI bertema gelap untuk menganalisis 85.000+ lagu, total stream artis, dan pola rilis.'],
    ['UIN Jakarta University Tracer Study Analytics & Executive Report', 'Analitik Tracer Study UIN Jakarta & Laporan Eksekutif'],
    ['University-wide institutional research pipeline evaluating 3,862 graduate respondents across 13 faculties (Wisuda 135–138). Cleaned multi-source survey datasets, engineered automated spreadsheet pipelines, conducted employment transition & competency gap analyses, and delivered executive strategic reports to university leadership.', 'Pipeline riset institusional tingkat universitas yang mengevaluasi 3.862 responden lulusan lintas 13 fakultas (Wisuda 135–138). Membersihkan data survei multi-sumber, merancang alur spreadsheet otomatis, melakukan analisis masa tunggu kerja & kesenjangan kompetensi, dan menyusun laporan strategis bagi pimpinan universitas.'],
    ['Every Child Deserves to Be Free from Bullying (Asesmen Nasional 2022)', 'Setiap Anak Berhak Terbebas dari Bullying (Asesmen Nasional 2022)'],
    ["Data storytelling and key influencer analysis of Indonesia's 2022 National Assessment Public Report at the elementary level (SD/MI). Evaluates the national safety score (66.6/100), public vs. private and urban vs. regency vulnerability gaps, and teacher guidance drivers raising school safety scores up to 92.", 'Data storytelling dan analisis faktor pendorong utama dari Rapor Publik Asesmen Nasional 2022 jenjang SD/MI. Mengevaluasi skor keamanan nasional (66,6/100), kesenjangan kerentanan sekolah negeri vs swasta dan kota vs kabupaten, serta peran bimbingan guru yang mampu menaikkan skor keamanan hingga 92.'],
    ['Explore Case Study →', 'Lihat Studi Kasus →'],

    // Stage 04: Certificates
    ['STAGE 04 : UNLOCKED BADGES', 'TAHAP 04 : SERTIFIKAT'],
    ['Credentials & Certificates', 'Kredensial & Sertifikat'],
    ['Verified certifications in business intelligence, data visualization, data preparation, and analytics. Click any certificate image to zoom.', 'Sertifikasi terverifikasi di bidang business intelligence, visualisasi data, persiapan data, dan analitik. Klik gambar sertifikat untuk memperbesar.'],
    ['ZOOM ↗', 'PERBESAR ↗'],
    ['Verify Credential ↗', 'Lihat Kredensial ↗'],

    // Stage 05: Contact & Footer
    ['SAVE POINT : CONNECT', 'KONTAK : TERHUBUNG'],
    ["Let's Discuss Data & Analytics", 'Mari Diskusikan Data & Analitik'],
    ['Open to data analytics collaborations, business intelligence projects, or database management opportunities. Select a channel below or send a direct message.', 'Terbuka untuk kolaborasi analitik data, proyek business intelligence, maupun pengelolaan basis data. Pilih kanal di bawah atau kirim pesan langsung.'],
    ['PLAYER NAME', 'NAMA LENGKAP'],
    ['YOUR EMAIL', 'EMAIL ANDA'],
    ['MESSAGE', 'PESAN'],
    ['SEND MESSAGE →', 'KIRIM PESAN →'],
    ["✓ Message prepared! Opening your mail client... If it doesn't open automatically, feel free to reach out via the email button.", '✓ Pesan siap dikirim! Membuka aplikasi email Anda... Jika tidak terbuka otomatis, silakan hubungi lewat tombol email.'],
    ['About', 'Tentang'],
    ['Experience', 'Pengalaman'],
    ['Certificates', 'Sertifikat'],
    ['Contact', 'Kontak'],
    ['© 2026 Kafa Al Ganiyu. All rights reserved.', '© 2026 Kafa Al Ganiyu. Hak cipta dilindungi.'],

    // Experience Page
    ['EXPERIENCE LOG · 3 ENGAGEMENTS', 'RIWAYAT PENGALAMAN · 3 PEKERJAAN'],
    ['Work Experience & Projects', 'Pengalaman Kerja & Proyek'],
    ['Detailed breakdown separated by each engagement—covering the Tangerang Selatan dropout risk mapping study, Roote Trails remote internship, and Career Center UIN Jakarta data leadership.', 'Rincian tanggung jawab yang dipisahkan per pekerjaan—meliputi kajian pemetaan risiko putus sekolah Dinas Pendidikan Kota Tangerang Selatan, magang jarak jauh Roote Trails, dan kepemimpinan data di Pusat Karier UIN Jakarta.'],
    ['Dinas Pendidikan Tangsel (Dec 2026)', 'Dinas Pendidikan Tangsel (Des 2026)'],
    ['Roote Trails (Nov 2026 – Present)', 'Roote Trails (Nov 2026 – Sekarang)'],
    ['Career Center UIN Jakarta (Nov 2025 – Jul 2026)', 'Pusat Karier UIN Jakarta (Nov 2025 – Jul 2026)'],
    ['JOB 01 · PROJECT-BASED · DEC 2026', 'PEKERJAAN 01 · PER-PROJECT · DES 2026'],
    ['Data Analysis & Statistics Specialist', 'Tenaga Ahli Data Analisis dan Statistika'],
    ['December 2026 (Project-Based) · Kota Tangerang Selatan, Banten', 'Desember 2026 (Per-Project) · Kota Tangerang Selatan, Banten'],
    ['PROJECT-BASED ENGAGEMENT', 'PENGALAMAN PER-PROJECT'],
    ['School Dropout Risk Mapping & Prevention', 'Pemetaan & Pengurangan Risiko Putus Sekolah'],
    ['Statistical and policy-support study for Dinas Pendidikan Kota Tangerang Selatan to identify vulnerable areas, uncover dropout drivers, and guide government intervention priorities.', 'Kajian analisis data dan statistika bersama Dinas Pendidikan Kota Tangerang Selatan untuk memetakan wilayah rawan putus sekolah, mengungkap faktor penyebab, dan menentukan prioritas penanganan pemerintah.'],
    ['Multi-Source Data Collection & Regional Structuring', 'Pengumpulan Data Multi-Sumber & Penataan Wilayah'],
    ['Gathering and harmonizing school records, community socioeconomic indicators, and territorial datasets down to sub-district and urban-village granularity.', 'Mengumpulkan dan merapikan data sekolah, data sosial ekonomi masyarakat, serta data wilayah hingga tingkat kecamatan dan kelurahan.'],
    ['Cross-Domain Dataset Acquisition', 'Akuisisi Dataset Lintas Sektor'],
    ['Collected school-level records, community socioeconomic data, and regional indicators across Kota Tangerang Selatan.', 'Mengumpulkan data sekolah, data sosial ekonomi masyarakat, dan data wilayah di seluruh Kota Tangerang Selatan.'],
    ['Kecamatan & Kelurahan Cleansing', 'Pembersihan Data Kecamatan & Kelurahan'],
    ['Cleaned, standardized, and structured multi-source records to diagnose conditions across every sub-district and urban village.', 'Merapikan, menstandardisasi, dan menganalisis data lintas sumber untuk memetakan kondisi setiap kecamatan dan kelurahan.'],
    ['Centralized Analytical Database', 'Database Analitik Terpusat'],
    ['Integrated regional, school, and socioeconomic tables into a unified structured database for longitudinal monitoring.', 'Mengintegrasikan data wilayah, sekolah, dan sosial ekonomi ke dalam database terstruktur untuk pemantauan berkelanjutan.'],
    ['SD & SMP Survey Design & Risk Factor Analysis', 'Penyusunan Kuesioner SD/SMP & Analisis Faktor Risiko'],
    ['Designing school questionnaires and conducting statistical analysis to pinpoint root factors driving student dropout vulnerability.', 'Menyiapkan instrumen kuesioner sekolah dan melakukan analisis statistika guna menemukan faktor utama penyebab risiko putus sekolah.'],
    ['SD & SMP School Questionnaires', 'Kuesioner Sekolah SD & SMP'],
    ['Prepared structured survey instruments for elementary (SD) and junior high (SMP) schools to capture field-level risk indicators.', 'Menyiapkan kuesioner terstruktur bagi pihak sekolah SD dan SMP guna menjaring faktor-faktor potensi anak putus sekolah.'],
    ['Root-Cause Statistical Analysis', 'Analisis Statistika Faktor Penyebab'],
    ['Analyzed school, household, and environmental variables to isolate key drivers behind student dropout risk.', 'Menganalisis variabel sekolah, keluarga, dan wilayah untuk mengidentifikasi faktor pendorong utama risiko putus sekolah.'],
    ['Vulnerable Cohort Profiling', 'Pemetaan Kelompok & Anak Rentan'],
    ['Segmented risk patterns by school level and locality so intervention targets both high-risk zones and vulnerable students.', 'Memetakan pola kerentanan per jenjang sekolah dan wilayah agar penanganan tepat sasaran pada wilayah dan anak prioritas.'],
    ['Risk Mapping, Visual Outputs & Policy Recommendations', 'Peta Wilayah Rawan, Visualisasi & Rekomendasi Kebijakan'],
    ['Translating statistical findings into visual decision tools and actionable policy reports for municipal education leadership.', 'Mengolah hasil analisis statistika menjadi perangkat visual pendukung keputusan dan laporan rekomendasi kebijakan bagi pimpinan daerah.'],
    ['Tables, Charts & Risk Maps', 'Tabel, Grafik & Peta Wilayah Rawan'],
    ['Produced statistical tables, analytical charts, and vulnerability maps highlighting high-risk dropout areas across the city.', 'Menyajikan hasil analisis dalam bentuk tabel, grafik, dan peta wilayah rawan putus sekolah di tingkat kota.'],
    ['Policy Recommendation Report', 'Laporan Rekomendasi Kebijakan'],
    ['Authored a structured policy report outlining practical, evidence-based government interventions to reduce dropout rates.', 'Menyusun laporan kajian yang memuat rekomendasi solusi dan kebijakan pemerintah berbasis bukti untuk menekan angka putus sekolah.'],
    ['Targeted Priority Allocation', 'Penentuan Prioritas Penanganan Pemerintah'],
    ['Enabled Dinas Pendidikan to pinpoint priority sub-districts, urban villages, and at-risk children requiring immediate support.', 'Membantu Dinas Pendidikan menetapkan wilayah dan anak-anak yang paling membutuhkan prioritas penanganan.'],
    ['JOB 02 · ACTIVE INTERNSHIP · NOV 2026 – PRESENT', 'PEKERJAAN 02 · MAGANG AKTIF · NOV 2026 – SEKARANG'],
    ['November 2026 – Present · Daerah Istimewa Yogyakarta, Indonesia (Remote)', 'November 2026 – Sekarang · Daerah Istimewa Yogyakarta, Indonesia (Jarak Jauh)'],
    ['Remote Data Entry, Database Organization & Quality Control', 'Entri Data Jarak Jauh, Pengorganisasian Basis Data & Kontrol Kualitas'],
    ['Structured Data Entry Pipelines', 'Alur Entri Data Terstruktur'],
    ['Inputting and organizing operational records into consistent, well-structured database schemas.', 'Menginput dan menata catatan operasional ke dalam skema basis data yang konsisten dan terstruktur.'],
    ['Database Organization & Validation', 'Pengorganisasian & Validasi Basis Data'],
    ['Maintaining clean directory hierarchies and verifying record completeness before downstream usage.', 'Menjaga kerapian struktur direktori serta memverifikasi kelengkapan data sebelum digunakan lebih lanjut.'],
    ['Remote Operational Administration', 'Administrasi Operasional Jarak Jauh'],
    ['Coordinating asynchronously with distributed stakeholders to keep daily data operations reliable and up to date.', 'Berkoordinasi secara asinkron dengan tim terkait agar operasional data harian tetap akurat dan mutakhir.'],
    ['JOB 03 · NOV 2025 – JUL 2026 · OFFICIAL INTERNSHIP', 'PEKERJAAN 03 · NOV 2025 – JUL 2026 · MAGANG RESMI'],
    ['November 2025 – July 2026 (9 Months) · DKI Jakarta, Indonesia', 'November 2025 – Juli 2026 (9 Bulan) · DKI Jakarta, Indonesia'],
    ['Faculties Governed', 'Fakultas Dikelola'],
    ['Staff Members Led', 'Anggota Staf Dipimpin'],
    ['9 Mos', '9 Bln'],
    ['Internship Duration', 'Durasi Magang'],
    ['Automated Workflows', 'Alur Kerja Otomatis'],
    ['OPERATIONAL FRAMEWORK', 'KERANGKA OPERASIONAL'],
    ['Core Pillars of Responsibility', 'Pilar Utama Tanggung Jawab'],
    ['Systematic breakdown of data pipelines, validation logic, team leadership, and institutional reporting executed at the university Career Center.', 'Rincian sistematis pipeline data, logika validasi, kepemimpinan tim, dan pelaporan institusional yang dijalankan di Pusat Karier universitas.'],
    ['Data Collection, Stakeholder Coordination & Team Mentorship', 'Pengumpulan Data, Koordinasi Pemangku Kepentingan & Pembinaan Tim'],
    ['Directing cross-faculty data acquisition pipelines, managing a 10-person specialist team, and interfacing directly with academic leadership.', 'Mengarahkan pipeline akuisisi data lintas fakultas, mengelola tim berisi 10 spesialis data, dan berkoordinasi langsung dengan pimpinan akademik.'],
    ['Leadership of 10 Data Specialists', 'Kepemimpinan 10 Spesialis Data'],
    ['Delegated tasks, established daily quality quotas, and provided technical guidance across 13 faculty cohorts.', 'Mendistribusikan tugas, menetapkan target kualitas harian, serta memberikan bimbingan teknis untuk 13 fakultas.'],
    ['13-Faculty Stakeholder Coordination', 'Koordinasi Pemangku Kepentingan 13 Fakultas'],
    ['Collaborated with faculty deans, department heads, and vice rectors to align Tracer Study objectives with institutional KPIs.', 'Berkolaborasi dengan dekan fakultas, ketua jurusan, dan wakil rektor untuk menyelaraskan target Tracer Study dengan KPI institusi.'],
    ['High-Volume Acquisition', 'Akuisisi Data Skala Besar'],
    ['Standardized incoming respondent data across multiple academic years, eliminating duplicate submissions.', 'Menstandardisasi data responden masuk lintas angkatan serta menghilangkan entri ganda.'],
    ['Data Automation, Cleansing & Formula Engineering', 'Otomatisasi Data, Pembersihan & Rekayasa Formula'],
    ['Architecting resilient spreadsheet data pipelines, implementing automated validation checks, and reducing manual processing overhead.', 'Merancang pipeline data spreadsheet yang tangguh, menerapkan validasi otomatis, dan menekan pekerjaan manual.'],
    ['Advanced Query Engineering', 'Rekayasa Query Lanjutan'],
    ['Constructed automated validation pipelines utilizing QUERY, IMPORTRANGE, VLOOKUP, and IF/ISERROR functions.', 'Membangun pipeline validasi otomatis menggunakan fungsi QUERY, IMPORTRANGE, VLOOKUP, dan IF/ISERROR.'],
    ['Data Sanitization & Standardization', 'Pembersihan & Standardisasi Data'],
    ['Transformed messy text entries (salaries, company names, job titles) into clean categorical attributes for analysis.', 'Mengubah entri teks tidak terstruktur (gaji, nama perusahaan, jabatan) menjadi atribut kategori yang bersih untuk analisis.'],
    ['Error Reduction Protocols', 'Protokol Pengurangan Kesalahan'],
    ['Implemented conditional formatting alerts and formula constraints to detect anomalies before final aggregation.', 'Menerapkan peringatan conditional formatting dan batasan formula untuk mendeteksi anomali sebelum agregasi akhir.'],
    ['Executive Reporting, Visual Analytics & Institutional Metrics', 'Pelaporan Eksekutif, Analitik Visual & Metrik Institusi'],
    ['Converting cleansed datasets into visual scorecards, interactive dashboards, and executive slide decks for institutional evaluation.', 'Mengubah dataset bersih menjadi kartu skor visual, dashboard interaktif, dan dek presentasi eksekutif untuk evaluasi institusi.'],
    ['Institutional & Tracer Study Metric Mapping', 'Pemetaan Metrik Institusi & Tracer Study'],
    ['Mapped graduate employment outcomes, waiting times, and salary benchmarks to support university evaluation and Career Center reporting.', 'Memetakan serapan kerja lulusan, masa tunggu, dan tolok ukur gaji untuk mendukung evaluasi universitas serta laporan Pusat Karier.'],
    ['Executive Dashboard Presentation', 'Presentasi Dashboard Eksekutif'],
    ['Delivered visual findings to the university leadership team, highlighting faculty-level employment trends and curriculum feedback.', 'Memaparkan temuan visual kepada jajaran pimpinan universitas, menyoroti tren pekerjaan per fakultas dan umpan balik kurikulum.'],
    ['Actionable Insights & Strategy', 'Wawasan & Strategi Tindak Lanjut'],
    ['Provided strategic recommendations on career preparation programs based on historical graduate career pathways.', 'Memberikan rekomendasi strategis bagi program persiapan karier berdasarkan rekam jejak karier lulusan.'],
    ['CAREER CENTER UIN JAKARTA · VISUAL EVIDENCE', 'PUSAT KARIER UIN JAKARTA · BUKTI VISUAL'],
    ['Documentation Gallery', 'Galeri Dokumentasi'],
    ['Visual documentation of data operations, executive findings presentations to university leadership, and cross-team specialist collaboration.', 'Dokumentasi visual operasional data, presentasi temuan eksekutif di hadapan pimpinan universitas, dan kolaborasi tim spesialis.'],
    ['ANALYTICS DASHBOARD', 'DASHBOARD ANALITIK'],
    ['Analytics Dashboard Presentation', 'Presentasi Dashboard Analitik'],
    ['Interactive dashboard presentation summarizing alumni distribution, employment waiting periods, and institutional KPIs.', 'Presentasi dashboard interaktif yang merangkum distribusi alumni, masa tunggu kerja, dan KPI institusi.'],
    ['EXECUTIVE REPORTING', 'LAPORAN EKSEKUTIF'],
    ['Executive Findings Presentation', 'Presentasi Temuan Eksekutif'],
    ['Executive report briefing and strategic findings presentation delivered before faculty deans and university leadership.', 'Pemaparan laporan eksekutif dan temuan strategis di hadapan dekan fakultas serta pimpinan universitas.'],
    ['TEAM COLLABORATION', 'KOLABORASI TIM'],
    ['Career Center Team Collaboration', 'Kolaborasi Tim Pusat Karier'],
    ['Operational teamwork and data specialist collaboration during milestone review and target evaluation meetings.', 'Kerja sama operasional dan kolaborasi tim spesialis data saat rapat evaluasi capaian dan target.'],
    ['CAREER WORKSHOP', 'SEMINAR KARIER'],
    ['Career Preparation Workshop', 'Lokakarya Persiapan Karier'],
    ['Graduate preparation workshop and briefing on career pathways and institutional survey participation.', 'Lokakarya persiapan lulusan dan sosialisasi jalur karier serta partisipasi survei institusional.'],
    ['DATA SPECIALIST', 'SPESIALIS DATA'],
    ['Data Specialist Operations', 'Operasional Spesialis Data'],
    ['Daily supervision and technical workflows with 10 data specialists for questionnaire cleaning and validation.', 'Supervisi harian dan alur kerja teknis bersama 10 spesialis data untuk pembersihan serta validasi kuesioner.'],
    ['Click to view full photo', 'Klik untuk lihat foto penuh'],
    ['Click to view full logo', 'Klik untuk lihat logo penuh'],
    ['Interested in Discussing Data Management & Analytics?', 'Tertarik Membahas Manajemen Data & Analitik?'],
    ["Let's collaborate on data governance pipelines, business intelligence dashboards, and reporting automation.", 'Mari berkolaborasi pada pipeline tata kelola data, dashboard business intelligence, dan otomatisasi pelaporan.'],
    ['Get in Touch →', 'Hubungi Saya →'],
    ['Get in Touch', 'Hubungi Saya'],
    ['Experience Details', 'Detail Pengalaman'],
    ['Organization Details', 'Detail Organisasi'],
    ['Organization', 'Organisasi'],

    // Organization Page
    ['LEADERSHIP · RESOURCE DEVELOPMENT', 'KEPEMIMPINAN · PENGEMBANGAN SDM'],
    ['HIMSI (Information Systems Student Association), UIN Syarif Hidayatullah Jakarta', 'HIMSI (Himpunan Mahasiswa Sistem Informasi), UIN Syarif Hidayatullah Jakarta'],
    ['PSDM Department : Student Association Term', 'Departemen PSDM : Periode Himpunan Mahasiswa'],
    ['Committee Staff Led', 'Staf Panitia Dipimpin'],
    ['Work Programs Executed', 'Program Kerja Dijalankan'],
    ['Participants Managed', 'Peserta Dikelola'],
    ['WBS & KPI Implementation', 'Penerapan WBS & KPI'],
    ['COMPREHENSIVE LEADERSHIP BREAKDOWN', 'RINCIAN KEPEMIMPINAN LENGKAP'],
    ['Key Work Programs & Initiatives', 'Program Kerja & Inisiatif Utama'],
    ['Structured overview of organizational initiatives, project management systems, and team leadership executed within HIMSI.', 'Gambaran terstruktur mengenai inisiatif organisasi, sistem manajemen proyek, dan kepemimpinan tim di dalam HIMSI.'],
    ['Head of PSDM Department (Human Resource Development)', 'Kepala Departemen PSDM (Pengembangan Sumber Daya Manusia)'],
    ['Directing organizational human capital development, supervising departmental work program execution, implementing Work Breakdown Structures (WBS), and defining quantitative KPIs for continuous performance monitoring.', 'Mengarahkan pengembangan SDM organisasi, mengawasi pelaksanaan program kerja departemen, menerapkan Work Breakdown Structure (WBS), serta menyusun KPI kuantitatif untuk pemantauan kinerja berkelanjutan.'],
    ['Departmental Leadership & Mentoring', 'Kepemimpinan & Pembinaan Departemen'],
    ['Supervised student human resource development, providing regular leadership coaching, performance reviews, and operational alignment across work program teams.', 'Membimbing pengembangan SDM mahasiswa, memberikan pelatihan kepemimpinan rutin, tinjauan kinerja, dan penyelarasan operasional antar tim program kerja.'],
    ['WBS & Gantt Chart Project Scheduling', 'Penjadwalan Proyek WBS & Gantt Chart'],
    ['Constructed structured Work Breakdown Structures and Gantt chart timelines ensuring all 7 departmental work programs met milestone deadlines.', 'Menyusun Work Breakdown Structure dan lini masa Gantt chart agar seluruh 7 program kerja departemen selesai tepat waktu.'],
    ['KPI Benchmarking & Evaluation', 'Tolok Ukur & Evaluasi KPI'],
    ['Formulated quantitative Key Performance Indicators to measure program effectiveness, participant satisfaction scores, and member engagement.', 'Merumuskan Key Performance Indicator kuantitatif untuk mengukur efektivitas program, kepuasan peserta, dan keterlibatan anggota.'],
    ['Risk Management Framework', 'Kerangka Manajemen Risiko'],
    ['Designed and implemented proactive risk mitigation protocols for organizational operations, contingencies, and budget governance.', 'Merancang dan menerapkan protokol mitigasi risiko proaktif untuk operasional organisasi, rencana cadangan, serta tata kelola anggaran.'],
    ['Project Director : HIMSI Anniversary & PBAK SI 2025', 'Project Director : HIMSI Anniversary & PBAK SI 2025'],
    ['Directing large-scale flagship events, managing a 40-member organizing committee across multiple functional divisions, coordinating participant flows, and supervising logistical operations.', 'Memimpin acara unggulan berskala besar, mengelola 40 panitia di berbagai divisi fungsional, mengoordinasikan alur peserta, serta mengawasi logistik acara.'],
    ['Project Director / Committee Chairman (HIMSI Anniversary)', 'Project Director / Ketua Panitia (HIMSI Anniversary)'],
    ['Directly led and coordinated 40 organizing committee staff members across event divisions, executing the annual flagship celebration for 180+ participants with structured budget and sponsorship acquisition.', 'Memimpin dan mengoordinasikan langsung 40 panitia lintas divisi acara dalam menyelenggarakan perayaan tahunan bagi 180+ peserta dengan pengelolaan anggaran dan pencarian sponsor terstruktur.'],
    ['Head of Event Division (PBAK SI 2025)', 'Kepala Divisi Acara (PBAK SI 2025)'],
    ['Supervised 10 committee members in researching participant needs and designing an orientation series tailored for 180 incoming students.', 'Mengawasi 10 anggota panitia dalam meriset kebutuhan peserta dan menyusun rangkaian orientasi bagi 180 mahasiswa baru.'],
    ['Head of Event Division (HIMSI Esports 1 & 2)', 'Kepala Divisi Acara (HIMSI Esports 1 & 2)'],
    ['Structured and executed competitive esports tournaments, establishing bracket rules, live broadcast operations, and talent scheduling.', 'Menyusun dan menjalankan turnamen esports kompetitif, mulai dari aturan bagan pertandingan, operasional siaran langsung, hingga penjadwalan talent.'],
    ['Project Manager : HITLAB & Media Talent', 'Project Manager : HITLAB & Talent Media'],
    ['Executing technical bootcamp curriculums and contributing as media talent and assistant mentor to foster student hard skills and departmental visibility.', 'Menjalankan kurikulum bootcamp teknis serta berkontribusi sebagai talent media dan asisten mentor untuk meningkatkan keahlian mahasiswa dan visibilitas departemen.'],
    ['Project Manager (HITLAB Bootcamp)', 'Project Manager (HITLAB Bootcamp)'],
    ['Engineered a comprehensive Technology & Career Development Bootcamp for approximately 80 participants, maintaining activity quality control.', 'Merancang Bootcamp Teknologi & Pengembangan Karier bagi sekitar 80 peserta dengan menjaga kontrol kualitas kegiatan.'],
    ['Assistant Mentor & Media Talent (Berita SI)', 'Asisten Mentor & Talent Media (Berita SI)'],
    ['Assisted junior student mentoring sessions and acted as on-camera media talent for HIMSI informational broadcasts.', 'Mendampingi sesi mentoring mahasiswa baru dan berperan sebagai talent kamera untuk siaran informasi HIMSI.'],
    ['VISUAL DOCUMENTATION', 'DOKUMENTASI VISUAL'],
    ['Activity & Event Gallery', 'Galeri Kegiatan & Acara'],
    ['Visual documentation of HIMSI organizational activities, leadership coordination meetings, and event execution.', 'Dokumentasi visual kegiatan organisasi HIMSI, rapat koordinasi kepemimpinan, dan pelaksanaan acara.'],
    ['HIMSI LEADERSHIP', 'KEPEMIMPINAN HIMSI'],
    ['EVENT OPERATIONS', 'OPERASIONAL ACARA'],
    ['ORGANIZATIONAL IDENTITY', 'IDENTITAS ORGANISASI'],
    ['Interested in Organizational Leadership & Data Collaboration?', 'Tertarik dengan Kepemimpinan Organisasi & Kolaborasi Data?'],
    ["Let's discuss leadership frameworks, project management, and talent development initiatives.", 'Mari berdiskusi tentang kerangka kepemimpinan, manajemen proyek, dan pengembangan talenta.'],

    // Project 1
    ['QUEST 01 : POWER BI PORTFOLIO CASE STUDY', 'PROYEK 01 : STUDI KASUS POWER BI'],
    ['E-Commerce & Retail Analytics using Kaggle Superstore Dataset, Power Query ETL, and DAX Measures', 'Analitik E-Commerce & Ritel menggunakan Kaggle Superstore Dataset, Power Query ETL, dan Formula DAX'],
    ['Power BI Interactive Executive Dashboard Overview', 'Ringkasan Dashboard Eksekutif Interaktif Power BI'],
    ['Interactive business intelligence dashboard visualizing multi-year sales velocity, regional profitability distributions, customer segment performance, and merchandise category metrics. Click to expand.', 'Dashboard business intelligence interaktif yang memvisualisasikan kecepatan penjualan multi-tahun, distribusi profitabilitas wilayah, kinerja segmen pelanggan, dan metrik kategori produk. Klik untuk memperbesar.'],
    ['Zoom Dashboard ↗', 'Perbesar Dashboard ↗'],
    ['Retail Transactions', 'Transaksi Ritel'],
    ['4 Years', '4 Tahun'],
    ['Historical Sales Data', 'Data Penjualan Historis'],
    ['3 Segments', '3 Segmen'],
    ['Consumer / Corp / Home', 'Konsumen / Korporat / Rumahan'],
    ['DAX & ETL Automation', 'Otomatisasi DAX & ETL'],
    ['Background & Project Overview', 'Latar Belakang & Gambaran Proyek'],
    ['Key Business Insights & Findings', 'Temuan & Wawasan Bisnis Utama'],
    ['Sales Velocity & Profit Margins', 'Kecepatan Penjualan & Margin Profit'],
    ['Analyzed monthly sales revenue and gross profit margins to identify seasonality patterns and fourth-quarter holiday growth cycles.', 'Menganalisis pendapatan penjualan bulanan dan margin laba kotor untuk mengidentifikasi pola musiman serta lonjakan pertumbuhan kuartal keempat.'],
    ['Regional Profitability Map', 'Peta Profitabilitas Wilayah'],
    ['Mapped profit performance across geographic regions and states to identify high-margin clusters versus loss-making territories.', 'Memetakan kinerja profit di berbagai wilayah dan negara bagian untuk mengidentifikasi klaster bermargin tinggi versus area yang merugi.'],
    ['Customer Segment Dynamics', 'Dinamika Segmen Pelanggan'],
    ['Evaluated revenue and profit contributions across Consumer (50%+ volume), Corporate, and Home Office client tiers.', 'Mengevaluasi kontribusi pendapatan dan profit pada segmen Consumer (50%+ volume), Corporate, dan Home Office.'],
    ['Category & Return Analysis', 'Analisis Kategori & Retur'],
    ['Identified top-performing merchandise sub-categories and evaluated product discount impacts on bottom-line profit margins.', 'Mengidentifikasi sub-kategori produk dengan performa terbaik dan mengevaluasi dampak diskon terhadap margin laba bersih.'],
    ['Technical Methodology & Engineering', 'Metodologi Teknis & Rekayasa Data'],
    ['Quest Information', 'Informasi Proyek'],
    ['Project Title', 'Judul Proyek'],
    ['Superstore Sales & Profit Dashboard', 'Dashboard Penjualan & Profit Superstore'],
    ['Platform / Tools', 'Platform / Alat'],
    ['Dataset Source', 'Sumber Dataset'],
    ['Superstore Dataset (Kaggle)', 'Dataset Superstore (Kaggle)'],
    ['Status', 'Status'],
    ['Completed Quest', 'Proyek Selesai'],
    ['Open Dataset on Kaggle ↗', 'Buka Dataset di Kaggle ↗'],
    ['Skills & Technologies', 'Keahlian & Teknologi'],
    ['Interested in Business Intelligence Solutions?', 'Tertarik dengan Solusi Business Intelligence?'],
    ["Let's discuss dashboard development, dimensional data modeling, and business intelligence solutions.", 'Mari diskusikan pengembangan dashboard, pemodelan data dimensional, dan solusi business intelligence.'],
    ['← All Quests', '← Semua Proyek'],
    ['Next: Quest 02 (Spotify BI) →', 'Berikutnya: Proyek 02 (Spotify BI) →'],

    // Project 2
    ['QUEST 02 : POSTGRESQL & POWER BI CASE STUDY', 'PROYEK 02 : STUDI KASUS POSTGRESQL & POWER BI'],
    ['End-to-End Music Industry Analytics using Kaggle Spotify Dataset (2015-2025), Multi-Month ETL Data Staging, PostgreSQL Database Queries, and Power BI Visuals', 'Analitik Industri Musik End-to-End menggunakan Kaggle Spotify Dataset (2015–2025), ETL Multi-Bulan, Query PostgreSQL, dan Visualisasi Power BI'],
    ['Comprehensive music streaming intelligence dashboard built in Microsoft Power BI and powered by a structured PostgreSQL relational database. Click to expand image.', 'Dashboard intelijen streaming musik komprehensif yang dibangun dengan Microsoft Power BI di atas basis data relasional PostgreSQL. Klik gambar untuk memperbesar.'],
    ['Analyzed Tracks', 'Lagu Dianalisis'],
    ['24+ Mos', '24+ Bln'],
    ['Multi-Batch Staging', 'Staging Multi-Batch'],
    ['10+ Billion', '10+ Miliar'],
    ['Streams Aggregated', 'Total Stream Teragregasi'],
    ['PostgreSQL & BI Integration', 'Integrasi PostgreSQL & BI'],
    ['Mid-Week Release Dominance', 'Dominasi Rilis Tengah Pekan'],
    ['Wednesday recorded the single highest track release volume (~12,400 songs), indicating a strategic industry shift to optimize mid-week algorithmic playlist inclusions.', 'Hari Rabu mencatat volume rilis lagu tertinggi (~12.400 lagu), mengindikasikan strategi industri untuk mengoptimalkan masuknya lagu ke playlist algoritmik tengah pekan.'],
    ['Artist Streaming Leaderboard', 'Peringkat Streaming Artis'],
    ['Anthony Walker commanded the top position with 40M total streams, followed by Peter Hall (34M) and Rebecca Brown (28M).', 'Anthony Walker menempati peringkat teratas dengan 40 juta stream, diikuti Peter Hall (34 juta) dan Rebecca Brown (28 juta).'],
    ['Record Label Market Share', 'Pangsa Pasar Label Rekaman'],
    ['EMI (2,451M streams), Sony Music (2,421M), and Independent releases (2,384M) formed the top triumvirate.', 'EMI (2.451 juta stream), Sony Music (2.421 juta), dan rilisan Independen (2.384 juta) mendominasi tiga besar.'],
    ['Harmonic Mode Equilibrium', 'Keseimbangan Mode Harmonik'],
    ['Across 85,000+ tracks, musical mode distribution was remarkably balanced: 50.01% Minor mode vs 49.99% Major mode.', 'Di antara 85.000+ lagu, distribusi mode musik sangat seimbang: 50,01% mode Minor berbanding 49,99% mode Major.'],
    ['SQL Query Engineering & Data Pipeline Architecture', 'Rekayasa Query SQL & Arsitektur Pipeline Data'],
    ['PostgreSQL Query Execution Gallery', 'Galeri Eksekusi Query PostgreSQL'],
    ['Click on any query screenshot below to view the PostgreSQL 18 / pgAdmin execution outputs:', 'Klik tangkapan layar query di bawah untuk melihat hasil eksekusi PostgreSQL 18 / pgAdmin:'],
    ['Top Artists', 'Artis Teratas'],
    ['Genre Ranking', 'Peringkat Genre'],
    ['Record Labels', 'Label Rekaman'],
    ['Country Analysis', 'Analisis Negara'],
    ['Spotify Artist Streaming Analytics', 'Analitik Streaming Artis Spotify'],
    ['View Dashboard PDF ↗', 'Lihat PDF Dashboard ↗'],
    ['Interested in SQL Pipelines & Analytics?', 'Tertarik dengan Pipeline SQL & Analitik?'],
    ["Let's discuss database modeling, SQL data engineering, and interactive business intelligence solutions.", 'Mari diskusikan pemodelan basis data, rekayasa data SQL, dan solusi business intelligence interaktif.'],
    ['← Prev: Quest 01', '← Sebelumnya: Proyek 01'],
    ['Next: Quest 03 (Tracer Study) →', 'Berikutnya: Proyek 03 (Tracer Study) →'],

    // Project 3
    ['QUEST 03 : INSTITUTIONAL ANALYTICS & EXECUTIVE REPORTING', 'PROYEK 03 : ANALITIK INSTITUSIONAL & LAPORAN EKSEKUTIF'],
    ['University-Wide Institutional Research & Analytics Pipeline: Evaluating 3,862 Graduate Survey Respondents Across 13 Faculties (Wisuda 135–138), Career Transition Timelines, Compensation Distributions, and Curriculum Competency Gap Analysis.', 'Pipeline Riset & Analitik Institusional Universitas: Mengevaluasi 3.862 Responden Survei Lulusan di 13 Fakultas (Wisuda 135–138), Masa Transisi Karier, Distribusi Penghasilan, dan Analisis Kesenjangan Kompetensi Kurikulum.'],
    ['Executive Presentation Deck & Institutional Report Overview', 'Ringkasan Dek Presentasi Eksekutif & Laporan Institusi'],
    ['Official executive reporting presentation delivered to university leadership, vice rectors, and faculty deans. Click to expand full-resolution view.', 'Presentasi laporan eksekutif resmi yang disampaikan kepada pimpinan universitas, wakil rektor, dan dekan fakultas. Klik untuk memperbesar tampilan.'],
    ['Zoom Deck ↗', 'Perbesar Dek ↗'],
    ['Total Graduate Cohort', 'Total Populasi Lulusan'],
    ['Verified Respondents', 'Responden Terverifikasi'],
    ['Faculties Analyzed', 'Fakultas Dianalisis'],
    ['Employed in < 6 Mos', 'Bekerja < 6 Bulan'],
    ['Private Sector Jobs', 'Sektor Swasta'],
    ['Competencies Evaluated', 'Kompetensi Dievaluasi'],
    ['Background & Institutional Scope', 'Latar Belakang & Cakupan Institusi'],
    ['Key Project Parameters', 'Parameter Utama Proyek'],
    ['Key Analytical Findings & Career Outcomes', 'Temuan Analitik & Capaian Karier Utama'],
    ['Through rigorous statistical aggregation and multi-dimensional cross-tabulation, our analysis mapped the holistic post-graduation journeys of UIN Jakarta alumni across multiple primary indicators:', 'Melalui agregasi statistik yang ketat dan tabulasi silang multi-dimensi, analisis kami memetakan perjalanan pasca-kelulusan alumni UIN Jakarta pada berbagai indikator utama:'],
    ['Alumni Transition Breakdown', 'Rincian Transisi Alumni'],
    ["52.5% of respondents are actively employed (1,916 alumni), 35.4% are actively seeking career opportunities, 7.4% are pursuing post-graduate Master's studies, and 4.5% are operating entrepreneurial ventures.", '52,5% responden aktif bekerja (1.916 alumni), 35,4% aktif mencari peluang karier, 7,4% melanjutkan studi pascasarjana, dan 4,5% berwirausaha.'],
    ['Rapid Labor Absorption (94%)', 'Serapan Kerja Cepat (94%)'],
    ['Sector Distribution', 'Distribusi Sektor Kerja'],
    ['Private enterprises accounted for the largest employment share with 1,304 alumni (68.1%), followed by government and civil service agencies (301 alumni), non-profits, and state enterprises (BUMN).', 'Perusahaan swasta menyerap porsi terbesar dengan 1.304 alumni (68,1%), diikuti instansi pemerintah/ASN (301 alumni), organisasi nirlaba, dan BUMN.'],
    ['Global Geographic Footprint', 'Jangkauan Geografis Global'],
    ['While the majority are positioned across Jabodetabek and national centers, alumni demonstrated international mobility across the United Kingdom, Australia, Japan, Turkey, Malaysia, and Thailand.', 'Meskipun mayoritas tersebar di Jabodetabek dan pusat nasional, alumni juga bekerja secara internasional di Inggris, Australia, Jepang, Turki, Malaysia, dan Thailand.'],
    ['Competency Gap Analysis (Evaluasi Kompetensi)', 'Analisis Kesenjangan Kompetensi (Evaluasi Kompetensi)'],
    ['Data Governance & Cleansing Architecture', 'Arsitektur Tata Kelola & Pembersihan Data'],
    ['Collecting and validating information from thousands of respondents across heterogeneous faculty cohorts presented substantial data quality challenges:', 'Mengumpulkan dan memvalidasi data dari ribuan responden lintas fakultas menghadirkan tantangan kualitas data yang besar:'],
    ['Executive Presentation & Analytics Gallery', 'Galeri Presentasi Eksekutif & Analitik'],
    ['Click on any slide from the executive report below to inspect the detailed visual charts, distribution graphs, and statistical tables:', 'Klik slide laporan eksekutif di bawah untuk melihat grafik visual, distribusi data, dan tabel statistik secara detail:'],
    ['Respondent Profile', 'Profil Responden'],
    ['Faculty Participation', 'Partisipasi Fakultas'],
    ['Alumni Status', 'Status Alumni'],
    ['Waiting Time', 'Masa Tunggu'],
    ['Corporate Types', 'Jenis Perusahaan'],
    ['Salary & Scope', 'Gaji & Skala'],
    ['Sector Breakdown', 'Rincian Sektor'],
    ['Entrepreneurship', 'Wirausaha'],
    ['Post-Graduate', 'Lanjut Studi'],
    ['Search Dynamics', 'Dinamika Pencarian'],
    ['Competency Matrix', 'Matriks Kompetensi'],
    ['Gap Analysis', 'Analisis Kesenjangan'],
    ['Recommendations', 'Rekomendasi'],
    ['UIN Jakarta Tracer Study Analytics', 'Analitik Tracer Study UIN Jakarta'],
    ['Role / Responsibility', 'Peran / Tanggung Jawab'],
    ['Institution', 'Institusi'],
    ['Scope & Coverage', 'Cakupan & Wilayah'],
    ['13 Faculties · Wisuda 135–138 (7,530 Graduates)', '13 Fakultas · Wisuda 135–138 (7.530 Lulusan)'],
    ['Verified Sample', 'Sampel Terverifikasi'],
    ['3,862 Validated Survey Responses', '3.862 Respons Survei Tervalidasi'],
    ['Delivered to University Leadership', 'Diserahkan ke Pimpinan Universitas'],
    ['View Executive Deck (PDF) ↗', 'Lihat Dek Eksekutif (PDF) ↗'],
    ['Core Analytical Domains', 'Domain Analitik Utama'],
    ['Related Experience', 'Pengalaman Terkait'],
    ['Discover more about my operational leadership, 10-person specialist team management, and daily workflows at Pusat Karier.', 'Pelajari lebih lanjut kepemimpinan operasional saya, pengelolaan tim 10 spesialis, dan alur kerja harian di Pusat Karier.'],
    ['View Work Experience Page →', 'Lihat Halaman Pengalaman Kerja →'],
    ['Interested in Institutional Data & Analytics?', 'Tertarik dengan Data Institusional & Analitik?'],
    ["Let's discuss survey intelligence, automated validation pipelines, and high-impact executive decision reporting.", 'Mari diskusikan analitik survei, pipeline validasi otomatis, dan pelaporan eksekutif berdampak tinggi.'],
    ['← Prev: Quest 02', '← Sebelumnya: Proyek 02'],
    ['Next: Quest 04 (Policy Data) →', 'Berikutnya: Proyek 04 (Data Kebijakan) →'],

    // Project 4
    ['QUEST 04 : DATA STORYTELLING & POLICY INSIGHTS', 'PROYEK 04 : DATA STORYTELLING & WAWASAN KEBIJAKAN'],
    ['Every Child Deserves to Be Free from Bullying', 'Setiap Anak Berhak Terbebas dari Bullying'],
    ["Data Analysis of Indonesia's 2022 National Assessment Public Report (Rapor Publik Asesmen Nasional 2022 — SD/MI Level). Evaluating school safety scores, regional and institutional disparities, and key teacher/climate influencers.", 'Analisis Data Rapor Publik Asesmen Nasional 2022 Jenjang SD/MI. Mengevaluasi skor keamanan sekolah, ketimpangan antar wilayah dan status sekolah, serta faktor guru dan iklim sekolah yang mempengaruhinya.'],
    ['Rapor Publik Asesmen Nasional 2022 — Data Storytelling Deck', 'Rapor Publik Asesmen Nasional 2022 — Dek Data Storytelling'],
    ['8-slide analytical investigation measuring student safety perception across Indonesian elementary schools (SD/MI). Click to expand.', 'Investigasi analitik 8 slide yang mengukur persepsi rasa aman siswa di sekolah dasar Indonesia (SD/MI). Klik untuk memperbesar.'],
    ['National Safety Score (/100)', 'Skor Keamanan Nasional (/100)'],
    ['67 vs 62', '67 vs 62'],
    ['Public vs Private Schools', 'Sekolah Negeri vs Swasta'],
    ['70 vs 66', '70 vs 66'],
    ['City vs Regency (Kabupaten)', 'Kota vs Kabupaten'],
    ['Score w/ Teacher Guidance >97.6', 'Skor dgn Bimbingan Guru >97,6'],
    ['Background & Research Questions', 'Latar Belakang & Pertanyaan Riset'],
    ['Key Analytical Findings', 'Temuan Analitik Utama'],
    ['National Baseline: 66.6 / 100', 'Skor Dasar Nasional: 66,6 / 100'],
    ['On a 0–100 safety scale (100 = safest), the national SD/MI anti-bullying score averages 66.6 (rounded 67), sitting between physical punishment (70) and narcotics (65)—leaving significant room for improvement.', 'Pada skala keamanan 0–100 (100 = paling aman), skor nasional anti-perundungan SD/MI rata-rata berada di angka 66,6 (dibulatkan 67), di antara hukuman fisik (70) dan narkoba (65)—masih menyisakan ruang perbaikan yang besar.'],
    ['Vulnerability Gaps', 'Kesenjangan Kerentanan'],
    ['Public schools scored higher in safety (67) than private schools (62), while urban/city schools (70) outperformed regency/kabupaten schools (66).', 'Sekolah negeri mencatat skor keamanan lebih tinggi (67) dibanding swasta (62), sedangkan sekolah di wilayah kota (70) unggul atas kabupaten (66).'],
    ['Size-Independent Spread', 'Sebaran Tidak Bergantung Jumlah Siswa'],
    ['Most cities and regencies cluster around 50–75, with no correlation between total student headcount and safety score—proving bullying risks exist across both small and large districts.', 'Sebagian besar kota dan kabupaten berkumpul di rentang 50–75 tanpa korelasi antara jumlah siswa dan skor keamanan—membuktikan risiko perundungan ada di daerah kecil maupun besar.'],
    ['Teacher & Climate Drivers', 'Peran Guru & Iklim Sekolah'],
    ['Key influencer analysis shows teacher guidance (>97.6) elevates safety scores to ~92 (+27 pts), followed by high academic expectations (+24 pts), anti-discrimination (+22 pts), and teacher confidence (+20 pts).', 'Analisis faktor pendorong menunjukkan bimbingan guru (>97,6) menaikkan skor keamanan hingga ~92 (+27 poin), diikuti ekspektasi akademik tinggi (+24 poin), sikap anti-diskriminasi (+22 poin), dan kepercayaan diri guru (+20 poin).'],
    ['Methodology & Analytical Limitations', 'Metodologi & Batasan Analisis'],
    ['Rigorous data storytelling requires transparent boundaries. Scores are derived from student perception surveys in the 2022 National Assessment, meaning results reflect student perceptions at that time and may contain survey bias. Group comparisons rely on mean scores without formal hypothesis testing, and key influencer relationships represent statistical correlation rather than direct causation.', 'Data storytelling yang baik membutuhkan batasan yang transparan. Skor berasal dari survei persepsi siswa pada Asesmen Nasional 2022 sehingga mencerminkan persepsi saat itu dan berpotensi mengandung bias survei. Perbandingan kelompok menggunakan nilai rata-rata tanpa uji hipotesis formal, dan hubungan faktor pendorong merupakan korelasi statistik, bukan sebab-akibat langsung.'],
    ['Full Report Slide Gallery (8 Slides)', 'Galeri Slide Laporan Lengkap (8 Slide)'],
    ['Click any slide below to inspect the charts, scatter plots, and key influencer breakdowns in full resolution:', 'Klik slide di bawah untuk memeriksa grafik, scatter plot, dan rincian faktor pendorong dalam resolusi penuh:'],
    ['01. Cover', '01. Sampul'],
    ['02. Research Scope', '02. Ruang Lingkup Riset'],
    ['03. Scoring Metric', '03. Metrik Penilaian'],
    ['04. National Score', '04. Skor Nasional'],
    ['05. Vulnerable Groups', '05. Kelompok Rentan'],
    ['06. Regional Spread', '06. Sebaran Wilayah'],
    ['07. Key Influencers', '07. Faktor Pendorong'],
    ['08. Caveats & Closing', '08. Batasan & Penutup'],
    ['PROJECT TITLE', 'JUDUL PROYEK'],
    ['Anti-Bullying Analysis (Asesmen Nasional 2022)', 'Analisis Anti-Bullying (Asesmen Nasional 2022)'],
    ['EDUCATION LEVEL', 'JENJANG PENDIDIKAN'],
    ['SD / MI Sederajat (Elementary)', 'SD / MI Sederajat (Sekolah Dasar)'],
    ['DATASET SOURCE', 'SUMBER DATASET'],
    ['ANALYTICAL METHOD', 'METODE ANALISIS'],
    ['Descriptive Benchmarking & Key Influencer Analysis', 'Benchmarking Deskriptif & Analisis Faktor Pendorong'],
    ['STATUS', 'STATUS'],
    ['Completed (2026)', 'Selesai (2026)'],
    ['Open Full Report (PDF) ↗', 'Buka Laporan Lengkap (PDF) ↗'],
    ['Skills & Domains', 'Keahlian & Bidang'],
    ['Explore More Completed Quests', 'Jelajahi Proyek Selesai Lainnya'],
    ['Check out my other BI dashboards, SQL pipelines, and institutional analytics case studies.', 'Lihat dashboard BI, pipeline SQL, dan studi kasus analitik institusional saya lainnya.'],
    ['← Prev: Quest 03', '← Sebelumnya: Proyek 03'],
    ['All Projects', 'Semua Proyek'],
    ['Contact Me', 'Hubungi Saya'],

    // Lightbox Captions (Projects & Certificates)
    ['Tableau Mastery: Creating Engaging Data Visualizations', 'Tableau Mastery: Membuat Visualisasi Data yang Menarik'],
    ['Introduction to Data and Data Preparation', 'Pengenalan Data dan Persiapan Data'],
    ['Basic Data Visualization', 'Dasar-Dasar Visualisasi Data'],
    ['Expert in Data Management with Microsoft Excel', 'Ahli Manajemen Data dengan Microsoft Excel'],
    ['Introduction to Data Analytics', 'Pengenalan Analitik Data'],
    ['Superstore Sales & Profit Performance Dashboard', 'Dashboard Kinerja Penjualan & Profit Superstore'],
    ['Interactive Power BI Dashboard analyzing sales velocity, regional profit margins, customer segment performance, and category-level contribution using the Kaggle Superstore Dataset.', 'Dashboard Power BI interaktif yang menganalisis kecepatan penjualan, margin profit wilayah, performa segmen pelanggan, dan kontribusi kategori menggunakan Kaggle Superstore Dataset.'],
    ['Executive dark-themed Power BI dashboard analyzing track release day trends, top streaming artists, record label distributions, major vs. minor musical mode balance, and international streaming volume by country.', 'Dashboard Power BI bertema gelap yang menganalisis tren hari rilis lagu, artis dengan stream tertinggi, distribusi label rekaman, keseimbangan mode mayor vs minor, serta volume streaming per negara.'],
    ['Top 10 Artists Query', 'Query 10 Artis Teratas'],
    ['PostgreSQL aggregation query ranking top streaming artists.', 'Query agregasi PostgreSQL untuk memeringkat artis dengan stream tertinggi.'],
    ['Genre Streaming Query', 'Query Streaming Genre'],
    ['SQL query calculating stream volume totals across genres.', 'Query SQL untuk menghitung total volume stream di berbagai genre.'],
    ['Record Label Query', 'Query Label Rekaman'],
    ['PostgreSQL query showing stream share across major record labels.', 'Query PostgreSQL yang menampilkan pangsa stream label rekaman utama.'],
    ['Country Volume Query', 'Query Volume Negara'],
    ['SQL query breaking down international streaming volume.', 'Query SQL untuk memetakan volume streaming internasional.'],
    ['Tracer Study UIN Jakarta 2025 Executive Report', 'Laporan Eksekutif Tracer Study UIN Jakarta 2025'],
    ['Official executive report slide deck prepared by the Internship Data Specialist Season 10 team under the leadership of Kafa Al Ganiyu at the Career Center (Pusat Karier), UIN Syarif Hidayatullah Jakarta.', 'Dek presentasi laporan eksekutif resmi yang disusun oleh tim Internship Data Specialist Season 10 di bawah kepemimpinan Kafa Al Ganiyu di Pusat Karier UIN Syarif Hidayatullah Jakarta.'],
    ['General Profile of Respondents', 'Profil Umum Responden'],
    ['Summary of 3,862 verified alumni respondents across graduation batches 135 through 138 with demographic breakdowns.', 'Ringkasan 3.862 responden alumni terverifikasi dari angkatan wisuda 135 hingga 138 beserta rincian demografisnya.'],
    ['Faculty Participation Rates', 'Tingkat Partisipasi Fakultas'],
    ['Comparative response rate analysis across 13 faculties at UIN Jakarta, led by FAH at 96.69%.', 'Analisis perbandingan tingkat respons di 13 fakultas UIN Jakarta, dengan tingkat tertinggi oleh FAH sebesar 96,69%.'],
    ['Post-Graduation Status Distribution', 'Distribusi Status Pasca-Kelulusan'],
    ['Overall career outcome breakdown: 52.5% employed, 35.4% seeking employment, 7.4% continuing studies, 4.5% entrepreneurs.', 'Rincian capaian karier lulusan: 52,5% bekerja, 35,4% mencari kerja, 7,4% lanjut studi, dan 4,5% berwirausaha.'],
    ['Job Waiting Time Analysis', 'Analisis Masa Tunggu Kerja'],
    ['Distribution of time required to secure employment: 52.7% before graduation, 41.3% within 6 months.', 'Distribusi waktu untuk memperoleh pekerjaan: 52,7% sebelum lulus, 41,3% dalam 6 bulan.'],
    ['Employment Commencement & Company Types', 'Waktu Mulai Bekerja & Jenis Perusahaan'],
    ['Analysis of starting years and corporate segment distributions for employed graduates.', 'Analisis tahun mulai bekerja dan distribusi segmen perusahaan bagi lulusan yang bekerja.'],
    ['Geographical Scope & Salary Tiers', 'Cakupan Geografis & Tingkat Penghasilan'],
    ['Geographic scale of employment (local, national, multinational) alongside salary distribution brackets.', 'Skala geografis tempat kerja (lokal, nasional, multinasional) beserta rentang distribusi gaji.'],
    ['Institutional Sector Breakdown', 'Rincian Sektor Institusi'],
    ['Classification of employer organizations: Private Corporations (1,304), Government Agencies (301), and Non-Profits.', 'Klasifikasi instansi tempat bekerja: Perusahaan Swasta (1.304), Instansi Pemerintah (301), dan Non-Profit.'],
    ['Entrepreneurship Insights', 'Wawasan Kewirausahaan'],
    ['Characteristics of graduate business owners: 34.7% micro-enterprises and 30.7% small business enterprises.', 'Karakteristik lulusan wirausaha: 34,7% usaha mikro dan 30,7% usaha kecil.'],
    ['Further Studies & Academic Progression', 'Studi Lanjut & Kemajuan Akademik'],
    ["Analysis of alumni advancing to Master's and doctoral education domestically and internationally.", 'Analisis alumni yang melanjutkan pendidikan magister maupun doktoral di dalam dan luar negeri.'],
    ['Job Seeking Dynamics & Barriers', 'Dinamika & Hambatan Pencarian Kerja'],
    ['Survey results examining job search timelines, application frequencies, and primary employment barriers.', 'Hasil survei yang menelaah durasi pencarian kerja, frekuensi melamar, serta hambatan utama.'],
    ['Competency Assessment Matrix', 'Matriks Penilaian Kompetensi'],
    ['Comparative analysis matrix mapping university-acquired competencies against industry requirements.', 'Matriks analisis perbandingan antara kompetensi yang dikuasai lulusan dengan kebutuhan industri.'],
    ['Competency Gap Assessment & Ranking', 'Evaluasi & Peringkat Kesenjangan Kompetensi'],
    ['Ranked breakdown of core skills mastery led by Communication (4.66) and Personal Development (4.64).', 'Peringkat penguasaan keahlian inti yang dipimpin oleh Komunikasi (4,66) dan Pengembangan Diri (4,64).'],
    ['Executive Conclusions & Strategic Roadmap', 'Kesimpulan Eksekutif & Peta Jalan Strategis'],
    ['Final institutional summary and recommended strategic interventions delivered to university leadership.', 'Ringkasan institusional akhir dan rekomendasi strategis yang disampaikan kepada pimpinan universitas.'],
    ['Every Child Deserves to Be Free from Bullying (Asesmen Nasional 2022)', 'Setiap Anak Berhak Terbebas dari Bullying (Asesmen Nasional 2022)'],
    ['Cover slide of the 8-page data storytelling report analyzing elementary school (SD/MI) bullying safety scores across Indonesia.', 'Slide sampul laporan data storytelling 8 halaman yang menganalisis skor keamanan dari perundungan tingkat SD/MI di Indonesia.'],
    ['Slide 01 : Cover', 'Slide 01 : Sampul'],
    ['Slide 02 : Problem & Research Questions', 'Slide 02 : Masalah & Pertanyaan Riset'],
    ['Framing the urgency of anti-bullying data analysis and the three core research questions.', 'Merumuskan urgensi analisis data anti-perundungan dan tiga pertanyaan riset utama.'],
    ['Slide 03 : Dataset & Scoring Metric', 'Slide 03 : Dataset & Metrik Skor'],
    ['Definition of the 0-100 safety score in Rapor Publik Asesmen Nasional 2022.', 'Definisi skor keamanan 0–100 pada Rapor Publik Asesmen Nasional 2022.'],
    ['Slide 04 : National Safety Benchmark', 'Slide 04 : Tolok Ukur Keamanan Nasional'],
    ['National SD/MI anti-bullying average (66.6/100) compared against other school safety dimensions.', 'Rata-rata nasional anti-perundungan SD/MI (66,6/100) dibandingkan dimensi keamanan sekolah lainnya.'],
    ['Slide 05 : Vulnerability Comparison', 'Slide 05 : Perbandingan Kerentanan'],
    ['Comparing Public (67) vs Private (62) and City (70) vs Regency (66) safety scores.', 'Membandingkan skor keamanan Negeri (67) vs Swasta (62) serta Kota (70) vs Kabupaten (66).'],
    ['Slide 06 : Regional Scatter Distribution', 'Slide 06 : Sebaran Scatter Wilayah'],
    ['City and regency safety score distribution showing clusters between 50-75 and outliers.', 'Distribusi skor keamanan kota dan kabupaten yang berkumpul di rentang 50–75 beserta outlier-nya.'],
    ['Slide 07 : Key Influencer Analysis', 'Slide 07 : Analisis Faktor Pendorong'],
    ['Teacher guidance (+27 pts), academic expectations (+24 pts), anti-discrimination (+22 pts), and teacher confidence (+20 pts).', 'Bimbingan guru (+27 poin), ekspektasi akademik (+24 poin), anti-diskriminasi (+22 poin), dan kepercayaan diri guru (+20 poin).'],
    ['Slide 08 : Limitations & Closing', 'Slide 08 : Batasan & Penutup'],
    ['Methodological caveats, correlation vs causation boundaries, and closing takeaway.', 'Catatan metodologi, batasan korelasi vs sebab-akibat, dan kesimpulan penutup.'],
    ['Presentation of the interactive Tracer Study analytics dashboard, summarizing multi-faculty alumni employment distributions, waiting times, and institutional evaluation benchmarks.', 'Presentasi dashboard analitik Tracer Study interaktif yang merangkum distribusi pekerjaan alumni lintas fakultas, masa tunggu, dan tolok ukur evaluasi institusi.'],
    ['Executive reporting and strategic findings presentation of Tracer Study datasets delivered before university leadership and faculty deans.', 'Pemaparan laporan eksekutif dan temuan strategis dataset Tracer Study di hadapan pimpinan universitas dan dekan fakultas.'],
    ['Group documentation with operational and data specialist personnel during data milestone evaluation and quality control review.', 'Dokumentasi bersama tim operasional dan spesialis data saat rapat evaluasi capaian dan tinjauan kontrol kualitas.'],
    ['Career development seminar and graduate socialization on industry opportunities and institutional Tracer Study participation.', 'Seminar pengembangan karier dan sosialisasi lulusan mengenai peluang industri serta partisipasi Tracer Study institusional.'],
    ['Daily coordination and technical supervision of 10 data specialists in spreadsheet data cleaning, formula validation, and alumni verification.', 'Koordinasi harian dan supervisi teknis 10 spesialis data dalam pembersihan data spreadsheet, validasi formula, dan verifikasi alumni.'],
    ['HIMSI Leadership Documentation', 'Dokumentasi Kepemimpinan HIMSI'],
    ['Executive board meeting and organizational coordination session of HIMSI.', 'Rapat pengurus inti dan sesi koordinasi organisasi HIMSI.'],
    ['HIMSI Event Execution', 'Pelaksanaan Acara HIMSI'],
    ['On-ground operational management and committee execution during HIMSI events.', 'Manajemen operasional lapangan dan pelaksanaan kepanitiaan dalam acara HIMSI.'],
    ['Official HIMSI Logo', 'Logo Resmi HIMSI'],
    ['Official emblem of Himpunan Mahasiswa Sistem Informasi (HIMSI) UIN Jakarta.', 'Lambang resmi Himpunan Mahasiswa Sistem Informasi (HIMSI) UIN Jakarta.'],

    // Placeholders
    ['e.g. Sarah Jenkins', 'cth. Budi Santoso'],
    ['name@company.com', 'nama@perusahaan.com'],
    ['Tell me about your project, inquiry, or opportunity...', 'Ceritakan proyek, pertanyaan, atau peluang kerja sama Anda...'],
    ['Your name or organization', 'Nama atau instansi Anda'],
    ["Tell me about your dataset, timeline, role, or what you'd like to collaborate on...", 'Ceritakan dataset, jadwal, posisi, atau kolaborasi yang ingin Anda diskusikan...'],
  ]);

  // Exact normalized innerHTML dictionary for rich headings, paragraphs & list items
  const HTML_MAP = new Map([
    [
      'Turning raw data into <span class="serif-em">clarity,</span>',
      'Mengubah data mentah menjadi <span class="serif-em">kejelasan,</span>'
    ],
    [
      'Let’s get to know more about <span class="serif-em">me</span>',
      'Kenali lebih dekat tentang <span class="serif-em">saya</span>'
    ],
    [
      'I’m <span class="serif-em">Kafa Al Ganiyu</span>',
      'Saya <span class="serif-em">Kafa Al Ganiyu</span>'
    ],
    [
      'I can help you analyze a <span class="serif-em">project</span> like this',
      'Saya siap membantu menganalisis <span class="serif-em">proyek</span> seperti ini'
    ],
    [
      'Beyond the <span class="serif-em">data</span>',
      'Di balik <span class="serif-em">data</span>'
    ],
    [
      'Verified <span class="serif-em">Credentials</span>',
      'Sertifikat <span class="serif-em">Terverifikasi</span>'
    ],
    [
      '<span class="serif-em">Extra</span> detail to know better',
      'Detail <span class="serif-em">tambahan</span> untuk mengenal lebih baik'
    ],
    [
      'They call me <span class="serif-em">data-driven</span> for a reason',
      'Mengutamakan keputusan <span class="serif-em">berbasis data</span>'
    ],
    [
      'Let’s have a <span class="serif-em">talk</span>',
      'Mari <span class="serif-em">berdiskusi</span>'
    ],
    [
      'Send me a <span class="serif-em">message</span>',
      'Kirimkan <span class="serif-em">pesan</span>'
    ],
    [
      '“Confident enough to turn data into <span class="serif-em">Clarity.”</span>',
      '“Percaya diri mengubah data menjadi <span class="serif-em">Kejelasan.”</span>'
    ],
    [
      'Analytical <span class="serif-em">Toolkit</span>',
      'Perangkat <span class="serif-em">Analitik</span>'
    ],
    [
      'What would you like to discuss? <span class="req">*</span>',
      'Apa yang ingin Anda diskusikan? <span class="req">*</span>'
    ],
    [
      'Pick a day for a call <span class="opt">(optional)</span>',
      'Pilih hari untuk berdiskusi <span class="opt">(opsional)</span>'
    ],
    [
      '<strong>Multi-Source Data &amp; Regional Database:</strong> Collected and cleaned school records, community socioeconomic indicators, and territorial datasets down to every kecamatan and kelurahan into a centralized analytical database.',
      '<strong>Data Multi-Sumber &amp; Database Wilayah:</strong> Mengumpulkan dan merapikan data sekolah, indikator sosial ekonomi masyarakat, serta data wilayah hingga tingkat kecamatan dan kelurahan ke dalam database analitik terpusat.'
    ],
    [
      '<strong>SD &amp; SMP Survey &amp; Root-Cause Analysis:</strong> Prepared structured questionnaires for elementary (SD) and junior high (SMP) schools and analyzed school, household, and regional risk factors driving student dropout vulnerability.',
      '<strong>Survei SD/SMP &amp; Analisis Faktor Penyebab:</strong> Menyiapkan kuesioner terstruktur bagi sekolah SD dan SMP serta menganalisis faktor risiko sekolah, keluarga, dan wilayah penyebab kerentanan putus sekolah.'
    ],
    [
      '<strong>Risk Maps &amp; Policy Recommendations:</strong> Produced statistical tables, analytical charts, vulnerability risk maps, and a policy recommendation report so Dinas Pendidikan can target priority areas and at-risk children.',
      '<strong>Peta Rawan &amp; Rekomendasi Kebijakan:</strong> Menyajikan tabel statistik, grafik, peta wilayah rawan, dan laporan rekomendasi kebijakan agar Dinas Pendidikan dapat memprioritaskan wilayah dan anak rentan.'
    ],
    [
      '<strong>Structured Data Entry Pipelines:</strong> Inputting and organizing operational records into consistent, well-structured database schemas.',
      '<strong>Alur Entri Data Terstruktur:</strong> Menginput dan menata catatan operasional ke dalam skema basis data yang konsisten dan terstruktur.'
    ],
    [
      '<strong>Database Organization &amp; Validation:</strong> Maintaining clean directory hierarchies and verifying record completeness before downstream usage.',
      '<strong>Pengorganisasian &amp; Validasi Basis Data:</strong> Menjaga kerapian struktur direktori serta memverifikasi kelengkapan data sebelum digunakan lebih lanjut.'
    ],
    [
      '<strong>Remote Operational Administration:</strong> Coordinating asynchronously with distributed stakeholders to keep daily data operations reliable and up to date.',
      '<strong>Administrasi Operasional Jarak Jauh:</strong> Berkoordinasi secara asinkron dengan tim terkait agar operasional data harian tetap akurat dan mutakhir.'
    ],
    [
      '<strong>10-Staff &amp; 13-Faculty Coordination:</strong> Delegated daily quality quotas across 10 specialists and coordinated with deans, department heads, and vice rectors.',
      '<strong>Koordinasi 10 Staf &amp; 13 Fakultas:</strong> Mendistribusikan target kualitas harian ke 10 spesialis data serta berkoordinasi dengan dekan, ketua jurusan, dan wakil rektor.'
    ],
    [
      '<strong>Automated Spreadsheet Engineering:</strong> Built validation pipelines using QUERY, IMPORTRANGE, VLOOKUP, and IF/ISERROR across 15+ workflows to eliminate duplicates and standardize messy entries.',
      '<strong>Rekayasa Spreadsheet Otomatis:</strong> Membangun pipeline validasi dengan QUERY, IMPORTRANGE, VLOOKUP, dan IF/ISERROR di 15+ alur kerja untuk menghapus duplikat dan menstandardisasi data.'
    ],
    [
      '<strong>Executive Tracer Study Reporting:</strong> Mapped graduate employment waiting times and salary benchmarks into interactive dashboards and leadership slide decks.',
      '<strong>Pelaporan Eksekutif Tracer Study:</strong> Memetakan masa tunggu kerja dan tolok ukur gaji lulusan ke dalam dashboard interaktif serta dek presentasi pimpinan.'
    ],
    [
      'I am a <strong>Data Analyst</strong> and Information Systems undergraduate at <strong>UIN Syarif Hidayatullah Jakarta</strong>. Most recently, I worked as a <strong>Project-Based Data Analysis &amp; Statistics Specialist</strong> for the <strong>Dinas Pendidikan Kota Tangerang Selatan</strong> dropout risk mapping study, while managing remote data pipelines at <strong>Roote Trails</strong>.',
      'Saya adalah seorang <strong>Data Analyst</strong> dan mahasiswa Sistem Informasi di <strong>UIN Syarif Hidayatullah Jakarta</strong>. Terbaru, saya berperan sebagai <strong>Tenaga Ahli Data Analisis dan Statistika (Per-Project)</strong> pada kajian pemetaan risiko putus sekolah <strong>Dinas Pendidikan Kota Tangerang Selatan</strong>, sekaligus mengelola alur data jarak jauh di <strong>Roote Trails</strong>.'
    ],
    [
      'Previously, I led a 10-person data specialist team at the university Career Center (Pusat Karier) governing institutional alumni records across 13 faculties.',
      'Sebelumnya, saya memimpin tim berisi 10 spesialis data di Pusat Karier universitas untuk mengelola data alumni institusional lintas 13 fakultas.'
    ],
    [
      'I am a <strong>Data Analyst</strong> and Information Systems undergraduate at <strong>UIN Syarif Hidayatullah Jakarta</strong>, currently serving as a <strong>Project-Based Data Analysis &amp; Statistics Specialist</strong> for the <strong>Dinas Pendidikan Kota Tangerang Selatan</strong> dropout risk study and as a <strong>Data Entry &amp; Management Intern at Roote Trails</strong> (Remote, Yogyakarta). Previously, I led a 10-person data specialist team at the university Career Center (Pusat Karier) governing institutional records across 13 faculties.',
      'Saya adalah seorang <strong>Data Analyst</strong> sekaligus mahasiswa Sistem Informasi di <strong>UIN Syarif Hidayatullah Jakarta</strong>, yang saat ini berperan sebagai <strong>Tenaga Ahli Data Analisis dan Statistika (Per-Project)</strong> pada kajian risiko putus sekolah <strong>Dinas Pendidikan Kota Tangerang Selatan</strong> serta menjalani magang sebagai <strong>Data Entry &amp; Management Intern di Roote Trails</strong> (Jarak Jauh, Yogyakarta). Sebelumnya, saya memimpin tim berisi 10 spesialis data di Pusat Karier universitas untuk mengelola data institusional di 13 fakultas.'
    ],
    [
      'Equipped with <strong>Power BI, PostgreSQL, SQL, KNIME, Excel, Tableau, and Looker</strong>, I specialize in engineering clean ETL pipelines, validating high-volume datasets, and crafting executive dashboards that turn raw numbers into strategic decisions.',
      'Berbekal keahlian <strong>Power BI, PostgreSQL, SQL, KNIME, Excel, Tableau, dan Looker</strong>, saya berfokus membangun pipeline ETL yang bersih, memvalidasi dataset bervolume besar, serta merancang dashboard eksekutif yang mengubah data mentah menjadi keputusan strategis.'
    ],
    [
      'I engineered an interactive <strong>Microsoft Power BI</strong> dashboard utilizing the widely recognized <strong>Superstore Dataset from Kaggle</strong>. Through this project, I developed end-to-end data processing workflows using <strong>Power Query ETL</strong>, formulated custom calculated measures with <strong>DAX</strong>, and designed intuitive visual reporting to help stakeholders evaluate commercial performance.',
      'Saya merancang dashboard interaktif <strong>Microsoft Power BI</strong> menggunakan <strong>Superstore Dataset dari Kaggle</strong>. Dalam proyek ini, saya membangun alur pemrosesan data end-to-end memakai <strong>Power Query ETL</strong>, menyusun perhitungan kustom dengan <strong>DAX</strong>, serta merancang visualisasi intuitif untuk membantu evaluasi kinerja bisnis.'
    ],
    [
      'This project demonstrates converting raw retail transaction records into strategic business intelligence that supports executive decision-making, cost containment, and profit margin optimization.',
      'Proyek ini menunjukkan bagaimana data transaksi ritel mentah diubah menjadi intelijen bisnis strategis guna mendukung pengambilan keputusan, pengendalian biaya, dan optimalisasi margin laba.'
    ],
    [
      '<strong>1. Power Query ETL:</strong> Ingested raw transactional records, standardized datetime datatypes, resolved missing values, and created an optimized Star Schema dimensional model.',
      '<strong>1. Power Query ETL:</strong> Mengimpor data transaksi mentah, menstandardisasi tipe tanggal-waktu, menangani nilai kosong, dan menyusun model dimensional Star Schema yang optimal.'
    ],
    [
      '<strong>2. DAX Measure Engineering:</strong> Formulated calculated measures including Total Sales, Total Profit, Profit Margin %, Total Quantity, and Year-to-Date (YTD) comparisons.',
      '<strong>2. Rekayasa Formula DAX:</strong> Menyusun metrik terhitung meliputi Total Sales, Total Profit, Profit Margin %, Total Quantity, serta perbandingan Year-to-Date (YTD).'
    ],
    [
      '<strong>3. Dashboard Storytelling:</strong> Designed executive KPI summary cards, time-series line trends, dynamic category rankings, and interactive slicers for seamless cross-filtering.',
      '<strong>3. Visualisasi Dashboard:</strong> Merancang kartu ringkasan KPI eksekutif, grafik tren waktu, peringkat kategori dinamis, serta slicer interaktif untuk penyaringan silang.'
    ],
    [
      'The global music streaming ecosystem generates billions of listening events daily. For this project, I engineered an end-to-end analytics workflow using the <strong>Spotify Artist Streaming Analytics Dataset (2015-2025)</strong> from Kaggle. The raw data consisted of over 24 individual monthly transaction files spanning late 2023 through late 2025, each requiring systematic data cleaning, standardization, and schema alignment.',
      'Ekosistem streaming musik global menghasilkan miliaran aktivitas pemutaran lagu setiap hari. Pada proyek ini, saya membangun alur analitik end-to-end menggunakan <strong>Spotify Artist Streaming Analytics Dataset (2015–2025)</strong> dari Kaggle. Data mentah terdiri atas lebih dari 24 file transaksi bulanan (akhir 2023 hingga akhir 2025) yang membutuhkan pembersihan sistematis, standardisasi, dan penyelarasan skema.'
    ],
    [
      'Rather than loading unorganized CSV files directly into visualization tools, I established a robust <strong>PostgreSQL 18</strong> relational database via <strong>pgAdmin 4</strong>. In PostgreSQL, I executed data validation, handled duplicates, built performant aggregation queries, and extracted multi-dimensional metrics. Finally, I connected Power BI directly to PostgreSQL to deliver an executive-grade, dark-themed business intelligence dashboard tailored for music industry stakeholders and artist managers.',
      'Alih-alih memasukkan file CSV mentah langsung ke alat visualisasi, saya membangun basis data relasional <strong>PostgreSQL 18</strong> melalui <strong>pgAdmin 4</strong>. Di PostgreSQL, saya melakukan validasi data, menangani duplikasi, menulis query agregasi yang cepat, dan mengekstrak metrik multi-dimensi sebelum menghubungkannya langsung ke Power BI untuk menyajikan dashboard eksekutif bertema gelap.'
    ],
    [
      '<strong>1. Multi-Batch Data Preparation:</strong> Ingested 24+ monthly datasets, standardized datetime headers, validated numeric stream counts, and constructed unified master tables.',
      '<strong>1. Persiapan Data Multi-Batch:</strong> Menggabungkan 24+ dataset bulanan, menstandardisasi kolom tanggal, memvalidasi jumlah stream numerik, dan membentuk tabel master terpadu.'
    ],
    [
      '<strong>2. PostgreSQL Database Querying &amp; Optimization:</strong> Wrote structured SQL queries in PostgreSQL 18 for high-speed grouping, aggregations, and ranking:',
      '<strong>2. Query &amp; Optimasi PostgreSQL:</strong> Menulis query SQL terstruktur di PostgreSQL 18 untuk pengelompokan cepat, agregasi, dan pemeringkatan:'
    ],
    [
      'The <strong>Tracer Study UIN Syarif Hidayatullah Jakarta</strong> is the flagship institutional research initiative conducted by the university\'s <strong>Career Center (Pusat Karier)</strong> to track the transition of university alumni from higher education into the professional labor market. As the <strong>Leader of Data Specialist</strong>, I led a specialized team of 10 data specialists responsible for end-to-end data acquisition, formula validation, quality control, demographic segmentation, and executive reporting across <strong>13 faculties</strong>.',
      '<strong>Tracer Study UIN Syarif Hidayatullah Jakarta</strong> adalah riset institusional utama yang dilaksanakan oleh <strong>Pusat Karier (Career Center)</strong> universitas untuk melacak transisi alumni dari bangku kuliah ke dunia kerja. Sebagai <strong>Leader of Data Specialist</strong>, saya memimpin tim berisi 10 spesialis data yang bertanggung jawab atas akuisisi data, validasi formula, kontrol kualitas, segmentasi demografis, dan pelaporan eksekutif di <strong>13 fakultas</strong>.'
    ],
    [
      'Covering four consecutive graduation cohorts (Wisuda 135 through Wisuda 138) with a total population of <strong>7,530 graduates</strong>, our survey yielded <strong>3,862 verified respondents</strong>—achieving an exceptional <strong>51.25% response rate</strong>. The resulting findings serve as critical benchmarks for national accreditation (BAN-PT), curriculum development, international university rankings, and strategic policy formulation by the university rectorate.',
      'Mencakup empat angkatan wisuda berturut-turut (Wisuda 135 hingga 138) dengan populasi total <strong>7.530 lulusan</strong>, survei ini menjaring <strong>3.862 responden terverifikasi</strong>—mencapai <strong>tingkat respons 51,25%</strong>. Temuan yang dihasilkan menjadi tolok ukur penting bagi akreditasi nasional (BAN-PT), pengembangan kurikulum, pemeringkatan universitas internasional, serta kebijakan strategis rektorat.'
    ],
    [
      '<strong>Target Population:</strong> 7,530 alumni from Graduation Cohorts 135, 136, 137, and 138.',
      '<strong>Populasi Target:</strong> 7.530 alumni dari Angkatan Wisuda 135, 136, 137, dan 138.'
    ],
    [
      '<strong>Verified Sample:</strong> 3,862 completed survey responses (51.25% statistical representation).',
      '<strong>Sampel Terverifikasi:</strong> 3.862 respons survei lengkap (keterwakilan statistik 51,25%).'
    ],
    [
      '<strong>Institutional Governance:</strong> Coordinating pipelines across 13 distinct academic faculties and postgraduate programs.',
      '<strong>Tata Kelola Institusi:</strong> Mengoordinasikan alur data lintas 13 fakultas akademik serta program pascasarjana.'
    ],
    [
      '<strong>Executive Audience:</strong> Delivered directly to the University Rector, Vice Rectors, Faculty Deans, and Study Program Directors.',
      '<strong>Audiens Eksekutif:</strong> Disampaikan langsung kepada Rektor, Wakil Rektor, Dekan Fakultas, dan Ketua Program Studi.'
    ],
    [
      '94.0% of working graduates secured their roles within 6 months. Notably, <strong>52.7% secured employment prior to graduation</strong>, while 41.3% transitioned within 1 to 6 months.',
      '94,0% lulusan yang bekerja mendapatkan pekerjaan dalam waktu 6 bulan. Sebanyak <strong>52,7% sudah bekerja sebelum wisuda</strong>, sementara 41,3% terserap dalam 1 hingga 6 bulan.'
    ],
    [
      'A cornerstone of the Tracer Study is assessing curriculum effectiveness by evaluating the <strong>gap between competencies mastered at graduation versus competencies demanded in the workplace</strong>. Alumni rated their proficiency across 10 vital domains on a standardized Likert scale:',
      'Pilar utama Tracer Study adalah menilai efektivitas kurikulum melalui evaluasi <strong>kesenjangan antara kompetensi yang dikuasai saat lulus dengan kompetensi yang dibutuhkan dunia kerja</strong>. Alumni menilai 10 domain utama menggunakan skala Likert terstandar:'
    ],
    [
      'The analysis revealed highest graduate mastery in <strong>Communication Skills (mean 4.66 / 5.00)</strong> and <strong>Self-Development &amp; Adaptability (mean 4.64 / 5.00)</strong>, followed closely by <strong>Teamwork (4.60)</strong> and <strong>Work Ethics (4.58)</strong>. Conversely, the largest competency gaps requiring curriculum reinforcement were identified in <strong>Foreign Language Fluency (English)</strong> and <strong>Specialized Information Technology &amp; Technical Tools</strong>.',
      'Analisis menunjukkan penguasaan tertinggi pada <strong>Kemampuan Komunikasi (rata-rata 4,66 / 5,00)</strong> dan <strong>Pengembangan Diri &amp; Adaptabilitas (4,64 / 5,00)</strong>, diikuti <strong>Kerja Sama Tim (4,60)</strong> dan <strong>Etika Kerja (4,58)</strong>. Sebaliknya, kesenjangan terbesar yang perlu diperkuat dalam kurikulum adalah <strong>Bahasa Asing (Inggris)</strong> serta <strong>Penguasaan TI &amp; Perangkat Teknis Khusus</strong>.'
    ],
    [
      'These quantitative insights provided actionable empirical evidence for faculty deans to update course syllabi, embed industry certification requirements, and expand technical training modules.',
      'Temuan kuantitatif ini menjadi bukti empiris bagi para dekan fakultas untuk memperbarui silabus mata kuliah, mengintegrasikan sertifikasi industri, dan memperluas modul pelatihan teknis.'
    ],
    [
      '<strong>1. Automated Spreadsheet Validation:</strong> Engineered centralized Google Sheets and Microsoft Excel systems utilizing <code>QUERY</code>, <code>IMPORTRANGE</code>, <code>VLOOKUP</code>, <code>INDEX/MATCH</code>, and automated data-type validation rules.',
      '<strong>1. Validasi Spreadsheet Otomatis:</strong> Membangun sistem terpusat di Google Sheets dan Microsoft Excel menggunakan <code>QUERY</code>, <code>IMPORTRANGE</code>, <code>VLOOKUP</code>, <code>INDEX/MATCH</code>, serta aturan validasi tipe data otomatis.'
    ],
    [
      '<strong>2. Sanitization of Free-Text Fields:</strong> Standardized messy textual responses—such as unformatted salary inputs, varied company naming conventions, and ambiguous job titles—into standardized analytical categories.',
      '<strong>2. Pembersihan Kolom Teks Bebas:</strong> Menstandardisasi jawaban teks tidak rapi—seperti format nominal gaji, variasi penulisan nama perusahaan, dan jabatan yang beragam—ke dalam kategori analitik terstandar.'
    ],
    [
      '<strong>3. Deduplication &amp; Integrity Controls:</strong> Filtered duplicate student ID (NIM) submissions, resolved missing data through targeted follow-ups, and instituted conditional formatting verification protocols for our 10-person specialist team.',
      '<strong>3. Deduplikasi &amp; Kontrol Integritas:</strong> Menyaring entri NIM ganda, melengkapi data kosong melalui tindak lanjut terarah, serta menerapkan protokol verifikasi conditional formatting bagi tim 10 spesialis.'
    ],
    [
      'Schools should be safe spaces for children to learn and grow, yet bullying strips away that sense of security. Using the <strong>Rapor Publik Asesmen Nasional 2022 (Peserta Didik — SD/MI Sederajat)</strong> dataset, this analysis moves beyond isolated headlines to examine the nationwide picture of bullying across Indonesian elementary schools.',
      'Sekolah seharusnya menjadi ruang aman bagi anak untuk belajar dan tumbuh, namun perundungan merampas rasa aman tersebut. Menggunakan dataset <strong>Rapor Publik Asesmen Nasional 2022 (Peserta Didik — SD/MI Sederajat)</strong>, analisis ini memotret kondisi perundungan di sekolah dasar Indonesia secara menyeluruh.'
    ],
    [
      'The study addresses three core questions: <strong>(1)</strong> How prevalent is bullying across Indonesian SD/MI schools? <strong>(2)</strong> Which student groups and geographic regions are more vulnerable? <strong>(3)</strong> Which school and teacher factors correlate most strongly with safer learning environments?',
      'Studi ini menjawab tiga pertanyaan utama: <strong>(1)</strong> Seberapa luas tingkat perundungan di jenjang SD/MI Indonesia? <strong>(2)</strong> Kelompok siswa dan wilayah mana yang lebih rentan? <strong>(3)</strong> Faktor sekolah dan guru apa yang paling kuat berkorelasi dengan lingkungan belajar yang aman?'
    ]
  ]);

  const origHtmlMap = new WeakMap();
  const origTextNodeMap = new WeakMap();
  const origPlaceholderMap = new WeakMap();
  let origDocTitle = document.title;
  let currentLang = 'en';

  try {
    const qLang = new URLSearchParams(window.location.search).get('lang');
    if (qLang === 'id' || qLang === 'en') {
      currentLang = qLang;
    } else {
      const saved = localStorage.getItem('kafa_lang');
      if (saved === 'id' || saved === 'en') currentLang = saved;
    }
  } catch (_) {}

  function translatePlain(str, lang) {
    if (lang !== 'id') return str;
    const key = norm(str);
    return TEXT_MAP.get(key) || str;
  }

  function applyHtmlElements(lang) {
    // 1. Rich HTML headings, paragraphs, list items, and quotes
    document.querySelectorAll('h1, h2, h3, p, li, blockquote').forEach(el => {
      if (el.closest('script, style')) return;
      if (!origHtmlMap.has(el)) origHtmlMap.set(el, el.innerHTML);
      const orig = origHtmlMap.get(el);
      if (lang === 'en') {
        el.innerHTML = orig;
        delete el.dataset.i18nBlock;
        return;
      }
      const key = norm(orig);
      if (HTML_MAP.has(key)) {
        el.innerHTML = HTML_MAP.get(key);
        el.dataset.i18nBlock = '1';
      } else {
        const plainKey = norm(el.textContent);
        if (TEXT_MAP.has(plainKey)) {
          const icon = el.querySelector('svg');
          if (icon) {
            const clone = icon.cloneNode(true);
            el.textContent = ' ' + TEXT_MAP.get(plainKey);
            el.prepend(clone);
          } else {
            el.textContent = TEXT_MAP.get(plainKey);
          }
          el.dataset.i18nBlock = '1';
        }
      }
    });

    // 2. Walk text nodes in rest of body (excluding code boxes & lang/mute toggles)
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let n;
    while ((n = walker.nextNode())) {
      const parent = n.parentElement;
      if (!parent) continue;
      if (parent.closest('script, style, .sql-code-box, #langToggle')) continue;
      if (parent.closest('[data-i18n-block="1"]')) continue;
      if (!n.nodeValue || !n.nodeValue.trim()) continue;
      nodes.push(n);
    }

    nodes.forEach(node => {
      if (!origTextNodeMap.has(node)) origTextNodeMap.set(node, node.nodeValue);
      const origVal = origTextNodeMap.get(node);
      if (lang === 'en') {
        node.nodeValue = origVal;
      } else {
        const key = norm(origVal);
        if (TEXT_MAP.has(key)) {
          const lead = origVal.match(/^\s*/)[0];
          const trail = origVal.match(/\s*$/)[0];
          node.nodeValue = lead + TEXT_MAP.get(key) + trail;
        }
      }
    });

    // 3. Placeholders
    document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(el => {
      if (!origPlaceholderMap.has(el)) origPlaceholderMap.set(el, el.getAttribute('placeholder'));
      const orig = origPlaceholderMap.get(el);
      el.setAttribute('placeholder', lang === 'id' ? translatePlain(orig, 'id') : orig);
    });

    // 4. Document title
    document.title = lang === 'id' ? translatePlain(origDocTitle, 'id') : origDocTitle;

    // 5. Menu preview line on index.html
    const activeMenu = document.querySelector('.arcade-menu-link.active');
    const previewEl = document.getElementById('menuPreviewText');
    if (activeMenu && previewEl && activeMenu.dataset.preview) {
      previewEl.textContent = translatePlain(activeMenu.dataset.preview, lang);
    }

    // 6. <html lang="...">
    document.documentElement.lang = lang;
  }

  function syncLangButton() {
    const btn = document.getElementById('langToggle');
    if (!btn) return;
    btn.classList.toggle('is-id', currentLang === 'id');
    btn.setAttribute('aria-pressed', String(currentLang === 'id'));
    btn.setAttribute('title', currentLang === 'id' ? 'Switch to English' : 'Terjemahkan ke Bahasa Indonesia');
    btn.innerHTML =
      '<span class="lang-opt ' + (currentLang === 'en' ? 'active' : '') + '">EN</span>' +
      '<span class="lang-sep">/</span>' +
      '<span class="lang-opt ' + (currentLang === 'id' ? 'active' : '') + '">ID</span>';
  }

  function setLanguage(lang) {
    currentLang = lang === 'id' ? 'id' : 'en';
    try { localStorage.setItem('kafa_lang', currentLang); } catch (_) {}
    applyHtmlElements(currentLang);
    syncLangButton();
    window.dispatchEvent(new CustomEvent('kafa:langchange', { detail: { lang: currentLang } }));
  }

  window.kafaI18n = {
    getLang: () => currentLang,
    setLang: setLanguage,
    t: (str) => translatePlain(str, currentLang)
  };

  // Wire toggle button via event delegation (resilient across DOM updates)
  document.addEventListener('click', (e) => {
    const btn = e.target.closest && e.target.closest('#langToggle');
    if (!btn) return;
    e.preventDefault();
    setLanguage(currentLang === 'en' ? 'id' : 'en');
  });

  // Apply on load (including saved Indonesian preference across subpages)
  if (currentLang === 'id') {
    applyHtmlElements('id');
  }
  syncLangButton();
})();
