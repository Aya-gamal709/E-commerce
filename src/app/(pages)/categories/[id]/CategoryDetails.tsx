"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { apiServices } from "@/services/api";
import { Product } from "@/interfaces/Product";
import { ProductCard } from "@/components/products/ProductCard";

export default function CategoryDetails() {
    const params = useParams();
    const categoryId = params?.id as string;
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        async function fetchProducts() {
            const data = await apiServices.getProductsByCategory(categoryId);
            setProducts(data);
        }
        if (categoryId) {
            fetchProducts();
        }
    }, [categoryId]);

    return (
        <div>
            {products.length === 0 ? (
                <p className="text-gray-500 text-center">No products found</p>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {products.map((product) => {
                        return <ProductCard 
                                    key={product._id}
                                    id={product._id}
                                    name={product.title}
                                    images={product.images}
                                    rating={product.ratingsAverage}
                                    reviewCount={product.ratingsQuantity}
                                    price={product.price}
                                    originalPrice={product.price + 100}
                                />
                    })}
                </div>
            )}
        </div>
    );
}