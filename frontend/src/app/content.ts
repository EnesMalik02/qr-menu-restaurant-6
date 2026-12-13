// Sample content for the first version. Later the admin panel replaces it.
import type { ArtKind } from "@/app/sections/dish-art";

export interface NavItem {
  label: string;
  href: string;
}

export interface MenuCategory {
  id: string;
  name: string;
  note: string;
}

// Shaped like the records a later step will save. `photo` stays empty until the owner uploads one.
export interface Dish {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  art: ArtKind;
  photo?: string;
}

export interface OpeningDay {
  day: string;
  hours: string;
}

const categories: MenuCategory[] = [
  { id: "baslangic", name: "Başlangıçlar", note: "Sofrayı açan küçük tabaklar" },
  { id: "ana", name: "Ana Yemekler", note: "Ocaktan ve fırından" },
  { id: "tatli", name: "Tatlılar", note: "Yemeğin tatlı noktası" },
  { id: "icecek", name: "İçecekler", note: "Soğuk ve sıcak" },
];

const dishes: Dish[] = [
  { id: "d1", categoryId: "baslangic", name: "Mercimek Çorbası", description: "Kırmızı mercimek, tereyağlı pul biber, limon dilimi.", price: 120, art: "soup" },
  { id: "d2", categoryId: "baslangic", name: "Közlenmiş Patlıcan Salatası", description: "Közde patlıcan, sarımsak, zeytinyağı ve maydanoz.", price: 165, art: "eggplant" },
  { id: "d3", categoryId: "baslangic", name: "Humus", description: "Nohut ezmesi, tahin, zeytinyağı ve toz kırmızı biber.", price: 150, art: "hummus" },
  { id: "d4", categoryId: "baslangic", name: "Sigara Böreği", description: "Beyaz peynirli, maydanozlu, çıtır yufka sarması. 4 adet.", price: 170, art: "borek" },
  { id: "d5", categoryId: "ana", name: "Fırın Köfte", description: "Domates soslu, fırında pişen köfteler ve taze otlar.", price: 340, art: "meatballs" },
  { id: "d6", categoryId: "ana", name: "Mantı", description: "Elde açılmış hamur, sarımsaklı yoğurt, nane ve pul biberli tereyağı.", price: 290, art: "manti" },
  { id: "d7", categoryId: "ana", name: "Domates Soslu Makarna", description: "Taze fesleğen, zeytinyağı ve rendelenmiş peynir.", price: 260, art: "pasta" },
  { id: "d8", categoryId: "ana", name: "Izgara Levrek", description: "Közde levrek, roka salatası ve limon.", price: 420, art: "fish" },
  { id: "d9", categoryId: "ana", name: "Kuzu Tandır", description: "Saatlerce pişmiş kuzu, tereyağlı pirinç pilavı ve havuç.", price: 520, art: "lamb" },
  { id: "d10", categoryId: "tatli", name: "Fırın Sütlaç", description: "Yoğun sütlü, üstü kızarmış, yanında tarçın.", price: 150, art: "pudding" },
  { id: "d11", categoryId: "tatli", name: "Künefe", description: "Tel kadayıf, bol peynir, şerbet ve antep fıstığı.", price: 220, art: "kunefe" },
  { id: "d12", categoryId: "tatli", name: "Revani", description: "İrmikli, şerbetli, yanında bir top kaymak.", price: 140, art: "cake" },
  { id: "d13", categoryId: "icecek", name: "Ayran", description: "Köpüklü, bol soğuk.", price: 55, art: "ayran" },
  { id: "d14", categoryId: "icecek", name: "Taze Limonata", description: "Sıkılmış limon, nane ve buz.", price: 95, art: "lemonade" },
  { id: "d15", categoryId: "icecek", name: "Türk Kahvesi", description: "Közde pişmiş, yanında su ve lokum.", price: 80, art: "coffee" },
  { id: "d16", categoryId: "icecek", name: "Demli Çay", description: "İnce belli bardakta, taze demlenmiş.", price: 40, art: "tea" },
];

const openingHours: OpeningDay[] = [
  { day: "Pazartesi", hours: "11:00 – 23:00" },
  { day: "Salı", hours: "11:00 – 23:00" },
  { day: "Çarşamba", hours: "11:00 – 23:00" },
  { day: "Perşembe", hours: "11:00 – 23:00" },
  { day: "Cuma", hours: "11:00 – 00:00" },
  { day: "Cumartesi", hours: "10:00 – 00:00" },
  { day: "Pazar", hours: "10:00 – 22:00" },
];

export const content = {
  nav: [
    { label: "Menü", href: "#menu" },
    { label: "Hikâyemiz", href: "#hikaye" },
    { label: "Saat & Konum", href: "#bilgi" },
  ] satisfies NavItem[],
  hero: {
    kicker: "Masa 07",
    title: ["Sofra", "kuruldu.", "Menüye", "buyur."],
    lede: "Ocakta ne pişiyorsa tabağında o var. Yemekleri, fiyatları ve fotoğrafları aşağıda bulabilirsin.",
    primary: { label: "Menüye bak", href: "#menu" },
    secondary: { label: "Saatler ve konum", href: "#bilgi" },
    photoAlt: "Ahşap masada bir tabak makarna ve şarap şişesi",
    tent: {
      title: "Kodu okuttun,",
      body: "menü cebinde.",
    },
  },
  menu: {
    title: "Menü",
    lede: "Fiyatlar Türk lirasıdır. Kategoriye dokun, listede ilerle.",
    navLabel: "Menü kategorileri",
    countOne: "yemek",
  },
  categories,
  dishes,
  story: {
    title: ["Bir sofra,", "uzun sohbetler."],
    paragraphs: [
      "Sofra, yemeğin masaya geldiği andan çok masanın etrafında geçen saatleri seviyor.",
      "Mutfakta ocak erken yanar. Hamur elde açılır, sebze mevsimine göre seçilir, tabak acele etmeden çıkar.",
      "Masandaki kodu okuttuğunda gördüğün menü, mutfağın o gün yazdığı menüyle aynıdır.",
    ],
    quote: "Önce otur, sonra menüye bak.",
  },
  hours: {
    title: "Saat & Konum",
    lede: "Kapımız şu saatlerde açık.",
    today: "Bugün",
    sign: "Hoş geldin",
    directions: "Yol tarifi al",
    call: "Ara",
  },
  openingHours,
  footer: {
    line: "Taze pişen yemekler, uzun sohbetler. Menümüz her gün güncel.",
    navLabel: "Site",
    photoCredit: "Fotoğraflar: Pixabay",
    photoCreditUrl: "https://pixabay.com",
    licenseLabel: "Pixabay Lisansı",
    licenseUrl: "https://pixabay.com/service/license-summary/",
  },
  // Empty settings hide their row. The owner fills them in later.
  contact: {
    phone: "",
    address: "",
    mapUrl: "",
    instagram: "",
  },
};
