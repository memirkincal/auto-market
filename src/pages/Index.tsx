import Header from "@/components/Header";
import ProductGrid from "@/components/ProductGrid";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Placeholder images for auto parts
const HERO_SLIDES = [
  {
    src: "https://platincdn.com/4183/dosyalar/images/1.jpg",
    showOverlay: false
  },
  {
    src: "https://platincdn.com/4183/dosyalar/images/2.jpg",
    showOverlay: false
  },
  {
    src: "https://platincdn.com/4183/dosyalar/images/3(1).jpg",
    showOverlay: false
  },
  {
    src: "https://platincdn.com/4183/dosyalar/images/5.jpg",
    showOverlay: false
  },
  {
    src: "https://platincdn.com/4183/dosyalar/images/6.jpg",
    showOverlay: false
  },
  {
    src: "https://platincdn.com/4183/dosyalar/images/7.jpg",
    showOverlay: false
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Main slider */}
      <MainHeroSlider />

      {/* Categories Grid (Quick Access) */}
      <section className="container mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6 text-foreground border-l-4 border-primary pl-4">Öne Çıkan Kategoriler</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {[
            { title: "Klipsler", img: "https://aytekgrup.com/Resim/Minik/1500x1500_thumb_ay411720.png", to: "/klipsler" },
            { title: "Soketler", img: "https://productimages.hepsiburada.net/s/456/375-375/110000492165159.jpg", to: "/kategori/soket" },
            { title: "Civatalar", img: "https://cdn.dsmcdn.com/ty1613/prod/QC/20241212/21/0faaf198-74c8-3d92-92a9-2f6ae6b0e152/1_org_zoom.jpg", to: "/kategori/civata" },
            { title: "PDR", img: "https://cdn.dsmcdn.com/mnresize/420/620/ty1340/product/media/images/prod/QC/20240530/21/5d128e7f-27c9-366b-b0be-03f20e06cebd/1_org_zoom.jpg", to: "/kategori/pdr" },
            { title: "Sarf", img: "https://www.dogu-otomotiv.com/wp-content/uploads/sarf-malzeme.jpg", to: "/kategori/sarf" },
          ].map((cat, idx) => (
            <a key={idx} href={cat.to} className="group relative rounded-lg overflow-hidden aspect-square shadow-md hover:shadow-xl transition-all">
              <img src={cat.img} alt={cat.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                <span className="text-white font-bold text-lg border-b-2 border-primary pb-1">{cat.title}</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Kampanyalı Ürünler */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <span className="bg-primary text-white text-sm px-2 py-1 rounded">FIRSAT</span>
            Haftanın Kampanyaları
          </h2>
          <a href="/kampanyalar" className="text-sm font-semibold text-primary hover:underline">Tümünü Gör →</a>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
          <HorizontalProductCarousel contextSeed="kampanya" />
        </div>
      </section>

      {/* Yeni Gelenler */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-foreground">Yeni Eklenenler</h2>
          <a href="/yeni" className="text-sm font-semibold text-primary hover:underline">Tümünü Gör →</a>
        </div>
        <HorizontalProductCarousel contextSeed="yeni" />
      </section>

      <SecondaryAutoSlider />

      {/* Popüler Klips Setleri */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-foreground">Popüler Klips Setleri</h2>
          <a href="/kategori/setler" className="text-sm font-semibold text-primary hover:underline">Tümünü Gör →</a>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
          <HorizontalProductCarousel contextSeed="klips-set" />
        </div>
      </section>

      {/* PDR & Göçük Onarım */}
      <section className="container mx-auto px-4 py-8 bg-white border-y border-border">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-foreground">PDR & Göçük Onarım</h2>
          <a href="/kategori/pdr" className="text-sm font-semibold text-primary hover:underline">Tümünü Gör →</a>
        </div>
        <HorizontalProductCarousel contextSeed="pdr" />
      </section>

      <SecondaryAutoSlider />

      {/* Toptan Satış */}
      <section className="container mx-auto px-4 py-8">
        <div className="bg-primary/5 p-8 rounded-3xl border border-primary/20">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-8 text-primary">Toptan Alımlarda Özel İskontolar</h2>
          <HorizontalProductCarousel contextSeed="toptan" />
        </div>
      </section>

      {/* 3 column CTA */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "Yeni Gelen Klipsler", to: "/klipsler", img: "https://aytekgrup.com/Resim/Minik/1500x1500_thumb_ay411720.png" },
            { title: "Profesyonel PDR Setleri", to: "/kategori/pdr", img: "https://cdn.dsmcdn.com/mnresize/420/620/ty1340/product/media/images/prod/QC/20240530/21/5d128e7f-27c9-366b-b0be-03f20e06cebd/1_org_zoom.jpg" },
            { title: "Servis Sarf Malzemeleri", to: "/kategori/sarf", img: "https://www.dogu-otomotiv.com/wp-content/uploads/sarf-malzeme.jpg" },
          ].map((c, idx) => (
            <a key={idx} href={c.to} className="relative group rounded-xl overflow-hidden shadow-lg h-60">
              <img src={c.img} alt={c.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex items-end p-6">
                <div className="w-full">
                  <h3 className="text-xl font-bold text-white mb-2">{c.title}</h3>
                  <span className="inline-block px-4 py-2 bg-primary text-white rounded-lg font-semibold text-sm group-hover:bg-white group-hover:text-primary transition-colors">İncele</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 py-12 border-t border-border">
        <h2 className="text-2xl font-bold mb-4 text-foreground">Haftanın Ürünleri</h2>
        <ProductGrid />
      </section>
      <ServiceAssurances />
      <Footer />
    </div>
  );
};

const MainHeroSlider = () => {
  const [api, setApi] = useState<any>(null);
  useEffect(() => {
    if (!api) return;
    const id = setInterval(() => api.scrollNext(), 5000);
    return () => clearInterval(id);
  }, [api]);
  return (
    <section className="w-full mt-0">
      <Carousel className="w-full" opts={{ loop: true }} setApi={setApi}>
        <CarouselContent>
          {HERO_SLIDES.map((slide, i) => (
            <CarouselItem key={i} className="md:basis-1/1">
              <div className="relative w-full h-[300px] md:h-[600px] overflow-hidden">
                <img
                  src={slide.src}
                  alt={`Kampanya ${i + 1}`}
                  className="w-full h-full object-cover"
                />
                {slide.showOverlay && (
                  <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent flex items-center pl-8 md:pl-20">
                    <div className="max-w-2xl text-white">
                      <h2 className="text-4xl md:text-6xl font-bold mb-4">MK KLİPS <span className="text-primary">SAMSUN</span></h2>
                      <p className="text-lg md:text-xl opacity-90 mb-8">Oto Klips, Bağlantı Elemanları ve PDR Çözümleri</p>
                      <Button className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg rounded-full">Alışverişe Başla</Button>
                    </div>
                  </div>
                )}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
};

const SecondaryAutoSlider = () => {
  const [api, setApi] = useState<any>(null);
  useEffect(() => {
    if (!api) return;
    const id = setInterval(() => api.scrollNext(), 4000);
    return () => clearInterval(id);
  }, [api]);
  return (
    <section className="container mx-auto px-4 py-8">
      <Carousel opts={{ loop: true }} setApi={setApi} className="w-full">
        <CarouselContent>
          {/* Mock Banners */}
          {[1, 2].map((i) => (
            <CarouselItem key={i} className="md:basis-1/2">
              <Card className="border-none shadow-none bg-transparent">
                <CardContent className="p-0 rounded-xl overflow-hidden relative aspect-[2/1]">
                  <img
                    src={HERO_SLIDES[(i + 1) % HERO_SLIDES.length].src}
                    alt={`Reklam ${i}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-white p-4 text-center">
                    <h3 className="text-2xl font-bold mb-2">Özel Fırsat {i}</h3>
                    <p className="text-sm opacity-90">Seçili ürünlerde sepette %20 indirim</p>
                  </div>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
};

export default Index;

// Horizontal product slider showing up to 4 per view
const HorizontalProductCarousel = ({ contextSeed }: { contextSeed: string }) => {
  const [api, setApi] = useState<any>(null);
  useEffect(() => {
    if (!api) return;
    // const id = setInterval(() => api.scrollNext(), 3000); 
    // return () => clearInterval(id);
  }, [api]);

  const specificProducts = [
    {
      name: "ENJEKTOR SOKETİ BENZİNLİ / UNİVERSAL 2 Lİ YAYLI",
      price: 114.66,
      image: "https://www.humaoto.com/shop/bb/65/myassets/products/587/lr082008-bosch.jpg?revision=1707499549",
      isNew: false,
      category: "soket"
    },
    {
      name: "MÜLLER LASTİK TAMİR KİTİ 400 ML",
      price: 156.93,
      image: "https://www.servismalzemeleri.com/idea/dp/29/myassets/products/251/turuncu.jpg?revision=1749723042",
      isNew: true,
      category: "sarf"
    },
    {
      name: "MÜLLER MOTOR TEMİZLEME SPREY 500 ML",
      price: 179.35,
      image: "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?w=500&auto=format&fit=crop",
      isNew: true,
      category: "kimyasal"
    },
    {
      name: "NORTON TURUNCU DİSK",
      price: 555.14,
      image: "https://www.ftpaints.co.uk/web/image/product.template/112958/image_1920?unique=44c011f",
      isNew: false,
      category: "kaporta"
    },
    {
      name: "NARVA 17169 - T10 12V 5W DİPSİZ TURUNCU SİNYAL AMPUL",
      price: 66.62,
      image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=500&auto=format&fit=crop",
      isNew: true,
      category: "aydinlatma"
    },
    {
      name: "Klips Kapı Döşeme , Radyatör Turuncu 90602-Saa-003 Honda",
      price: 5.97,
      image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=500&auto=format&fit=crop",
      isNew: false,
      category: "klips"
    },
    {
      name: "Klips Panel 7 9M 0G03250037A Kia Honda 91507-Sh3-003",
      price: 6.31,
      image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=500&auto=format&fit=crop",
      isNew: false,
      category: "klips"
    },
    {
      name: "MÜLLER YÜKSEK KUVVET CİVATA SABİTLEYİCİ - 50 ML",
      price: 179.35,
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=500&auto=format&fit=crop",
      isNew: false,
      category: "kimyasal"
    },
    {
      name: "Klips Çamurluk Kaplama Dodik - Ford Transit",
      price: 5.55,
      image: "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?w=500&auto=format&fit=crop",
      isNew: false,
      category: "klips"
    },
    {
      name: "Karma Otomobil Klips Seti (50 Parça)",
      price: 250.00,
      image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=500&auto=format&fit=crop",
      isNew: true,
      category: "klips"
    },
    {
      name: "Toyota Uyumlu Tampon Klips Seti",
      price: 120.00,
      image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=500&auto=format&fit=crop",
      isNew: true,
      category: "klips"
    },
    {
      name: "Ford Uyumlu Davlumbaz Klipsi (10'lu Paket)",
      price: 85.00,
      image: "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?w=500&auto=format&fit=crop",
      isNew: false,
      category: "klips"
    },
    // PDR Products
    {
      name: "PDR Boyasız Göçük Düzeltme Çamurluk Aparatı",
      price: 450.00,
      image: "https://www.otomalzemeal.com/img/products/small/10570-pdr-boyasiz-gocuk-duzeltme-camurluk-aparati-otomalzemeal-bydent-2-a379b6f.png",
      isNew: true,
      category: "pdr"
    },
    {
      name: "PDR Boyasız Göçük Düzeltme Çubuk Seti",
      price: 350.00,
      image: "https://www.otomalzemeal.com/img/products/small/10550-pdr-boyasiz-gocuk-duzeltme-cubuk-otomalzemeal-bydent-2-ebb1eac.png",
      isNew: true,
      category: "pdr"
    },
    {
      name: "PDR Profesyonel Göçük Düzeltme Çubuğu",
      price: 280.00,
      image: "https://www.otomalzemeal.com/img/products/small/10528-pdr-boyasiz-gocuk-duzeltme-cubuk-otomalzemeal-bydent-2-830a507.png",
      isNew: false,
      category: "pdr"
    },
    {
      name: "PDR Hassas Göçük Düzeltme Aracı",
      price: 320.00,
      image: "https://www.otomalzemeal.com/img/products/small/10521-pdr-boyasiz-gocuk-duzeltme-cubuk-otomalzemeal-bydent-2-b21f9e7.png",
      isNew: false,
      category: "pdr"
    },
    {
      name: "PDR Göçük Düzeltme Çubuk Pro",
      price: 380.00,
      image: "https://www.otomalzemeal.com/img/products/small/10538-pdr-boyasiz-gocuk-duzeltme-cubuk-otomalzemeal-bydent-2-64fb14a.png",
      isNew: true,
      category: "pdr"
    }
  ];

  // Filter products based on context
  let displayProducts = specificProducts;
  if (contextSeed === "klips-set") {
    displayProducts = specificProducts.filter(p => p.category === "klips");
  } else if (contextSeed === "pdr") {
    displayProducts = specificProducts.filter(p => p.category === "pdr");
  }

  // If no products match (e.g. strict filter returned empty), fallback to all or some logic
  if (displayProducts.length === 0) displayProducts = specificProducts;

  const items = displayProducts.map((prod, idx) => {
    const id = `${contextSeed}-${idx + 1}`;

    return {
      id,
      name: prod.name,
      price: prod.price,
      originalPrice: prod.price * 1.2,
      rating: 4,
      reviewCount: 10 + idx * 2,
      image: prod.image,
      category: prod.category === "klips" ? "Klips" : (prod.category === "pdr" ? "PDR" : "Yedek Parça"),
      inStock: true,
      isNew: prod.isNew,
      discount: 20,
    };
  });

  return (
    <Carousel className="w-full" opts={{ loop: true }} setApi={setApi}>
      <CarouselContent>
        {items.map((p) => (
          <CarouselItem key={p.id} className="sm:basis-1/2 lg:basis-1/3 xl:basis-1/4 pb-4">
            <ProductCard {...p} />
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
};

const ServiceAssurances = () => {
  const features = [
    { title: "Güvenli Alışveriş", desc: "256 bit SSL Sertifikası", icon: "🔒" },
    { title: "İptal & Değişim", desc: "Koşulsuz İade Hakkı", icon: "refresh-cw" },
    { title: "Müşteri Memnuniyeti", desc: "Tüm sorunlarınız için", icon: "smile" },
    { title: "Güvenli Kargo", desc: "Sipariş sonrası hizmet", icon: "truck" },
  ];

  return (
    <section className="bg-gray-100 py-12 border-t border-gray-200">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, idx) => (
            <div key={idx} className="flex items-center space-x-4 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-2xl text-primary">
                {idx === 0 && <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>}
                {idx === 1 && <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2v6h-6"></path><path d="M3 12a9 9 0 0 1 15-6.7L21 8"></path><path d="M3 22v-6h6"></path><path d="M21 12a9 9 0 0 1-15 6.7L3 16"></path></svg>}
                {idx === 2 && <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></svg>}
                {idx === 3 && <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>}
              </div>
              <div>
                <h3 className="font-bold text-gray-900">{f.title}</h3>
                <p className="text-sm text-gray-500">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
