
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
    Tag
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
import { brandService, Brand } from "@/services/brandService";

const AdminBrands = () => {
    const [brands, setBrands] = useState<Brand[]>([]);
    const [query, setQuery] = useState("");
    const [deleteId, setDeleteId] = useState<string | null>(null);

    useEffect(() => {
        loadBrands();
    }, []);

    const loadBrands = () => {
        setBrands(brandService.getBrands());
    };

    const handleDelete = () => {
        if (deleteId) {
            brandService.deleteBrand(deleteId);
            loadBrands();
            setDeleteId(null);
            toast.success("Marka başarıyla silindi");
            window.dispatchEvent(new Event("storage"));
        }
    };

    const filteredBrands = brands.filter(b =>
        b.name.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Markalar</h1>
                    <p className="text-muted-foreground">
                        Ürün markalarını yönetin.
                    </p>
                </div>
                <Button asChild>
                    <Link to="/admin/brands/new">
                        <Plus className="mr-2 h-4 w-4" /> Yeni Marka
                    </Link>
                </Button>
            </div>

            <div className="flex items-center space-x-2 bg-white p-4 rounded-lg shadow-sm border">
                <Search className="text-muted-foreground w-5 h-5" />
                <Input
                    placeholder="Marka ara..."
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
                            <TableHead>Marka Adı</TableHead>
                            <TableHead className="text-right">İşlemler</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredBrands.length > 0 ? (
                            filteredBrands.map((brand) => (
                                <TableRow key={brand.id}>
                                    <TableCell className="font-medium">
                                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gray-100 text-xs">
                                            {brand.order}
                                        </span>
                                    </TableCell>
                                    <TableCell className="font-medium flex items-center gap-2">
                                        <Tag className="w-4 h-4 text-purple-500" />
                                        {brand.name}
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex items-center justify-end space-x-2">
                                            <Button variant="ghost" size="icon" asChild>
                                                <Link to={`/admin/brands/edit/${brand.id}`}>
                                                    <Pencil className="w-4 h-4 text-blue-600" />
                                                </Link>
                                            </Button>

                                            <AlertDialog>
                                                <AlertDialogTrigger asChild>
                                                    <Button variant="ghost" size="icon" onClick={() => setDeleteId(brand.id)}>
                                                        <Trash2 className="w-4 h-4 text-red-600" />
                                                    </Button>
                                                </AlertDialogTrigger>
                                                <AlertDialogContent>
                                                    <AlertDialogHeader>
                                                        <AlertDialogTitle>Markayı silmek istiyor musunuz?</AlertDialogTitle>
                                                        <AlertDialogDescription>
                                                            "{brand.name}" markası silinecek.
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
                                <TableCell colSpan={3} className="h-24 text-center">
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

export default AdminBrands;
