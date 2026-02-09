import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Truck, HeadphonesIcon } from "lucide-react";
import heroImage from "@/assets/hero-automotive.jpg";

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-getir-hero text-white overflow-hidden">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl font-bold leading-tight">
              Araç Parçaları ve 
              <span className="text-accent"> Kozmetik </span>
              Ürünlerinde Güvenilir Adres
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Yılların deneyimi ile otomotiv sektöründe kaliteli ürünler, 
              uygun fiyatlar ve hızlı teslimat garantisi.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-semibold">
                Ürünleri İncele
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-getir-primary">
                Katalog İndir
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                  <Shield className="w-5 h-5 text-getir-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Orijinal Ürün</h3>
                  <p className="text-sm text-gray-400">Garantili</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                  <Truck className="w-5 h-5 text-getir-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Hızlı Teslimat</h3>
                  <p className="text-sm text-gray-400">Aynı Gün Kargo</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                  <HeadphonesIcon className="w-5 h-5 text-getir-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">7/24 Destek</h3>
                  <p className="text-sm text-gray-400">Müşteri Hizmetleri</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <img 
              src={heroImage} 
              alt="Detay Oto Market - Araç Parçaları ve Kozmetik" 
              className="rounded-2xl shadow-2xl w-full h-auto"
            />
            <div className="absolute -bottom-6 -left-6 bg-accent text-getir-primary p-4 rounded-xl shadow-lg">
              <div className="text-2xl font-bold">15+</div>
              <div className="text-sm">Yıllık Deneyim</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;