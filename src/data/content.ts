export const APK_URL =
  import.meta.env.VITE_APK_URL || '/downloads/CepBakiye-v1.0.7.apk';
export const APK_FILENAME = 'CepBakiye-v1.0.7.apk';
export const APP_VERSION = '1.0.7';
export const APK_SIZE = '65.3 MB';

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Özellikler', href: '#ozellikler' },
  { label: 'Ekranlar', href: '#ekranlar' },
  { label: 'Karşılaştırma', href: '#karsilastirma' },
  { label: 'Kurulum', href: '#kurulum' },
  { label: 'SSS', href: '#sss' },
];

export interface MetricItem {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
  sublabel: string;
}

export const METRICS: MetricItem[] = [
  {
    value: 0,
    label: 'İnternet izni',
    sublabel: 'Manifestte sıfır ağ erişimi',
  },
  {
    value: 12,
    suffix: ' ay',
    label: 'Akıllı taksit bölme',
    sublabel: 'Ay sonu taşması olmadan',
  },
  {
    value: 65.3,
    decimals: 1,
    suffix: ' MB',
    label: 'Evrensel APK',
    sublabel: 'ARM64 & ARMv7 tek paket',
  },
  {
    value: 100,
    suffix: '%',
    label: 'Yerel SQLite',
    sublabel: 'Bulut, reklam ve hesap yok',
  },
];

export interface ScreenItem {
  id: string;
  label: string;
  src: string;
  desc: string;
}

export const SCREENS: ScreenItem[] = [
  {
    id: 'ozet-acik',
    label: 'Özet · Açık Tema',
    src: '/screens/dashboard-light.png',
    desc: 'Net bakiye, kümülatif nakit eğrisi, alacak/borç oranı ve yaklaşan 7 günlük vadeler.',
  },
  {
    id: 'ozet-koyu',
    label: 'Özet · Koyu Tema',
    src: '/screens/dashboard-dark.png',
    desc: 'Yüksek kontrastlı koyu görünüm. Tek dokunuşla açık ve koyu tema arasında geçiş.',
  },
  {
    id: 'islemler',
    label: 'İşlemler ve Arama',
    src: '/screens/transactions-light.png',
    desc: 'Borçlarım ve Alacaklarım sekmeleri, kişi/not araması, kaydırarak veya tek tıkla tamamlama.',
  },
  {
    id: 'kasa',
    label: 'Kasa ve PDF Ekstre',
    src: '/screens/kasa-light.png',
    desc: 'Tamamlanan kayıtlar, gelen/giden kasa dengesi ve çevrimdışı A4 PDF rapor önizleme.',
  },
  {
    id: 'yeni-kayit',
    label: 'Yeni Kayıt ve Taksit',
    src: '/screens/new-record-light.png',
    desc: 'Hızlı vade kısayolları ve tek seferde 12 aya kadar otomatik taksit bölme.',
  },
  {
    id: 'ayarlar',
    label: 'Ayarlar ve Gizlilik',
    src: '/screens/settings-light.png',
    desc: 'Para birimi (₺, $, €, £), yerel vade hatırlatma günü ve tek dokunuşla veri temizleme.',
  },
];

export interface ComparisonRow {
  feature: string;
  cloudApps: string;
  cepBakiye: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: 'Hesap ve giriş zorunluluğu',
    cloudApps: 'E-posta, telefon veya Google girişi ister',
    cepBakiye: 'Sıfır kayıt, kurduğun anda açılır',
  },
  {
    feature: 'İnternet ve bulut bağımlılığı',
    cloudApps: 'Veriler uzak sunuculara senkronize edilir',
    cepBakiye: 'Android manifestte internet izni yok (0)',
  },
  {
    feature: 'A4 PDF ekstre üretimi',
    cloudApps: 'Genellikle ücretli abonelik veya sunucu gerektirir',
    cepBakiye: 'Gömülü Türkçe fontlarla internetsiz A4 PDF',
  },
  {
    feature: 'Taksit ve ay sonu tarihi',
    cloudApps: 'Manuel tek tek kayıt oluşturma',
    cepBakiye: '12 aya kadar otomatik taksit ve tarih hizalama',
  },
  {
    feature: 'Reklam, analitik ve takip',
    cloudApps: 'Firebase, reklam SDK ve kullanım takibi',
    cepBakiye: 'Tamamen temiz, sıfır üçüncü parti SDK',
  },
];

export interface InstallStep {
  num: string;
  title: string;
  desc: string;
}

export const INSTALL_STEPS: InstallStep[] = [
  {
    num: '01',
    title: 'APK dosyasını indir',
    desc: 'CepBakiye-v1.0.7.apk dosyasını doğrudan Android telefonuna kaydet.',
  },
  {
    num: '02',
    title: 'Kurulum iznini onayla',
    desc: 'Tarayıcıdan yükleme istendiğinde "Bu kaynaktan izin ver" seçeneğini aç.',
  },
  {
    num: '03',
    title: 'Hesap açmadan kullan',
    desc: 'Oturum veya kayıt gerekmez; ilk kaydını saniyeler içinde ekleyebilirsin.',
  },
];

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQS: FaqItem[] = [
  {
    q: 'Verilerim herhangi bir sunucuya gönderiliyor mu?',
    a: 'Hayır. Uygulamada Firebase, Google Sign-In veya analitik bulunmaz ve Android manifest dosyasında internet izni yoktur. Kayıtlar yalnızca telefonundaki SQLite veritabanında tutulur.',
  },
  {
    q: 'PDF raporu internetsiz çalışıyor mu?',
    a: 'Evet. Fontlar uygulama paketine gömülüdür. Kasa veya Ayarlar ekranından A4 PDF ekstreni internetsiz önizleyip paylaşabilir veya kaydedebilirsin.',
  },
  {
    q: 'Hangi Android sürümleri desteklenir?',
    a: 'Android 8.0 ve üzeri tüm cihazlarda çalışır. Tek evrensel APK paketi ARM64 ve ARMv7 cihazları destekler.',
  },
  {
    q: 'Güncelleme yaptığımda mevcut kayıtlarım silinir mi?',
    a: 'Hayır. Aynı imzalı yeni sürümü mevcut uygulamanın üzerine kurduğunda yerel veritabanı korunur.',
  },
];
