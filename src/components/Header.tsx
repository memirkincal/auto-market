import { ShoppingCart, Search, User, Menu } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useEffect, useMemo, useState } from "react";
import { Logo } from "@/components/Logo";
import { categoryService } from "@/services/categoryService";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Header = () => {
  const rotatingMessages = useMemo(
    () => [
      "MK KLİPS SAMSUN'A HOŞGELDİNİZ",
      "OTO KLİPS VE BAĞLANTI ELEMANLARI",
      "500TL ÜZERİ ÜCRETSİZ KARGO",
      "SİPARİŞLERİNİZ AYNI GÜN KARGOYA VERİLİR",
    ],
    [],
  );

  const [activeMsgIndex, setActiveMsgIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setActiveMsgIndex((prev) => (prev + 1) % rotatingMessages.length);
        setFade(true);
      }, 250);
    }, 3000);
    return () => clearInterval(interval);
  }, [rotatingMessages.length]);

  /* DYNAMIC CATEGORY LOGIC REPLACING HARDCODED MAPS */
  const [navItems, setNavItems] = useState<any[]>([]);

  useEffect(() => {
    // Load categories from service on mount
    const categories = categoryService.getCategories();
    setNavItems(categories);

    // Listen for storage events (if admin changes categories in another tab)
    const handleStorageChange = () => {
      setNavItems(categoryService.getCategories());
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);


  return (
    <header className="bg-card border-b border-border sticky top-0 z-50">
      {/* Red Marquee */}
      <div className="w-full bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center py-1 h-10">
            <div
              className={`text-sm sm:text-base font-bold transition-opacity duration-300 tracking-wide ${fade ? "opacity-100" : "opacity-0"
                }`}
            >
              {rotatingMessages[activeMsgIndex]}
            </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4">
        {/* Main header */}
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center space-x-8">
            <Link to="/" className="flex items-center space-x-2">
              <Logo className="w-12 h-12" />
            </Link>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Ürün ara... (örn: tampon klipsi, sensör soketi)"
                className="pl-10 pr-4"
              />
            </div>
          </div>

          {/* Right actions */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="flex items-center space-x-2" asChild>
              <Link to="/profile">
                <User className="w-4 h-4" />
                <span>Profil</span>
              </Link>
            </Button>

            <Button variant="ghost" size="sm" className="relative flex items-center space-x-2" asChild>
              <Link to="/cart">
                <ShoppingCart className="w-4 h-4" />
                <span>Sepet</span>
                <Badge variant="destructive" className="absolute -top-2 -right-2 w-5 h-5 rounded-full p-0 flex items-center justify-center text-xs">
                  0
                </Badge>
              </Link>
            </Button>

            <Button variant="ghost" size="sm" className="md:hidden">
              <Menu className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="py-3 border-t border-border">
          <div className="flex items-center gap-3 lg:gap-6 flex-wrap justify-center">
            {navItems.map((item) => {
              if (item.subItems && item.subItems.length > 0) {
                return (
                  <DropdownMenu key={item.id}>
                    <DropdownMenuTrigger asChild>
                      <button className={`text-sm font-bold px-3 py-2 rounded hover:bg-secondary transition-colors ${item.emphasis ? "text-primary bg-primary/5" : "text-foreground"}`}>
                        {item.label}
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      {item.subItems.map((sub: any, idx: number) => (
                        <DropdownMenuItem key={idx} asChild>
                          <Link to={sub.to} className="w-full">
                            {sub.label}
                          </Link>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                );
              }
              return (
                <NavLink
                  key={item.id}
                  to={item.to}
                  className={({ isActive }) =>
                    `text-sm font-bold px-3 py-2 rounded hover:bg-secondary transition-colors ${item.emphasis ? "text-primary bg-primary/5" : "text-foreground"
                    } ${isActive ? "text-primary bg-secondary" : ""}`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}
          </div>
        </nav>
      </div>

      {/* Secondary Marquee */}
      <div className="w-full bg-foreground text-secondary">
        <div className="container mx-auto px-4">
          <div className="relative overflow-hidden h-8 flex items-center">
            <div className="whitespace-nowrap animate-[marquee_20s_linear_infinite] text-xs sm:text-sm font-medium tracking-wider opacity-90">
              TÜRKİYE'NİN HER YERİNE KARGO — KAPIDA ÖDEME İMKANI — TOPTAN VE PERAKENDE SATIŞ — WHATSAPP DESTEK HATTI: 0542 451 82 05
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
