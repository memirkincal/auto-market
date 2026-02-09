import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, ShoppingCart, Heart } from "lucide-react";
import { Link } from "react-router-dom";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  category: string;
  inStock: boolean;
  isNew?: boolean;
  discount?: number;
}

const ProductCard = ({ 
  id,
  name, 
  price, 
  originalPrice, 
  rating, 
  reviewCount, 
  image, 
  category, 
  inStock, 
  isNew, 
  discount 
}: ProductCardProps) => {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 border-purple-200 overflow-hidden bg-gradient-to-br from-purple-50 to-purple-100">
      <div className="relative">
        <img 
          src={image} 
          alt={name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {isNew && <Badge variant="secondary" className="bg-accent text-accent-foreground">YENİ</Badge>}
          {discount && (
            <Badge variant="destructive" className="bg-destructive text-destructive-foreground">
              %{discount} İNDİRİM
            </Badge>
          )}
        </div>

        {/* Wishlist button */}
        <Button 
          variant="ghost" 
          size="sm" 
          className="absolute top-2 right-2 w-8 h-8 p-0 bg-white/80 hover:bg-white"
        >
          <Heart className="w-4 h-4" />
        </Button>

        {/* Stock status */}
        {!inStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <Badge variant="secondary" className="bg-muted text-muted-foreground">
              Stokta Yok
            </Badge>
          </div>
        )}
      </div>

      <CardContent className="p-4">
        <div className="space-y-2">
          <Badge variant="outline" className="text-xs">{category}</Badge>
          
          <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-getir-primary transition-colors">
            {name}
          </h3>

          {/* Rating */}
          <div className="flex items-center space-x-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`w-3 h-3 ${
                    i < Math.floor(rating) 
                      ? 'text-accent fill-accent' 
                      : 'text-muted-foreground'
                  }`} 
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">({reviewCount})</span>
          </div>

          {/* Price */}
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-getir-primary">
              {price.toLocaleString('tr-TR')}₺
            </span>
            {originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                {originalPrice.toLocaleString('tr-TR')}₺
              </span>
            )}
            {discount && (
              <span className="ml-1 text-sm font-semibold text-getir-accent">%{discount} İNDİRİM</span>
            )}
          </div>

          {/* Add to cart button */}
          <Button 
            className="w-full mt-3" 
            disabled={!inStock}
            variant={inStock ? "default" : "secondary"}
            asChild={inStock}
          >
            {inStock ? (
              <Link to={`/product/${id}`}>
                <ShoppingCart className="w-4 h-4 mr-2" />
                Detayları Gör
              </Link>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4 mr-2" />
                Stokta Yok
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;