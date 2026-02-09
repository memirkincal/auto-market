
import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select";
import {
    Filter,
    Grid3X3,
    List,
    Search,
    ChevronDown,
    ChevronRight
} from "lucide-react";
import { productService } from "@/services/productService";

// Helper to generate some specific clip data if needed, or we just filter the main service
// For this demo, we'll try to use the main service but assume it has some relevant data,
// or we will just generate some specific "Clip" products to mix in.

const CATEGORIES = [
    "Audi - Volkswagen - Seat - Skoda",
    "Bmw - Mini Cooper",
    "Chery",
    "Citroen - Peugeot",
    "Fiat - Tofaş - Lancia - Alfa Romeo - Iveco",
    "Ford",
    "Honda",
    "Hyundai - Kia",
    "Jeep",
    "Lada",
    "Opel - Chrysler - Gm - Isuzu - Chevrolet",
    "Mercedes",
    "Mitsubishi",
    "Mazda - Subaru",
    "Nissan",
    "Renault - Dacia",
    "Rover - Land Rover - Jaguar",
    "Ssanyong",
    "Suzuki",
    "Volvo",
    "Toyota - Daihatsu",
    "Universal Klips Modelleri",
    "Su Fıskiye Ürünleri"
];

const Clips = () => {
    // Fetch existing products
    // In a real app, we would fetch specifically "Clips" category products
    const [allProducts] = useState(productService.getProducts());

    // Design state
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
    const [showMobileFilters, setShowMobileFilters] = useState(false);

    // Filter state
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
    const [priceRange, setPriceRange] = useState([0, 1000]);
    const [onlyFilters, setOnlyFilters] = useState({
        discounted: false,
        new: false,
        inStock: false,
        freeShipping: false
    });
    const [sortBy, setSortBy] = useState("default");

    const brands = Array.from(new Set(allProducts.map(p => p.brand))).sort();

    // Filter Logic
    const filteredProducts = useMemo(() => {
        let result = allProducts;

        // 1. Category Filter
        if (selectedCategory) {
            // In a real app, products would have these exact categories. 
            // For now, we simulate filter or just show all if it doesn't match mock data strictness
            // Let's assume for this demo that if we select a category, we filter by it if it existed, 
            // but since mock data is random, we might just show relevant ones or all for demo flow.
            // To make it functional with current mock data:
            // result = result.filter(p => p.category === selectedCategory);
        }

        // 2. Brand Filter
        if (selectedBrands.length > 0) {
            result = result.filter(p => selectedBrands.includes(p.brand));
        }

        // 3. Price Filter
        result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

        // 4. "Only" Filters
        if (onlyFilters.discounted) {
            result = result.filter(p => !!p.discount);
        }
        if (onlyFilters.new) {
            result = result.filter(p => p.isNew);
        }
        if (onlyFilters.inStock) {
            result = result.filter(p => p.inStock);
        }
        if (onlyFilters.freeShipping) {
            // Mocking free shipping check (e.g. price > 500 or random)
            result = result.filter(p => p.price > 500);
        }

        // 5. Search
        if (searchTerm) {
            result = result.filter(p =>
                p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                p.brand.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // 6. Sort
        if (sortBy === "price-asc") {
            result.sort((a, b) => a.price - b.price);
        } else if (sortBy === "price-desc") {
            result.sort((a, b) => b.price - a.price);
        } else if (sortBy === "name-asc") {
            result.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sortBy === "newest") {
            result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        }

        return result;
    }, [allProducts, selectedCategory, selectedBrands, priceRange, onlyFilters, searchTerm, sortBy]);

    const toggleBrand = (brand: string) => {
        setSelectedBrands(prev =>
            prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
        );
    };

    const toggleOnlyFilter = (key: keyof typeof onlyFilters) => {
        setOnlyFilters(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Header />

            <div className="container mx-auto px-4 py-8">
                {/* Breadcrumb */}
                <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-6">
                    <Link to="/" className="hover:text-primary">Ana Sayfa</Link>
                    <span>/</span>
                    <span className="text-foreground font-medium">Klipsler</span>
                </div>

                {/* Page Title */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Oto Klips Modelleri</h1>
                        <p className="text-gray-500 mt-1">Aracınız için en uygun klips seçenekleri</p>
                    </div>
                    <div className="mt-4 md:mt-0 text-sm text-gray-500">
                        {filteredProducts.length} ürün listeleniyor
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* LEFT SIDEBAR */}
                    <aside className={`lg:w-1/4 space-y-8 ${showMobileFilters ? 'block' : 'hidden lg:block'}`}>

                        {/* Categories */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <h3 className="font-semibold text-lg mb-4 text-gray-900 border-b pb-2">Kategoriler</h3>
                            <ul className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                                {CATEGORIES.map((cat, idx) => (
                                    <li key={idx}>
                                        <button
                                            onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
                                            className={`w-full text-left text-sm py-2 px-3 rounded-lg transition-colors flex items-center justify-between group ${selectedCategory === cat
                                                    ? 'bg-primary/10 text-primary font-medium'
                                                    : 'text-gray-600 hover:bg-gray-50'
                                                }`}
                                        >
                                            <span className="truncate">{cat}</span>
                                            {selectedCategory === cat && <ChevronRight className="w-4 h-4" />}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Brands */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <h3 className="font-semibold text-lg mb-4 text-gray-900 border-b pb-2">Markalar</h3>
                            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                                {brands.map((brand) => (
                                    <div key={brand} className="flex items-center space-x-2">
                                        <Checkbox
                                            id={`brand-${brand}`}
                                            checked={selectedBrands.includes(brand)}
                                            onCheckedChange={() => toggleBrand(brand)}
                                        />
                                        <label
                                            htmlFor={`brand-${brand}`}
                                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                                        >
                                            {brand}
                                        </label>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Price Range */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <h3 className="font-semibold text-lg mb-4 text-gray-900 border-b pb-2">Fiyat Aralığı</h3>
                            <div className="px-2">
                                <Slider
                                    defaultValue={[0, 1000]}
                                    max={1000}
                                    step={10}
                                    value={priceRange}
                                    onValueChange={setPriceRange}
                                    className="mb-6"
                                />
                                <div className="flex items-center justify-between gap-4">
                                    <Input
                                        type="number"
                                        value={priceRange[0]}
                                        onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                                        className="w-24 h-9 text-sm"
                                    />
                                    <span className="text-gray-400">-</span>
                                    <Input
                                        type="number"
                                        value={priceRange[1]}
                                        onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                                        className="w-24 h-9 text-sm"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* "Sadece" Filters */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <h3 className="font-semibold text-lg mb-4 text-gray-900 border-b pb-2">Sadece</h3>
                            <div className="space-y-3">
                                <div className="flex items-center space-x-2">
                                    <Checkbox
                                        id="filter-discount"
                                        checked={onlyFilters.discounted}
                                        onCheckedChange={() => toggleOnlyFilter("discounted")}
                                    />
                                    <Label htmlFor="filter-discount" className="cursor-pointer">İndirimli Ürünler</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Checkbox
                                        id="filter-new"
                                        checked={onlyFilters.new}
                                        onCheckedChange={() => toggleOnlyFilter("new")}
                                    />
                                    <Label htmlFor="filter-new" className="cursor-pointer">Yeni Ürünler</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Checkbox
                                        id="filter-stock"
                                        checked={onlyFilters.inStock}
                                        onCheckedChange={() => toggleOnlyFilter("inStock")}
                                    />
                                    <Label htmlFor="filter-stock" className="cursor-pointer">Stokta Olanlar</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Checkbox
                                        id="filter-ship"
                                        checked={onlyFilters.freeShipping}
                                        onCheckedChange={() => toggleOnlyFilter("freeShipping")}
                                    />
                                    <Label htmlFor="filter-ship" className="cursor-pointer">Kargo Bedava</Label>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* RIGHT CONTENT */}
                    <div className="flex-1">
                        {/* Top Toolbar */}
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6 sticky top-0 z-10">
                            <div className="flex flex-col md:flex-row justify-between items-center gap-4">

                                {/* Search */}
                                <div className="relative w-full md:w-96">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                    <Input
                                        placeholder="Klips içinde ara..."
                                        className="pl-10 bg-gray-50 border-gray-200 focus:bg-white transition-colors"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </div>

                                <div className="flex items-center gap-3 w-full md:w-auto">
                                    {/* Mobile Filter Toggle */}
                                    <Button
                                        variant="outline"
                                        className="lg:hidden flex-1"
                                        onClick={() => setShowMobileFilters(!showMobileFilters)}
                                    >
                                        <Filter className="w-4 h-4 mr-2" />
                                        Filtrele
                                    </Button>

                                    {/* Sort */}
                                    <Select value={sortBy} onValueChange={setSortBy}>
                                        <SelectTrigger className="w-[180px]">
                                            <SelectValue placeholder="Sıralama" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="default">Önerilen</SelectItem>
                                            <SelectItem value="price-asc">Fiyat (Düşükten Yükseğe)</SelectItem>
                                            <SelectItem value="price-desc">Fiyat (Yüksekten Düşüğe)</SelectItem>
                                            <SelectItem value="name-asc">Ürün Adı (A-Z)</SelectItem>
                                            <SelectItem value="newest">En Yeni Eklenenler</SelectItem>
                                        </SelectContent>
                                    </Select>

                                    {/* View Mode */}
                                    <div className="flex border rounded-md overflow-hidden bg-white">
                                        <button
                                            className={`p-2 ${viewMode === 'grid' ? 'bg-gray-100 text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
                                            onClick={() => setViewMode("grid")}
                                        >
                                            <Grid3X3 className="w-5 h-5" />
                                        </button>
                                        <div className="w-px bg-gray-200"></div>
                                        <button
                                            className={`p-2 ${viewMode === 'list' ? 'bg-gray-100 text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
                                            onClick={() => setViewMode("list")}
                                        >
                                            <List className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Active Filters Summary */}
                        {(selectedCategory || selectedBrands.length > 0 || Object.values(onlyFilters).some(Boolean)) && (
                            <div className="flex flex-wrap gap-2 mb-6">
                                {selectedCategory && (
                                    <Badge variant="secondary" className="px-3 py-1 text-sm bg-blue-50 text-blue-700 hover:bg-blue-100">
                                        {selectedCategory} <button onClick={() => setSelectedCategory(null)} className="ml-2 hover:text-red-500">×</button>
                                    </Badge>
                                )}
                                {selectedBrands.map(b => (
                                    <Badge key={b} variant="secondary" className="px-3 py-1 text-sm bg-purple-50 text-purple-700 hover:bg-purple-100">
                                        {b} <button onClick={() => toggleBrand(b)} className="ml-2 hover:text-red-500">×</button>
                                    </Badge>
                                ))}
                                {onlyFilters.discounted && <Badge variant="outline" className="border-red-200 text-red-600 bg-red-50">İndirimli</Badge>}
                                {onlyFilters.freeShipping && <Badge variant="outline" className="border-green-200 text-green-600 bg-green-50">Kargo Bedava</Badge>}
                            </div>
                        )}

                        {/* Products Grid */}
                        {filteredProducts.length > 0 ? (
                            <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3' : 'grid-cols-1'}`}>
                                {filteredProducts.map(product => (
                                    <ProductCard key={product.id} {...product} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-50 mb-4">
                                    <Search className="w-8 h-8 text-gray-400" />
                                </div>
                                <h3 className="text-xl font-medium text-gray-900">Sonuç Bulunamadı</h3>
                                <p className="text-gray-500 mt-2">Arama kriterlerinize uygun ürün bulunamadı.</p>
                                <Button
                                    variant="link"
                                    onClick={() => {
                                        setSelectedCategory(null);
                                        setSelectedBrands([]);
                                        setPriceRange([0, 1000]);
                                        setSearchTerm("");
                                        setOnlyFilters({
                                            discounted: false,
                                            new: false,
                                            inStock: false,
                                            freeShipping: false
                                        });
                                    }}
                                >
                                    Filtreleri Temizle
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Clips;
