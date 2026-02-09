import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Instagram,
  Twitter,
  Youtube
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <span className="text-primary font-bold text-xl">MK</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">MK Klips Market</h3>
                <p className="text-sm text-primary-foreground/80">Oto Klips & Bağlantı Elemanları</p>
              </div>
            </div>
            <p className="text-primary-foreground/90 text-sm leading-relaxed">
              Otomotiv sektöründe güvenilir klips ve bağlantı elemanları çözüm ortağınız.
              Kaliteli ürünler, uygun fiyatlar, hızlı teslimat.
            </p>

            {/* Social media */}
            <div className="flex space-x-3">
              <Button variant="ghost" size="sm" className="w-8 h-8 p-0 text-primary-foreground hover:bg-white/20">
                <Facebook className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="w-8 h-8 p-0 text-primary-foreground hover:bg-white/20">
                <Instagram className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="w-8 h-8 p-0 text-primary-foreground hover:bg-white/20">
                <Twitter className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="w-8 h-8 p-0 text-primary-foreground hover:bg-white/20">
                <Youtube className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Quick links & Help */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold border-b border-white/20 pb-2">YARDIM</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-primary-foreground/90 hover:text-white transition-colors">Sipariş Takibi</a></li>
              <li><a href="#" className="text-primary-foreground/90 hover:text-white transition-colors">Arıza Formu</a></li>
              <li><a href="#" className="text-primary-foreground/90 hover:text-white transition-colors">İade Formu</a></li>
              <li><a href="#" className="text-primary-foreground/90 hover:text-white transition-colors">Sıkça Sorulan Sorular</a></li>
              <li><a href="#" className="text-primary-foreground/90 hover:text-white transition-colors">Müşteri Hizmetleri</a></li>
              <li><a href="#" className="text-primary-foreground/90 hover:text-white transition-colors">İletişim</a></li>
            </ul>
          </div>

          {/* Account */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold border-b border-white/20 pb-2">HESABIM</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-primary-foreground/90 hover:text-white transition-colors">Üyelik Bilgilerim</a></li>
              <li><a href="#" className="text-primary-foreground/90 hover:text-white transition-colors">Adres Bilgilerim</a></li>
              <li><a href="#" className="text-primary-foreground/90 hover:text-white transition-colors">Siparişlerim</a></li>
              <li><a href="#" className="text-primary-foreground/90 hover:text-white transition-colors">Stok Alarm Listem</a></li>
              <li><a href="#" className="text-primary-foreground/90 hover:text-white transition-colors">Alışveriş Listem</a></li>
              <li><a href="#" className="text-primary-foreground/90 hover:text-white transition-colors">Fiyat Alarm Listem</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold border-b border-white/20 pb-2">KATEGORİLER</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-primary-foreground/90 hover:text-white transition-colors">Klipsler ve Bağlantı Elemanları</a></li>
              <li><a href="#" className="text-primary-foreground/90 hover:text-white transition-colors">Soket Ürünleri</a></li>
              <li><a href="#" className="text-primary-foreground/90 hover:text-white transition-colors">Hırdavat ve El Aletleri</a></li>
              <li><a href="#" className="text-primary-foreground/90 hover:text-white transition-colors">Boyasız Göçük Düzeltme (PDR)</a></li>
              <li><a href="#" className="text-primary-foreground/90 hover:text-white transition-colors">Aydınlatma Ürünleri</a></li>
              <li><a href="#" className="text-primary-foreground/90 hover:text-white transition-colors">Kaporta ve Plastik Tamir</a></li>
              <li><a href="#" className="text-primary-foreground/90 hover:text-white transition-colors">Elektrik Ürünleri</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold border-b border-white/20 pb-2">İLETİŞİM</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-white mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-primary-foreground/90">Samsun, Türkiye</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-white" />
                <span className="text-primary-foreground/90">0542 451 82 05</span>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-white" />
                <span className="text-primary-foreground/90">info@mkklips.com</span>
              </div>

              <div className="flex items-start space-x-3">
                <Clock className="w-4 h-4 text-white mt-0.5" />
                <div>
                  <p className="text-primary-foreground/90">Pazartesi - Cumartesi</p>
                  <p className="text-primary-foreground/90">09:00 - 18:00</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-8 border-t border-white/20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h4 className="text-lg font-semibold mb-2">Bültenimize Abone Olun</h4>
              <p className="text-primary-foreground/90 text-sm">
                Yeni ürünler, kampanyalar ve özel tekliflerden haberdar olun.
              </p>
            </div>
            <div className="flex space-x-2">
              <Input
                placeholder="E-posta adresiniz"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/70"
              />
              <Button className="bg-white text-primary hover:bg-white/90">
                Abone Ol
              </Button>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-white/20" />

        {/* Bottom footer */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-primary-foreground/80 text-sm">
            © 2024 MK Klips Market. Tüm hakları saklıdır.
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-primary-foreground/90 hover:text-white transition-colors">
              Gizlilik Politikası
            </a>
            <a href="#" className="text-primary-foreground/90 hover:text-white transition-colors">
              Kullanım Şartları
            </a>
            <a href="#" className="text-primary-foreground/90 hover:text-white transition-colors">
              İade & Değişim
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;