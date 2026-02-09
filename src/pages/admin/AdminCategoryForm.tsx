
import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowLeft, Save, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { categoryService, Category } from "@/services/categoryService";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const AdminCategoryForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = !!id;

    const [formData, setFormData] = useState<Category>({
        id: crypto.randomUUID(),
        label: "",
        to: "",
        order: 0,
        emphasis: false,
        subItems: []
    });

    useEffect(() => {
        if (isEdit) {
            const categories = categoryService.getCategories();
            const cat = categories.find(c => c.id === id);
            if (cat) {
                setFormData(cat);
            } else {
                toast.error("Kategori bulunamadı");
                navigate("/admin/categories");
            }
        } else {
            // Auto increment order
            const categories = categoryService.getCategories();
            const maxOrder = Math.max(...categories.map(c => c.order), 0);
            setFormData(prev => ({ ...prev, order: maxOrder + 1 }));
        }
    }, [id, isEdit, navigate]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.label || !formData.to) {
            toast.error("Lütfen zorunlu alanları doldurun");
            return;
        }

        try {
            if (isEdit) {
                categoryService.updateCategory(id!, formData);
                toast.success("Kategori güncellendi");
            } else {
                categoryService.addCategory(formData);
                toast.success("Kategori oluşturuldu");
            }
            // Force update header in other tabs/components
            window.dispatchEvent(new Event("storage"));
            navigate("/admin/categories");
        } catch (error) {
            toast.error("Bir hata oluştu");
        }
    };

    const handleSubItemChange = (index: number, field: 'label' | 'to', value: string) => {
        const newSubItems = [...(formData.subItems || [])];
        newSubItems[index] = { ...newSubItems[index], [field]: value };
        setFormData({ ...formData, subItems: newSubItems });
    };

    const addSubItem = () => {
        setFormData({
            ...formData,
            subItems: [...(formData.subItems || []), { label: "", to: "" }]
        });
    };

    const removeSubItem = (index: number) => {
        const newSubItems = [...(formData.subItems || [])];
        newSubItems.splice(index, 1);
        setFormData({ ...formData, subItems: newSubItems });
    };

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" asChild>
                    <Link to="/admin/categories">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                </Button>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">
                        {isEdit ? "Kategoriyi Düzenle" : "Yeni Kategori"}
                    </h1>
                    <p className="text-muted-foreground">
                        Menüde görünecek kategori detaylarını girin.
                    </p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Temel Bilgiler</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="label">Kategori Başlığı</Label>
                                <Input
                                    id="label"
                                    placeholder="Örn: Hırdavat"
                                    value={formData.label}
                                    onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="order">Sıralama (Menüdeki Yeri)</Label>
                                <Input
                                    id="order"
                                    type="number"
                                    value={formData.order}
                                    onChange={(e) => setFormData({ ...formData, order: Number(e.target.value) })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="to">Bağlantı Adresi (URL)</Label>
                            <Input
                                id="to"
                                placeholder="Örn: /kategori/hirdavat veya #"
                                value={formData.to}
                                onChange={(e) => setFormData({ ...formData, to: e.target.value })}
                            />
                            <p className="text-xs text-muted-foreground">Eğer ana bir kategori ise ve tıklanınca bir şey yapmasın istiyorsanız '#' koyun.</p>
                        </div>

                        <div className="flex items-center space-x-2 pt-2">
                            <Checkbox
                                id="emphasis"
                                checked={formData.emphasis}
                                onCheckedChange={(checked) => setFormData({ ...formData, emphasis: checked === true })}
                            />
                            <Label htmlFor="emphasis" className="cursor-pointer">
                                Öne Çıkar (Renkli/Farklı Göster)
                            </Label>
                        </div>
                    </CardContent>
                </Card>

                {/* Sub Items Management */}
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Alt Kategoriler</CardTitle>
                        <Button type="button" variant="outline" size="sm" onClick={addSubItem}>
                            <Plus className="w-4 h-4 mr-2" /> Ekle
                        </Button>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {(!formData.subItems || formData.subItems.length === 0) && (
                            <p className="text-sm text-gray-400 italic text-center py-4">Alt kategori bulunmuyor.</p>
                        )}

                        {formData.subItems?.map((item, index) => (
                            <div key={index} className="flex gap-3 items-end p-4 bg-gray-50 rounded-lg border">
                                <div className="flex-1 space-y-2">
                                    <Label className="text-xs">Başlık</Label>
                                    <Input
                                        value={item.label}
                                        onChange={(e) => handleSubItemChange(index, "label", e.target.value)}
                                        placeholder="Örn: Civatalar"
                                    />
                                </div>
                                <div className="flex-1 space-y-2">
                                    <Label className="text-xs">URL</Label>
                                    <Input
                                        value={item.to}
                                        onChange={(e) => handleSubItemChange(index, "to", e.target.value)}
                                        placeholder="Örn: /kategori/civata"
                                    />
                                </div>
                                <Button type="button" variant="destructive" size="icon" onClick={() => removeSubItem(index)}>
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                <div className="flex justify-end gap-4">
                    <Button type="button" variant="outline" asChild>
                        <Link to="/admin/categories">İptal</Link>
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

export default AdminCategoryForm;
