export interface BootCombo {
  mode: string;
  keys: string;
  steps: string;
  note?: string;
}

export interface DialerCode {
  code: string;
  label: string;
  description: string;
  note?: string;
}

export interface BrandTool {
  id: string;
  name: string;
  tagline: string;
  bootCombos: BootCombo[];
  dialerCodes: DialerCode[];
}

export interface ChecklistGroup {
  id: string;
  title: string;
  subtitle: string;
  items: {
    id: string;
    label: string;
    detail?: string;
  }[];
}

export interface RecommendedGear {
  id: string;
  name: string;
  category: string;
  useCase: string;
  specs: string[];
  platform?: string;
  url?: string;
}

export const BRAND_TOOLS: BrandTool[] = [
  {
    id: 'xiaomi',
    name: 'Xiaomi / Redmi / POCO',
    tagline: 'MIUI & HyperOS',
    bootCombos: [
      {
        mode: 'Recovery Mode',
        keys: 'Power + Volume Atas',
        steps: 'Matikan HP, tekan dan tahan kedua tombol hingga logo muncul, lalu lepas tombol Power sambil tetap menahan Volume Atas.',
        note: 'Pada menu Recovery, navigasi memakai tombol Volume dan konfirmasi memakai tombol Power.',
      },
      {
        mode: 'Fastboot Mode',
        keys: 'Power + Volume Bawah',
        steps: 'Matikan HP, lalu tekan dan tahan kedua tombol hingga layar menampilkan teks atau logo Fastboot.',
        note: 'Untuk keluar jika tidak sengaja masuk, tahan tombol Power kurang lebih 10–15 detik sampai perangkat restart.',
      },
    ],
    dialerCodes: [
      {
        code: '*#*#6484#*#*',
        label: 'Menu CIT (Tes Hardware)',
        description: 'Mengecek layar sentuh, LCD, sensor proximity, speaker, mikrofon, dan kamera.',
        note: 'Alternatif pada beberapa seri lama: *#*#64663#*#* atau ketuk Versi Kernel beberapa kali di Tentang Telepon.',
      },
      {
        code: '*#*#4636#*#*',
        label: 'Info Perangkat & Jaringan',
        description: 'Melihat detail informasi ponsel, sinyal, serta statistik penggunaan.',
        note: 'Sebagian versi ROM dapat membatasi opsi tertentu.',
      },
      {
        code: '*#06#',
        label: 'Cek IMEI',
        description: 'Menampilkan nomor IMEI 1, IMEI 2, atau serial perangkat.',
      },
    ],
  },
  {
    id: 'samsung',
    name: 'Samsung',
    tagline: 'One UI & Android',
    bootCombos: [
      {
        mode: 'Recovery Mode',
        keys: 'Power + Volume Atas (+ Kabel USB)',
        steps: 'Matikan HP, hubungkan kabel USB ke PC/laptop pada seri terbaru, lalu tahan Power dan Volume Atas sampai menu Recovery tampil.',
        note: 'Pada seri lama yang masih memakai tombol Home fisik, kombinasinya umumnya Power + Home + Volume Atas.',
      },
      {
        mode: 'Download Mode (Odin)',
        keys: 'Volume Atas + Volume Bawah + Kabel USB',
        steps: 'Matikan HP, tahan kedua tombol Volume bersamaan sambil mencolokkan kabel USB yang terhubung ke PC/laptop, lalu lanjutkan dengan Volume Atas saat muncul layar peringatan.',
        note: 'Pada seri lama ber-tombol Home fisik, gunakan Power + Home + Volume Bawah.',
      },
    ],
    dialerCodes: [
      {
        code: '*#0*#',
        label: 'Diagnostic Hardware Menu',
        description: 'Uji piksel layar (Merah/Hijau/Biru), sensitivitas sentuh, getar, sensor, dan speaker.',
        note: 'Jika tidak terbuka di seri baru, periksa fitur Auto Blocker pada pengaturan keamanan.',
      },
      {
        code: '*#1234#',
        label: 'Cek Versi Firmware (AP/CP/CSC)',
        description: 'Memeriksa informasi kode region (CSC) dan versi perangkat lunak.',
      },
      {
        code: '*#06#',
        label: 'Cek IMEI',
        description: 'Menampilkan nomor IMEI dan nomor seri perangkat.',
      },
    ],
  },
  {
    id: 'oppo',
    name: 'OPPO',
    tagline: 'ColorOS',
    bootCombos: [
      {
        mode: 'Recovery Mode',
        keys: 'Power + Volume Bawah',
        steps: 'Matikan HP, tekan dan tahan kedua tombol sampai logo muncul, lalu lepas Power sambil tetap menahan Volume Bawah.',
        note: 'Di menu Recovery ColorOS, layar sentuh biasanya dapat dipakai untuk memilih bahasa dan menu.',
      },
      {
        mode: 'Catatan Fastboot',
        keys: 'Dibatasi di mayoritas unit ritel',
        steps: 'Sebagian besar unit ritel OPPO tidak membuka mode Fastboot standar bagi pengguna umum.',
        note: 'Perbaikan tingkat lanjut umumnya melalui Recovery Mode atau perangkat lunak servis resmi/teknisi sesuai seri chipset.',
      },
    ],
    dialerCodes: [
      {
        code: '*#899#',
        label: 'Engineer Mode / AfterSale',
        description: 'Menu diagnostik manual untuk uji layar, audio, sensor, pengisian daya, dan info versi.',
        note: 'Hanya gunakan menu tes (Manual Test); hindari mengubah kalibrasi jika tidak diperlukan.',
      },
      {
        code: '*#6776#',
        label: 'Versi Software Lengkap',
        description: 'Menampilkan detail versi Android, ColorOS, dan build perangkat.',
      },
      {
        code: '*#06#',
        label: 'Cek IMEI',
        description: 'Menampilkan nomor IMEI perangkat.',
      },
    ],
  },
  {
    id: 'realme',
    name: 'Realme',
    tagline: 'Realme UI',
    bootCombos: [
      {
        mode: 'Recovery Mode',
        keys: 'Power + Volume Bawah',
        steps: 'Matikan HP, tekan dan tahan kedua tombol sampai muncul pilihan bahasa atau menu Recovery Mode.',
      },
      {
        mode: 'Fastboot / Restart Paksa',
        keys: 'Power + Volume Atas (Tahan 10–15 detik)',
        steps: 'Jika perangkat hang, tahan Power + Volume Atas untuk restart paksa. Akses Fastboot berbeda tergantung seri dan jenis chipset.',
        note: 'Pastikan memeriksa spesifikasi model (MediaTek / Snapdragon / Unisoc) sebelum melakukan flashing.',
      },
    ],
    dialerCodes: [
      {
        code: '*#899#',
        label: 'Engineer Mode / Tes Manual',
        description: 'Pengujian LCD, layar sentuh, kamera, getar, mikrofon, dan konektivitas.',
      },
      {
        code: '*#6776#',
        label: 'Versi Software',
        description: 'Menampilkan detail build firmware dan versi Realme UI.',
      },
      {
        code: '*#06#',
        label: 'Cek IMEI',
        description: 'Menampilkan nomor IMEI perangkat.',
      },
    ],
  },
  {
    id: 'vivo',
    name: 'vivo',
    tagline: 'Funtouch OS',
    bootCombos: [
      {
        mode: 'Fastboot Mode',
        keys: 'Power + Volume Atas',
        steps: 'Matikan HP, tekan dan tahan kedua tombol bersamaan hingga tampil menu Fastboot.',
        note: 'Navigasi menu menggunakan tombol Volume dan tekan tombol Power untuk memilih opsi.',
      },
      {
        mode: 'Recovery Mode',
        keys: 'Lewat menu Fastboot',
        steps: 'Masuk terlebih dahulu ke mode Fastboot (Power + Volume Atas), lalu pilih baris Recovery Mode menggunakan tombol Power.',
      },
    ],
    dialerCodes: [
      {
        code: '*#*#4636#*#*',
        label: 'Info Perangkat & Jaringan',
        description: 'Mengecek informasi jaringan, statistik, dan status koneksi dasar.',
        note: 'Pada sebagian seri vivo lama juga dikenal kode *#*#4838#*#*.',
      },
      {
        code: '*#558#',
        label: 'Engineering Test (Seri Tertentu)',
        description: 'Menu pengecekan hardware yang tersedia pada sebagian model vivo.',
        note: 'Dapat tidak aktif pada versi Funtouch OS terbaru.',
      },
      {
        code: '*#06#',
        label: 'Cek IMEI',
        description: 'Menampilkan nomor IMEI perangkat.',
      },
    ],
  },
];

export const REINSTALL_CHECKLIST: ChecklistGroup[] = [
  {
    id: 'sebelum',
    title: 'Sebelum Instal Ulang Windows',
    subtitle: 'Wajib dicek agar data penting dan lisensi tetap aman',
    items: [
      {
        id: 'backup-data',
        label: 'Backup folder penting di drive C',
        detail: 'Pindahkan file dari Desktop, Documents, Downloads, Pictures, serta data browser (bookmark/sandi).',
      },
      {
        id: 'cek-bitlocker',
        label: 'Cek status BitLocker & akun Microsoft',
        detail: 'Pastikan Recovery Key tersimpan atau matikan enkripsi sementara bila diperlukan sebelum memodifikasi partisi.',
      },
      {
        id: 'siapkan-usb',
        label: 'Siapkan flashdisk bootable yang sesuai (GPT/UEFI atau MBR)',
        detail: 'Sesuaikan skema partisi Rufus dengan mode BIOS laptop (Legacy atau UEFI) agar USB terbaca saat booting.',
      },
      {
        id: 'driver-cadangan',
        label: 'Simpan driver Wi-Fi / LAN cadangan di flashdisk',
        detail: 'Sangat membantu bila setelah instal ulang perangkat belum langsung terhubung ke internet.',
      },
      {
        id: 'charger-terpasang',
        label: 'Pastikan daya laptop terisi dan charger terpasang',
        detail: 'Mencegah laptop mati mendadak di tengah proses pemformatan partisi atau penyalinan sistem.',
      },
    ],
  },
  {
    id: 'sesudah',
    title: 'Sesudah Instal Ulang Windows',
    subtitle: 'Daftar pengecekan standar sebelum laptop diserahkan',
    items: [
      {
        id: 'driver-utama',
        label: 'Install driver utama (Chipset, VGA, Wi-Fi/LAN, Audio)',
        detail: 'Gunakan situs resmi vendor, Windows Update, atau utilitas pencari driver seperti 3DP Chip.',
      },
      {
        id: 'cek-device-manager',
        label: 'Periksa Device Manager',
        detail: 'Pastikan tidak ada perangkat penting dengan tanda seru kuning.',
      },
      {
        id: 'windows-update',
        label: 'Jalankan Windows Update dan cek status aktivasi',
        detail: 'Pastikan patch keamanan dasar terpasang dan lisensi terdeteksi normal.',
      },
      {
        id: 'aplikasi-dasar',
        label: 'Pasang aplikasi esensial',
        detail: 'Browser, PDF reader, aplikasi ekstraksi arsip (7-Zip/WinRAR), dan paket office sesuai kebutuhan.',
      },
      {
        id: 'tes-hardware',
        label: 'Uji fungsi dasar perangkat',
        detail: 'Tes keyboard, touchpad, kamera, mikrofon, speaker, Wi-Fi, port USB, dan pengisian daya baterai.',
      },
    ],
  },
];

/**
 * Isi properti `url` dengan link afiliasi resmi (format https://...) dan `platform`
 * (misalnya 'Shopee' atau 'Tokopedia') begitu akun afiliasi sudah siap.
 */
export const RECOMMENDED_GEAR: RecommendedGear[] = [
  {
    id: 'flashdisk-bootable',
    name: 'Flashdisk USB 3.0 / 3.2 (16–32 GB)',
    category: 'Instal Ulang',
    useCase:
      'Untuk membuat media bootable installer Windows lewat Rufus dan menyimpan driver cadangan.',
    specs: [
      'Minimal USB 3.0 agar penyalinan ISO dan instalasi lebih cepat',
      'Kapasitas 32 GB ideal untuk ISO Windows plus folder driver Wi-Fi/LAN',
      'Pilih garansi resmi untuk mencegah error baca di tengah instalasi',
    ],
      platform: 'Shopee',
      url: 'https://s.shopee.co.id/2BHOe0dNEi',
  },
  {
    id: 'kabel-data-stabil',
    name: 'Kabel Data USB-C / Micro-USB Stabil',
    category: 'Software HP',
    useCase:
      'Menghubungkan HP ke PC/laptop saat Download Mode Samsung, Fastboot, atau backup file.',
    specs: [
      'Wajib mendukung transfer data (bukan kabel charge only)',
      'Konektor rapat dan tidak longgar agar koneksi tidak terputus mendadak',
      'Panjang ideal 1–1,2 meter supaya rapi di meja kerja',
    ],
       platform: 'Shopee',
       url: 'https://s.shopee.co.id/1Cu4kOq3T',
  },
  {
    id: 'enclosure-ssd',
    name: 'SSD Eksternal / Enclosure HDD-SSD USB 3.0',
    category: 'Backup Data',
    useCase:
      'Media cadangan sementara untuk mengamankan folder Desktop, Documents, dan Downloads sebelum format drive C.',
    specs: [
      'Antarmuka USB 3.0 / Type-C agar waktu backup file besar tetap singkat',
      'Enclosure praktis bila sudah punya SSD/HDD SATA 2,5 inci bekas',
      'Mudah dibawa dan bisa dipakai berulang kali',
    ],
      platform: 'Shopee',
      url: 'https://s.shopee.co.id/80FBbby6zL',
  },
  {
    id: 'obeng-presisi',
    name: 'Set Obeng Presisi & Opening Tool',
    category: 'Pengecekan Ringan',
    useCase:
      'Membantu membuka penutup casing laptop atau pengecekan ringan konektor saat dibutuhkan.',
    specs: [
      'Lengkapi mata obeng dasar (Philips PH0/PH00, minus kecil, dan Torx)',
      'Ujung bermagnet ringan agar sekrup kecil tidak mudah hilang',
      'Sertakan pry tool plastik agar tidak menggores bodi perangkat',
    ],
      platform: 'Shopee',
      url: 'https://s.shopee.co.id/8fUsOzn8PC',
  },
];