
import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Save } from "lucide-react";
import { toast } from "sonner";
import { brandService, Brand } from "@/services/brandService";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const AdminBrandForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = !!id;

    const [formData, setFormData] = useState<Brand>({
        id: crypto.randomUUID(),
        name: "",
        order: 0,
        logo: ""
    });

    useEffect(() => {
        if (isEdit) {
            const brands = brandService.getBrands();
            const brand = brands.find(b => b.id === id);
            if (brand) {
                setFormData(brand);
            } else {
                toast.error("Marka bulunamadı");
                navigate("/admin/brands");
            }
        } else {
            // Auto increment order
            const brands = brandService.getBrands();
            const maxOrder = Math.max(...brands.map(b => b.order), 0);
            setFormData(prev => ({ ...prev, order: maxOrder + 1 }));
        }
    }, [id, isEdit, navigate]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name) {
            toast.error("Lütfen marka adını girin");
            return;
        }

        try {
            if (isEdit) {
                brandService.updateBrand(id!, formData);
                toast.success("Marka güncellendi");
            } else {
                brandService.addBrand(formData);
                toast.success("Marka oluşturuldu");
            }
            window.dispatchEvent(new Event("storage"));
            navigate("/admin/brands");
        } catch (error) {
            toast.error("Bir hata oluştu");
        }
    };

    return (
        <div className="space-y-6 max-w-2xl mx-auto">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" asChild>
                    <Link to="/admin/brands">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                </Button>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">
                        {isEdit ? "Markayı Düzenle" : "Yeni Marka"}
                    </h1>
                    <p className="text-muted-foreground">
                        Marka detaylarını girin.
                    </p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Marka Bilgileri</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Marka Adı</Label>
                            <Input
                                id="name"
                                placeholder="Örn: BMW"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="order">Sıralama</Label>
                            <Input
                                id="order"
                                type="number"
                                value={formData.order}
                                onChange={(e) => setFormData({ ...formData, order: Number(e.target.value) })}
                            />
                        </div>

                        {/* Logo URL handling if needed later */}
                    </CardContent>
                </Card>

                <div className="flex justify-end gap-4">
                    <Button type="button" variant="outline" asChild>
                        <Link to="/admin/brands">İptal</Link>
                    </Button>
                    <Button type="submit" className="bg-primary hover:bg-primary/90">
                        <Save className="w-4 h-4 mr-2" />
                        {isEdit ? "Güncelle" : "Kaydet"}
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default AdminBrandForm;
