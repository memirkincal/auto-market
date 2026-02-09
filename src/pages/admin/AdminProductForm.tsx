
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { productService, Product } from "@/services/productService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";
import { categoryService } from "@/services/categoryService";
import { brandService } from "@/services/brandService";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

const AdminProductForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditing = !!id;

    const [formData, setFormData] = useState<Partial<Product>>({
        name: "",
        brand: "",
        category: "",
        price: 0,
        discount: 0,
        inStock: true,
        isNew: false,
        description: "",
        image: `https://picsum.photos/seed/${Date.now()}/400/300`, // random image for new products
        rating: 0,
        reviewCount: 0,
        quantity: 0,
        stockCode: "",
    });

    useEffect(() => {
        if (isEditing && id) {
            const product = productService.getProductById(id);
            if (product) {
                setFormData(product);
            } else {
                toast.error("Ürün bulunamadı");
                navigate("/admin/products");
            }
        }
    }, [id, isEditing, navigate]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === "number" ? Number(value) : value
        }));
    };

    const handleCheckboxChange = (name: string, checked: boolean) => {
        setFormData(prev => ({
            ...prev,
            [name]: checked
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        try {
            if (isEditing && id) {
                productService.updateProduct(id, formData);
                toast.success("Ürün güncellendi");
            } else {
                productService.addProduct(formData as Omit<Product, "id">);
                toast.success("Ürün eklendi");
            }
            navigate("/admin/products");
        } catch (error) {
            toast.error("Bir hata oluştu");
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <Button variant="outline" size="icon" onClick={() => navigate("/admin/products")}>
                    <ArrowLeft className="h-4 w-4" />
                </Button>
                <h2 className="text-3xl font-bold tracking-tight">
                    {isEditing ? "Ürünü Düzenle" : "Yeni Ürün Ekle"}
                </h2>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Ürün Bilgileri</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="name">Ürün Adı</Label>
                                <Input
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="brand">Marka</Label>
                                <Select
                                    value={formData.brand}
                                    onValueChange={(value) => setFormData(prev => ({ ...prev, brand: value }))}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Marka Seçin" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {brandService.getBrands().map((brand) => (
                                            <SelectItem key={brand.id} value={brand.name}>
                                                {brand.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="category">Kategori</Label>
                                <Select
                                    value={formData.category}
                                    onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Kategori Seçin" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {categoryService.getCategories().map((cat) => (
                                            cat.subItems && cat.subItems.length > 0 ? (
                                                <SelectGroup key={cat.id}>
                                                    <SelectLabel className="pl-2 py-1 font-bold text-primary">{cat.label}</SelectLabel>
                                                    {cat.subItems.map((sub, idx) => (
                                                        <SelectItem key={`${cat.id}-${idx}`} value={sub.label}>
                                                            {sub.label}
                                                        </SelectItem>
                                                    ))}
                                                </SelectGroup>
                                            ) : (
                                                <SelectItem key={cat.id} value={cat.label}>
                                                    {cat.label}
                                                </SelectItem>
                                            )
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="price">Fiyat (₺)</Label>
                                <Input
                                    id="price"
                                    name="price"
                                    type="number"
                                    min="0"
                                    value={formData.price}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="discount">İndirim Oranı (%)</Label>
                                <Input
                                    id="discount"
                                    name="discount"
                                    type="number"
                                    min="0"
                                    max="100"
                                    value={formData.discount || 0}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="quantity">Stok Adedi</Label>
                                <Input
                                    id="quantity"
                                    name="quantity"
                                    type="number"
                                    min="0"
                                    value={formData.quantity || 0}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="stockCode">Stok Kodu</Label>
                                <Input
                                    id="stockCode"
                                    name="stockCode"
                                    value={formData.stockCode || ""}
                                    onChange={handleChange}
                                    placeholder="Örn: STK-1234"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="image">Resim URL</Label>
                                <Input
                                    id="image"
                                    name="image"
                                    value={formData.image}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">Açıklama</Label>
                            <Textarea
                                id="description"
                                name="description"
                                value={formData.description || ""}
                                onChange={handleChange}
                                rows={4}
                            />
                        </div>

                        <div className="flex gap-6">
                            <div className="flex items-center space-x-2">
                                <Checkbox
                                    id="inStock"
                                    checked={formData.inStock}
                                    onCheckedChange={(checked) => handleCheckboxChange("inStock", checked as boolean)}
                                />
                                <Label htmlFor="inStock">Stokta Var</Label>
                            </div>

                            <div className="flex items-center space-x-2">
                                <Checkbox
                                    id="isNew"
                                    checked={formData.isNew}
                                    onCheckedChange={(checked) => handleCheckboxChange("isNew", checked as boolean)}
                                />
                                <Label htmlFor="isNew">Yeni Ürün</Label>
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <Button type="submit" size="lg">
                                {isEditing ? "Güncelle" : "Kaydet"}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
};

export default AdminProductForm;
