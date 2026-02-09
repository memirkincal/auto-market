import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  Plus, 
  Minus, 
  Trash2, 
  ShoppingBag,
  Truck,
  Shield,
  CreditCard,
  Tag
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Mock cart data - gerçek projede Supabase'den gelecek
const mockCartItems = [
  {
    id: "1",
    name: "Castrol GTX 15W-40 Motor Yağı 4L",
    price: 285,
    originalPrice: 320,
    quantity: 2,
    image: "/api/placeholder/100/100",
    category: "Motor Yağları",
    inStock: true
  },
  {
    id: "2",
    name: "Bosch Fren Balata Takımı Ön",
    price: 450,
    quantity: 1,
    image: "/api/placeholder/100/100",
    category: "Fren Sistemi", 
    inStock: true
  },
  {
    id: "3",
    name: "Mann Hava Filtresi C25114/1",
    price: 75,
    originalPrice: 95,
    quantity: 1,
    image: "/api/placeholder/100/100",
    category: "Filtreler",
    inStock: true
  }
];

const Cart = () => {
  const [cartItems, setCartItems] = useState(mockCartItems);
  const [couponCode, setCouponCode] = useState("");

  const updateQuantity = (id: string, change: number) => {
    setCartItems(items => 
      items.map(item => 
        item.id === id 
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      )
    );
  };

  const removeItem = (id: string) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const originalTotal = cartItems.reduce((sum, item) => sum + ((item.originalPrice || item.price) * item.quantity), 0);
  const savings = originalTotal - subtotal;
  const shippingFee = subtotal >= 500 ? 0 : 29;
  const total = subtotal + shippingFee;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-16">
          <div className="text-center space-y-6">
            <ShoppingBag className="w-24 h-24 text-muted-foreground mx-auto" />
            <h1 className="text-3xl font-bold">Sepetiniz Boş</h1>
            <p className="text-muted-foreground">
              Henüz sepetinize ürün eklemediniz. Alışverişe başlamak için ürünlerimizi inceleyin.
            </p>
            <Button asChild>
              <Link to="/">Alışverişe Başla</Link>
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Alışveriş Sepetim</h1>
            <p className="text-muted-foreground">{cartItems.length} ürün</p>
          </div>
          <Button variant="ghost" asChild>
            <Link to="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Alışverişe Devam Et
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <Card key={item.id}>
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg border border-border"
                    />
                    
                    <div className="flex-1 space-y-2">
                      <div className="flex items-start justify-between">
                        <div>
                          <Badge variant="outline" className="text-xs mb-1">
                            {item.category}
                          </Badge>
                          <h3 className="font-semibold text-lg">{item.name}</h3>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className="text-xl font-bold text-primary">
                              {item.price.toLocaleString('tr-TR')}₺
                            </span>
                            {item.originalPrice && (
                              <span className="text-sm text-muted-foreground line-through">
                                {item.originalPrice.toLocaleString('tr-TR')}₺
                              </span>
                            )}
                          </div>
                        </div>
                        
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => removeItem(item.id)}
                          className="text-destructive hover:text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center border border-border rounded-lg">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => updateQuantity(item.id, -1)}
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                          <span className="px-4 py-2 min-w-12 text-center">
                            {item.quantity}
                          </span>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => updateQuantity(item.id, 1)}
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>
                        
                        <div className="text-right">
                          <span className="text-lg font-bold">
                            {(item.price * item.quantity).toLocaleString('tr-TR')}₺
                          </span>
                          {item.originalPrice && (
                            <p className="text-sm text-muted-foreground line-through">
                              {(item.originalPrice * item.quantity).toLocaleString('tr-TR')}₺
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            {/* Coupon */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4 flex items-center">
                  <Tag className="w-4 h-4 mr-2" />
                  İndirim Kuponu
                </h3>
                <div className="flex space-x-2">
                  <Input 
                    placeholder="Kupon kodunu girin"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                  />
                  <Button variant="outline">Uygula</Button>
                </div>
              </CardContent>
            </Card>

            {/* Summary */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Sipariş Özeti</h3>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Ara Toplam:</span>
                    <span>{subtotal.toLocaleString('tr-TR')}₺</span>
                  </div>
                  
                  {savings > 0 && (
                    <div className="flex justify-between text-success">
                      <span>İndirim:</span>
                      <span>-{savings.toLocaleString('tr-TR')}₺</span>
                    </div>
                  )}
                  
                  <div className="flex justify-between">
                    <span>Kargo:</span>
                    <span className={shippingFee === 0 ? "text-success" : ""}>
                      {shippingFee === 0 ? "ÜCRETSİZ" : `${shippingFee}₺`}
                    </span>
                  </div>
                  
                  {subtotal < 500 && (
                    <p className="text-sm text-muted-foreground">
                      500₺ ve üzeri siparişlerde kargo ücretsiz
                    </p>
                  )}
                  
                  <Separator />
                  
                  <div className="flex justify-between text-lg font-bold">
                    <span>Toplam:</span>
                    <span className="text-primary">{total.toLocaleString('tr-TR')}₺</span>
                  </div>
                </div>

                <Button className="w-full mt-6" size="lg" asChild>
                  <Link to="/checkout">
                    <CreditCard className="w-4 h-4 mr-2" />
                    Ödeme Sayfasına Git
                  </Link>
                </Button>

                {/* Trust badges */}
                <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-border">
                  <div className="flex items-center space-x-2 text-sm">
                    <Shield className="w-4 h-4 text-success" />
                    <span>Güvenli Ödeme</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Truck className="w-4 h-4 text-success" />
                    <span>Hızlı Teslimat</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Cart;