import { Card, CardContent } from "@/components/ui/card";
import { apiServices } from "@/services/api";
import Link from "next/link";

export default async function Brands() {
    const brands = await apiServices.getBrands();
    return (
        <div className="container mx-auto grid p-3 gap-10">
            <div className="grid gap-1">
                <h1 className='text-3xl sm:text-4xl font-bold tracking-tight'>Top Brands</h1>
                <p className='text-black/80'>Shop from your favorite brands</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                {brands.map((brand) => (
                    <Link key={brand._id} href={`/brands/${brand._id}`}>
                        <Card className="flex items-center justify-center p-4 cursor-pointer hover:shadow-lg transition">
                            <CardContent className="flex flex-col items-center gap-2">
                                <img src={brand.image} alt={brand.name} className="h-12 object-contain" />
                                <p className="text-sm font-medium">{brand.name}</p>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    );
}