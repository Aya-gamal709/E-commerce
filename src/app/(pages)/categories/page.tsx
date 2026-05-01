import { Card, CardContent } from "@/components/ui/card";
import { apiServices } from "@/services/api";
import Link from "next/link";

export default async function Categories() {
    const category = await apiServices.getCategory();

    return (
        <div className="container mx-auto grid p-3 gap-10">
            <div className="grid gap-1">
                <h1 className='text-3xl sm:text-4xl font-bold tracking-tight'>Shop by Category</h1>
                <p className='text-black/80'>Browse our diverse collection of premium products.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {category.map((category) => {
                    return (
                        <Link key={category._id} href={`/categories/${category._id}`}>
                            <Card className="overflow-hidden cursor-pointer hover:scale-105 transition">
                                <img src={category.image} alt={category.name} className="w-full h-40 object-cover" />
                                <CardContent className="text-center font-semibold">
                                    {category.name}
                                </CardContent>
                            </Card>
                        </Link>
                    )
                })}
            </div>
        </div>
    );
}