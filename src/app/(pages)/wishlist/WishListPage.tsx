"use client";
import { ProductCard } from '@/components/products/ProductCard';
import { Button } from '@/components/ui/button';
import { useWishlist } from '@/contexts/WishlistContext';
import Link from 'next/link';

export default function WishListPage() {
        const { wishlist } = useWishlist();
        if (wishlist.length === 0) {
            return <>
                <div className="max-w-md mx-auto text-center">
                    <h2 className="text-xl font-bold text-gray-900 mb-2">Your wishlist is empty</h2>
                    <p className="text-gray-500 text-sm mb-6">Browse products and save your favorites here.
                        Sign in to sync your wishlist across devices.
                    </p>
                    <Button>
                        <Link href={"/products"} className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-colors">
                            Browse Products
                            <svg data-prefix="fas" data-icon="arrow-right" className="svg-inline--fa fa-arrow-right text-9xl" role="img" viewBox="0 0 512 512" aria-hidden="true">
                            <path fill="currentColor" d="M502.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L402.7 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l370.7 0-105.4 105.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z"></path></svg>
                        </Link>
                    </Button>
                </div>
            </>
        }
        
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {wishlist.map((product) => {
                return <ProductCard 
                            key={product._id}
                            id={product._id}
                            name={product.title}
                            images={[product.imageCover]}
                            rating={product.ratingsAverage}
                            reviewCount={product.ratingsQuantity}
                            price={product.price}
                            originalPrice={product.price + 100}
                        />
            })}
        </div>
    )
}
