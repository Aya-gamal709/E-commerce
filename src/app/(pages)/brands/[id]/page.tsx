import { apiServices } from "@/services/api";
import BrandDetails from "./BrandDetails";


export default async function BrandPage({params}: {params: Promise<{ id: string}>}) {
    const brandId = await params.then((res) => res.id);
    const brand = await apiServices.getBrandById(brandId)
    
    return (
        <div className="container mx-auto p-4 space-y-8">
            <div className="flex items-center gap-5">
                <div>
                    <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">{brand.name}</h1>
                    <p className="text-black/80 mt-1">Shop {brand.name} products</p>
                </div>
            </div>
            <BrandDetails />
        </div>
    );
}