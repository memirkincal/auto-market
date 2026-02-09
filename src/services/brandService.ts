
export interface Brand {
    id: string;
    name: string;
    order: number;
    logo?: string;
}

const STORAGE_KEY = 'brands_db';

const DEFAULT_BRANDS: Brand[] = [
    { id: '1', name: "Audi", order: 1 },
    { id: '2', name: "Volkswagen", order: 2 },
    { id: '3', name: "Bmw", order: 3 },
    { id: '4', name: "Mercedes", order: 4 },
    { id: '5', name: "Fiat", order: 5 },
    { id: '6', name: "Ford", order: 6 },
    { id: '7', name: "Renault", order: 7 },
    { id: '8', name: "Hyundai", order: 8 },
    { id: '9', name: "Toyota", order: 9 },
    { id: '10', name: "Honda", order: 10 },
    { id: '11', name: "Peugeot", order: 11 },
    { id: '12', name: "Citroen", order: 12 },
    { id: '13', name: "Opel", order: 13 },
    { id: '14', name: "Chevrolet", order: 14 },
    { id: '15', name: "Kia", order: 15 },
    { id: '16', name: "Seat", order: 16 },
    { id: '17', name: "Skoda", order: 17 },
    { id: '18', name: "Nissan", order: 18 },
    { id: '19', name: "Mazda", order: 19 },
    { id: '20', name: "Suzuki", order: 20 },
];

export const brandService = {
    getBrands: (): Brand[] => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (!stored) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_BRANDS));
            return DEFAULT_BRANDS;
        }
        return JSON.parse(stored).sort((a: Brand, b: Brand) => a.order - b.order);
    },

    addBrand: (brand: Brand) => {
        const brands = brandService.getBrands();
        brands.push(brand);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(brands));
        return brands;
    },

    updateBrand: (id: string, updatedBrand: Partial<Brand>) => {
        let brands = brandService.getBrands();
        brands = brands.map(b => b.id === id ? { ...b, ...updatedBrand } : b);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(brands));
        return brands;
    },

    deleteBrand: (id: string) => {
        let brands = brandService.getBrands();
        brands = brands.filter(b => b.id !== id);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(brands));
        return brands;
    },

    // Resets to default
    resetBrands: () => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_BRANDS));
        return DEFAULT_BRANDS;
    }
};
