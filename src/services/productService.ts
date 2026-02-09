
export interface Product {
    id: string;
    name: string;
    price: number;
    originalPrice?: number;
    rating: number;
    reviewCount: number;
    image: string;
    category: string;
    brand: string;
    inStock: boolean;
    isNew: boolean;
    discount?: number;
    description?: string;
    stockCode?: string;
    quantity: number;
}

const STORAGE_KEY = "detay_oto_products";

const generateInitialProducts = (): Product[] => {
    const categories = [
        "Motor Yağları", "Fren Sistemi", "Filtreler", "Aküler",
        "Araç Kozmetik", "Yedek Parça", "Elektrik", "Süspansiyon",
        "Egzoz Sistemi", "Klima", "Cam & Ayna", "Lastik & Jant"
    ];

    const brands = [
        "Castrol", "Mobil", "Shell", "Total", "Bosch", "Valeo",
        "Continental", "Brembo", "Bilstein", "Monroe", "Mann", "Hengst"
    ];

    const productNames = [
        "Motor Yağı", "Fren Balata", "Hava Filtresi", "Akü", "Oto Şampuanı",
        "Fren Diski", "Yağ Filtresi", "Klima Filtresi", "Amortisör", "Egzoz Borusu",
        "Cam Temizleyici", "Lastik", "Jant", "Fren Hidroliği", "Soğutma Sıvısı",
        "Direksiyon Hidroliği", "Transmisyon Yağı", "Diferansiyel Yağı", "Fren Hortumu",
        "Klima Gazı", "Cam Sileceği", "Far Ampulü", "Sinyal Ampulü", "Stop Ampulü"
    ];

    return Array.from({ length: 50 }, (_, idx) => {
        const id = `product-${idx + 1}`;
        const category = categories[Math.floor(Math.random() * categories.length)];
        const brand = brands[Math.floor(Math.random() * brands.length)];
        const productName = productNames[Math.floor(Math.random() * productNames.length)];
        const price = Math.floor(50 + Math.random() * 950);
        const originalPrice = Math.random() > 0.3 ? price + Math.floor(20 + Math.random() * 200) : undefined;
        const discount = originalPrice ? Math.max(5, Math.min(50, Math.round(((originalPrice - price) / originalPrice) * 100))) : undefined;
        const rating = 3.5 + Math.random() * 1.5;
        const reviewCount = Math.floor(10 + Math.random() * 200);
        const inStock = Math.random() > 0.1;
        const isNew = Math.random() > 0.7;

        return {
            id,
            name: `${brand} ${productName} ${Math.floor(1000 + Math.random() * 9000)}`,
            price,
            originalPrice,
            rating: Math.round(rating * 10) / 10,
            reviewCount,
            image: `https://picsum.photos/seed/${id}/400/300`,
            category,
            brand,
            inStock,
            isNew,
            discount,
            description: "Bu ürün aracınız için mükemmel performans ve dayanıklılık sunar. En yüksek kalite standartlarında üretilmiştir.",
            stockCode: `STK-${Math.floor(10000 + Math.random() * 90000)}`,
            quantity: Math.floor(Math.random() * 100)
        };
    });
};

export const productService = {
    getProducts: (): Product[] => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (!stored) {
            const initial = generateInitialProducts();
            localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
            return initial;
        }
        return JSON.parse(stored);
    },

    getProductById: (id: string): Product | undefined => {
        const products = productService.getProducts();
        return products.find(p => p.id === id);
    },

    addProduct: (product: Omit<Product, "id">): Product => {
        const products = productService.getProducts();
        const newProduct = { ...product, id: `product-${Date.now()}` };
        products.unshift(newProduct);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
        return newProduct;
    },

    updateProduct: (id: string, updates: Partial<Product>): Product | null => {
        const products = productService.getProducts();
        const index = products.findIndex(p => p.id === id);
        if (index === -1) return null;

        const updatedProduct = { ...products[index], ...updates };
        products[index] = updatedProduct;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
        return updatedProduct;
    },

    deleteProduct: (id: string): boolean => {
        const products = productService.getProducts();
        const filtered = products.filter(p => p.id !== id);
        if (filtered.length === products.length) return false;

        localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
        return true;
    }
};
