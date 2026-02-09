
export interface SubCategory {
    label: string;
    to: string;
}

export interface Category {
    id: string;
    label: string;
    to: string;
    emphasis?: boolean;
    order: number;
    megaMenu?: boolean; // Can be used for larger dropdowns
    subItems?: SubCategory[];
}

const STORAGE_KEY = 'categories_db';

const DEFAULT_CATEGORIES: Category[] = [
    {
        id: '1',
        label: "ANASAYFA",
        to: "/",
        order: 1
    },
    {
        id: '2',
        label: "KLİPSLER",
        to: "/klipsler",
        order: 2,
        emphasis: true,
        subItems: [
            { label: "Tampon Klipsleri", to: "/kategori/klips/tampon" },
            { label: "Kapı Döşeme Klipsleri", to: "/kategori/klips/kapi" },
            { label: "Davlumbaz Klipsleri", to: "/kategori/klips/davlumbaz" },
            { label: "Gövde Klipsleri", to: "/kategori/klips/govde" },
        ]
    },
    {
        id: '3',
        label: "SOKETLER",
        to: "/kategori/soket",
        order: 3,
        subItems: [
            { label: "Enjektör Soketleri", to: "/kategori/soket/enjektor" },
            { label: "Sensör Soketleri", to: "/kategori/soket/sensor" },
            { label: "Far Soketleri", to: "/kategori/soket/far" },
        ]
    },
    {
        id: '4',
        label: "PDR",
        to: "/kategori/pdr",
        order: 4,
        subItems: [
            { label: "Boyasız Göçük Düzeltme", to: "/kategori/pdr" },
            { label: "PDR Işıkları", to: "/kategori/pdr/isik" },
            { label: "Silikonlar", to: "/kategori/pdr/silikon" },
        ]
    },
    {
        id: '5',
        label: "HIRDAVAT",
        to: "/kategori/hirdavat",
        order: 5,
        subItems: [
            { label: "Civatalar", to: "/kategori/hirdavat/civata" },
            { label: "El Aletleri", to: "/kategori/hirdavat/el-aletleri" },
            { label: "Sarf Malzemeleri", to: "/kategori/hirdavat/sarf" },
        ]
    },
    {
        id: '6',
        label: "KAPORTA",
        to: "/kategori/kaporta",
        order: 6,
        subItems: [
            { label: "Kaporta Aksamı", to: "/kategori/kaporta" },
            { label: "Plastik Tamir", to: "/kategori/kaporta/plastik-tamir" },
        ]
    },
    {
        id: '7',
        label: "DİĞER",
        to: "#",
        order: 7,
        subItems: [
            { label: "Elektrik Ürünleri", to: "/kategori/elektrik" },
            { label: "Araç Kozmetik", to: "/kategori/kozmetik" },
            { label: "Ses Yalıtım", to: "/kategori/ses-yalitim" },
            { label: "Silecekler", to: "/kategori/silecek" },
            { label: "Akü Takviye", to: "/kategori/aku" },
        ]
    },
    {
        id: '8',
        label: "İLETİŞİM",
        to: "/iletisim",
        order: 8
    }
];

export const categoryService = {
    getCategories: (): Category[] => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (!stored) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_CATEGORIES));
            return DEFAULT_CATEGORIES;
        }
        return JSON.parse(stored).sort((a: Category, b: Category) => a.order - b.order);
    },

    addCategory: (category: Category) => {
        const categories = categoryService.getCategories();
        categories.push(category);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(categories));
        return categories;
    },

    updateCategory: (id: string, updatedCategory: Partial<Category>) => {
        let categories = categoryService.getCategories();
        categories = categories.map(cat => cat.id === id ? { ...cat, ...updatedCategory } : cat);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(categories));
        return categories;
    },

    deleteCategory: (id: string) => {
        let categories = categoryService.getCategories();
        categories = categories.filter(cat => cat.id !== id);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(categories));
        return categories;
    },

    // Resets to default (useful for testing)
    resetCategories: () => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_CATEGORIES));
        return DEFAULT_CATEGORIES;
    }
};
