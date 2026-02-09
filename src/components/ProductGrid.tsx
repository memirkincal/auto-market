import ProductCard from "./ProductCard";

// Mock data - gerçek projede Supabase'den gelecek
const mockProducts = [
  {
    id: "1",
    name: "Klips Kapı Döşeme Turuncu - Honda 90602-SAA-003",
    price: 5.97,
    originalPrice: 8.50,
    rating: 4.8,
    reviewCount: 127,
    image: "https://aytekgrup.com/Resim/Minik/1500x1500_thumb_ay411720.png",
    category: "Klipsler",
    inStock: true,
    isNew: true,
    discount: 30
  },
  {
    id: "2",
    name: "Klips Panel Universal - Honda 91507-SH3-003",
    price: 6.31,
    rating: 4.6,
    reviewCount: 89,
    image: "https://aytekgrup.com/Resim/Minik/1500x1500_thumb_ay411720.png",
    category: "Klipsler",
    inStock: true,
    isNew: false
  },
  {
    id: "3",
    name: "Klips Çamurluk Kaplama - Ford Transit",
    price: 5.55,
    originalPrice: 7.50,
    rating: 4.5,
    reviewCount: 203,
    image: "https://aytekgrup.com/Resim/Minik/1500x1500_thumb_ay411720.png",
    category: "Klipsler",
    inStock: true,
    discount: 26
  },
  {
    id: "4",
    name: "PDR Boyasız Göçük Düzeltme Çamurluk Aparatı",
    price: 450,
    rating: 4.7,
    reviewCount: 156,
    image: "https://www.otomalzemeal.com/img/products/small/10570-pdr-boyasiz-gocuk-duzeltme-camurluk-aparati-otomalzemeal-bydent-2-a379b6f.png",
    category: "PDR",
    inStock: true,
    isNew: true
  },
  {
    id: "5",
    name: "Enjektor Soketi Benzinli Universal 2 Li Yaylı",
    price: 114.66,
    rating: 4.9,
    reviewCount: 312,
    image: "https://www.humaoto.com/shop/bb/65/myassets/products/587/lr082008-bosch.jpg?revision=1707499549",
    category: "Soketler",
    inStock: true,
    isNew: true
  },
  {
    id: "6",
    name: "PDR Profesyonel Göçük Düzeltme Çubuğu",
    price: 280,
    originalPrice: 350,
    rating: 4.4,
    reviewCount: 78,
    image: "https://www.otomalzemeal.com/img/products/small/10528-pdr-boyasiz-gocuk-duzeltme-cubuk-otomalzemeal-bydent-2-830a507.png",
    category: "PDR",
    inStock: true,
    discount: 20
  },
  {
    id: "7",
    name: "NARVA T10 12V 5W Dipsiz Turuncu Sinyal Ampul",
    price: 66.62,
    rating: 4.8,
    reviewCount: 91,
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=500&auto=format&fit=crop",
    category: "Aydınlatma",
    inStock: true
  },
  {
    id: "8",
    name: "Norton Turuncu Disk",
    price: 555.14,
    rating: 4.6,
    reviewCount: 134,
    image: "https://www.ftpaints.co.uk/web/image/product.template/112958/image_1920?unique=44c011f",
    category: "Kaporta",
    inStock: true,
    isNew: false
  },
  {
    id: "9",
    name: "Müller Lastik Tamir Kiti 400 ML",
    price: 156.93,
    originalPrice: 180,
    rating: 4.7,
    reviewCount: 65,
    image: "https://www.servismalzemeleri.com/idea/dp/29/myassets/products/251/turuncu.jpg?revision=1749723042",
    category: "Sarf Malzeme",
    inStock: true,
    isNew: true,
    discount: 13
  },
  {
    id: "10",
    name: "PDR Göçük Düzeltme Çubuk Pro",
    price: 380,
    rating: 4.8,
    reviewCount: 142,
    image: "https://www.otomalzemeal.com/img/products/small/10538-pdr-boyasiz-gocuk-duzeltme-cubuk-otomalzemeal-bydent-2-64fb14a.png",
    category: "PDR",
    inStock: true,
    isNew: true
  },
  {
    id: "11",
    name: "Klips Tampon Universal - Çok Amaçlı",
    price: 4.25,
    originalPrice: 6.00,
    rating: 4.5,
    reviewCount: 98,
    image: "https://aytekgrup.com/Resim/Minik/1500x1500_thumb_ay411720.png",
    category: "Klipsler",
    inStock: true,
    discount: 29
  },
  {
    id: "12",
    name: "Müller Yüksek Kuvvet Civata Sabitleyici 50 ML",
    price: 179.35,
    rating: 4.6,
    reviewCount: 88,
    image: "https://cdn.dsmcdn.com/ty1613/prod/QC/20241212/21/0faaf198-74c8-3d92-92a9-2f6ae6b0e152/1_org_zoom.jpg",
    category: "Kimyasal",
    inStock: true
  }
];

const ProductGrid = () => {
  return (
    <section className="py-8 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {mockProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;