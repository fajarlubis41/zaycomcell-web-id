export type ProjectCategory = 'semua' | 'web-profil' | 'operasional' | 'aplikasi';

export type ProjectStatus = 'live' | 'arsip' | 'privat';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'semua'>;
  categoryLabel: string;
  status: ProjectStatus;
  statusLabel: string;
  featured: boolean;
  year: string;
  image?: string;
  imageAlt: string;
  summary: string;
  problemSolved: string;
  solution: string;
  stack: string[];
  liveUrl?: string;
  waTopic: string;
}

/**
 * Ganti dengan nomor WhatsApp bisnis Zaycomcell (format internasional tanpa + atau spasi).
 * Contoh: '6281234567890'
 */
export const WHATSAPP_NUMBER = '6289521500421';

export const PROJECT_CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'operasional', label: 'Operasional' },
  { id: 'web-profil', label: 'Web Profil' },
  { id: 'aplikasi', label: 'Aplikasi Kasir' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cek-servis',
    title: 'Sistem Cek Servis Mandiri',
    category: 'operasional',
    categoryLabel: 'Operasional',
    status: 'live',
    statusLabel: 'Live',
    featured: true,
    year: '2026',
    image: '/images/cek-servis.webp',
    imageAlt: 'Tampilan halaman Cek Servis Zaycomcell berbasis Google Sheets',
    summary:
      'Halaman pelacakan status servis HP dan laptop secara mandiri menggunakan nomor resi, terhubung ke Google Sheets dan WhatsApp.',
    problemSolved:
      'Pelanggan sering menanyakan progres pengerjaan lewat chat berulang kali, sementara admin harus membuka catatan manual.',
    solution:
      'Menghubungkan form pencarian ringan di Astro ke data Google Sheets sehingga pelanggan bisa memantau status langsung dan lanjut chat WA jika diperlukan.',
    stack: ['Astro', 'Google Sheets', 'WhatsApp API', 'Cloudflare'],
    liveUrl: 'https://zaycomcell.com/cek-servis/',
    waTopic: 'Sistem Cek Servis berbasis Google Sheets seperti di zaycomcell.com',
  },
  {
    id: 'keris-pusaka-institute',
    title: 'Keris Pusaka Institute',
    category: 'web-profil',
    categoryLabel: 'Web Profil',
    status: 'live',
    statusLabel: 'Live',
    featured: true,
    year: '2026',
    image: '/images/keris-pusaka.webp',
    imageAlt: 'Tampilan website organisasi Pencak Silat Keris Pusaka Institute',
    summary:
      'Website profil organisasi pencak silat lengkap dengan galeri album, direktori unit latihan, rekap prestasi atlet, dan artikel ramah SEO.',
    problemSolved:
      'Informasi pendaftaran, unit latihan, dan dokumentasi prestasi atlet sebelumnya tersebar dan sulit ditemukan lewat mesin pencari.',
    solution:
      'Membangun situs statis super ringan berbasis Astro dengan struktur halaman rapi, data atlet terkelola, serta kesiapan indeks Google Search Console.',
    stack: ['Astro', 'TypeScript', 'GitHub', 'Cloudflare Pages'],
    liveUrl: 'https://kerispusakainstitute.com/',
    waTopic: 'Website profil organisasi atau komunitas dengan galeri & artikel SEO',
  },
  {
    id: 'masjid-jamik-al-muharram',
    title: 'Masjid Jamik Al-Muharram',
    category: 'web-profil',
    categoryLabel: 'Web Profil',
    status: 'live',
    statusLabel: 'Live',
    featured: true,
    year: '2026',
    image: '/images/masjid-jamik.webp',
    imageAlt: 'Tampilan website Masjid Jamik Al-Muharram dengan jadwal salat dan kas',
    summary:
      'Portal informasi publik masjid yang memadukan jadwal salat harian dengan ringkasan kas transparan langsung dari Google Sheets.',
    problemSolved:
      'Pengurus perlu sarana publikasi laporan kas dan jadwal ibadah yang mudah diperbarui tanpa harus memahami coding atau panel hosting.',
    solution:
      'Memisahkan input data pengurus di Google Sheets dan menampilkannya otomatis pada antarmuka web yang ringan dan ramah layar HP.',
    stack: ['Astro', 'Google Sheets', 'Cloudflare'],
    liveUrl: 'https://masjidjamikalmuharram.com/',
    waTopic: 'Website masjid / lembaga dengan ringkasan kas dari Google Sheets',
  },
  {
    id: 'kasir-pro-v3',
    title: 'Kasir-Pro V3 (GUI)',
    category: 'aplikasi',
    categoryLabel: 'Aplikasi Kasir',
    status: 'arsip',
    statusLabel: 'Arsip · GUI',
    featured: false,
    year: '2026',
    image: '/images/kasir-pro-v3.webp',
    imageAlt: 'Cuplikan antarmuka grafis (GUI) aplikasi kasir Kasir-Pro V3',
    summary:
      'Pengembangan lanjutan dari Kasir-Pro V2 yang sudah memakai antarmuka grafis (GUI) agar pencatatan transaksi harian lebih cepat dan nyaman digunakan.',
    problemSolved:
      'Versi berbasis teks (CLI) menuntut pembiasaan perintah keyboard, sehingga kurang praktis saat dipakai operator kasir sehari-hari.',
    solution:
      'Merancang ulang pengalaman penggunaan ke tampilan GUI yang bersih dan mudah dibaca (ditampilkan sebagai arsip studi kasus karena domain demo lama sudah dipensiunkan).',
    stack: ['GUI', 'Aplikasi Kasir', 'Workflow POS'],
    waTopic: 'Aplikasi kasir berbasis GUI mirip Kasir-Pro V3',
  },
  {
    id: 'kasir-pro-v2',
    title: 'Kasir-Pro V2 (CLI)',
    category: 'aplikasi',
    categoryLabel: 'Aplikasi Kasir',
    status: 'arsip',
    statusLabel: 'Arsip · CLI',
    featured: false,
    year: '2026',
    image: '/images/kasir-pro-v2.webp',
    imageAlt: 'Cuplikan tampilan terminal CLI aplikasi kasir Kasir-Pro V2',
    summary:
      'Versi awal aplikasi kasir yang berjalan lewat Command Line Interface (CLI) di terminal, fokus pada logika hitung transaksi yang ringan dan cepat.',
    problemSolved:
      'Kebutuhan sistem pencatatan transaksi sederhana yang minim beban antarmuka dan bisa dijalankan langsung di perangkat berspesifikasi ringan.',
    solution:
      'Membangun alur kasir berbasis teks (CLI) untuk fondasi perhitungan dan alur kerja nota sebelum akhirnya dikembangkan ke versi GUI (Kasir-Pro V3).',
    stack: ['CLI', 'Terminal App', 'Logika POS'],
    waTopic: 'Pembuatan program kasir atau utilitas operasional berbasis CLI/GUI',
  },
  {
    id: 'modul-cetak-nota',
    title: 'Modul Cetak Nota Online',
    category: 'operasional',
    categoryLabel: 'Operasional',
    status: 'privat',
    statusLabel: 'Privat · Screenshot',
    featured: false,
    year: '2026',
    image: '/images/cetak-nota.webp',
    imageAlt: 'Pratinjau modul web cetak nota operasional internal Zaycomcell',
    summary:
      'Halaman utilitas internal untuk membuat dan mencetak tanda terima atau nota servis dengan cepat langsung dari browser tanpa instalasi aplikasi tambahan.',
    problemSolved:
      'Pembuatan nota fisik sering memakan waktu dan berisiko tidak konsisten formatnya saat perangkat berbeda dipakai bergantian.',
    solution:
      'Menyediakan template cetak nota berbasis browser yang tidak dipasang pada navigasi publik agar tetap fokus untuk kebutuhan operasional internal.',
    stack: ['HTML / CSS Print', 'JavaScript', 'Cloudflare'],
    waTopic: 'Modul cetak nota atau struk berbasis browser untuk konter/usaha',
  },
];

export function getFeaturedProjects(): ProjectItem[] {
  return PROJECTS.filter((project) => project.featured);
}

export function buildProjectWaLink(waTopic: string): string {
  const message = `Halo Zaycomcell, saya lihat katalog proyek di zaycomcell.web.id dan tertarik dibuatkan sistem yang mirip dengan: ${waTopic}. Bisa diskusi kebutuhan & estimasinya?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}