import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Wrench, Droplets, Filter, Battery, Sparkles, Settings } from "lucide-react";

const categories = [
  {
    id: 1,
    name: "Motor Yağları",
    description: "Kaliteli motor yağları ve sıvılar",
    icon: Droplets,
    productCount: "150+ Ürün",
    color: "text-blue-600"
  },
  {
    id: 2,
    name: "Fren Sistemi",
    description: "Fren balata, disk ve parçaları",
    icon: Settings,
    productCount: "80+ Ürün", 
    color: "text-red-600"
  },
  {
    id: 3,
    name: "Filtreler",
    description: "Hava, yağ ve yakıt filtreleri",
    icon: Filter,
    productCount: "200+ Ürün",
    color: "text-green-600"
  },
  {
    id: 4,
    name: "Aküler",
    description: "Güvenilir akü markaları",
    icon: Battery,
    productCount: "45+ Ürün",
    color: "text-yellow-600"
  },
  {
    id: 5,
    name: "Araç Kozmetik",
    description: "Temizlik ve bakım ürünleri",
    icon: Sparkles,
    productCount: "120+ Ürün",
    color: "text-purple-600"
  },
  {
    id: 6,
    name: "Yedek Parça",
    description: "Orijinal ve yan sanayi parçalar",
    icon: Wrench,
    productCount: "500+ Ürün",
    color: "text-orange-600"
  }
];

const CategoriesSection = () => {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Ürün Kategorileri
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Aracınız için ihtiyacınız olan tüm parça ve ürünleri kategorilere göre keşfedin.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <Card key={category.id} className="group hover:shadow-lg transition-all duration-300 cursor-pointer border-border">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <IconComponent className={`w-6 h-6 ${category.color}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
                        {category.name}
                      </h3>
                      <p className="text-muted-foreground text-sm mt-1 mb-3">
                        {category.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-primary">
                          {category.productCount}
                        </span>
                        <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Tüm Kategorileri Görüntüle
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;