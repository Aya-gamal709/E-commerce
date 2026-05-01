import { ProductCard } from '@/components/products/ProductCard';
import { apiServices } from '@/services/api';

export default async function Products() {
    const products = await apiServices.getProducts();

    return (
        <div>
            <div className="container mx-auto grid p-3 gap-10">
                <div className="grid gap-1">
                    <h1 className='text-3xl sm:text-4xl font-bold tracking-tight'>All Products</h1>
                    <p className='text-black/80'>Explore our complete product collection</p>
                </div>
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
            </div>
        </div>
    )
}
