
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Plus,
    Search,
    Pencil,
    Trash2,
    FolderTree
} from "lucide-react";
import { toast } from "sonner";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { categoryService, Category } from "@/services/categoryService";

const AdminCategories = () => {
    const [categories, setCategories] = useState<Category[]>([]);
    const [query, setQuery] = useState("");
    const [deleteId, setDeleteId] = useState<string | null>(null);

    useEffect(() => {
        loadCategories();
    }, []);

    const loadCategories = () => {
        setCategories(categoryService.getCategories());
    };

    const handleDelete = () => {
        if (deleteId) {
            categoryService.deleteCategory(deleteId);
            loadCategories();
            setDeleteId(null);
            toast.success("Kategori başarıyla silindi");
            // Force update header in other tabs/components
            window.dispatchEvent(new Event("storage"));
        }
    };

    const filteredCategories = categories.filter(cat =>
        cat.label.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Kategoriler</h1>
                    <p className="text-muted-foreground">
                        Site menüsünü ve kategorileri yönetin.
                    </p>
                </div>
                <Button asChild>
                    <Link to="/admin/categories/new">
                        <Plus className="mr-2 h-4 w-4" /> Yeni Kategori
                    </Link>
                </Button>
            </div>

            <div className="flex items-center space-x-2 bg-white p-4 rounded-lg shadow-sm border">
                <Search className="text-muted-foreground w-5 h-5" />
                <Input
                    placeholder="Kategori ara..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="border-none shadow-none focus-visible:ring-0"
                />
            </div>

            <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[100px]">Sıra</TableHead>
                            <TableHead>Kategori Adı</TableHead>
                            <TableHead>Yönlendirme (URL)</TableHead>
                            <TableHead>Alt Menü</TableHead>
                            <TableHead className="text-right">İşlemler</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredCategories.length > 0 ? (
                            filteredCategories.map((cat) => (
                                <TableRow key={cat.id}>
                                    <TableCell className="font-medium">
                                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gray-100 text-xs">
                                            {cat.order}
                                        </span>
                                    </TableCell>
                                    <TableCell className="font-medium flex items-center gap-2">
                                        <FolderTree className="w-4 h-4 text-blue-500" />
                                        {cat.label}
                                        {cat.emphasis && (
                                            <span className="text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded-full uppercase font-bold">Özel</span>
                                        )}
                                    </TableCell>
                                    <TableCell className="text-muted-foreground text-sm font-mono">{cat.to}</TableCell>
                                    <TableCell>
                                        <span className="text-xs px-2 py-1 rounded bg-gray-50 border">
                                            {cat.subItems?.length || 0} Alt Kategori
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex items-center justify-end space-x-2">
                                            <Button variant="ghost" size="icon" asChild>
                                                <Link to={`/admin/categories/edit/${cat.id}`}>
                                                    <Pencil className="w-4 h-4 text-blue-600" />
                                                </Link>
                                            </Button>

                                            <AlertDialog>
                                                <AlertDialogTrigger asChild>
                                                    <Button variant="ghost" size="icon" onClick={() => setDeleteId(cat.id)}>
                                                        <Trash2 className="w-4 h-4 text-red-600" />
                                                    </Button>
                                                </AlertDialogTrigger>
                                                <AlertDialogContent>
                                                    <AlertDialogHeader>
                                                        <AlertDialogTitle>Kategoriyi silmek istiyor musunuz?</AlertDialogTitle>
                                                        <AlertDialogDescription>
                                                            "{cat.label}" kategorisi silinecek. Bu işlem geri alınamaz ve menüden kaldırılacaktır.
                                                        </AlertDialogDescription>
                                                    </AlertDialogHeader>
                                                    <AlertDialogFooter>
                                                        <AlertDialogCancel onClick={() => setDeleteId(null)}>İptal</AlertDialogCancel>
                                                        <AlertDialogAction onClick={handleDelete} className="bg-red-600 hover:bg-red-700">
                                                            Evet, Sil
                                                        </AlertDialogAction>
                                                    </AlertDialogFooter>
                                                </AlertDialogContent>
                                            </AlertDialog>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={5} className="h-24 text-center">
                                    Sonuç bulunamadı.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
};

export default AdminCategories;
