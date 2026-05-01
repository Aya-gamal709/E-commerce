import ProductDetail from '@/components/e-commerce-product-detail';
import { apiServices } from '@/services/api';

export default async function ProductDetails({params}: {params: Promise<{ productId: string}>}) {
    const productId = await params.then((res) => res.productId);
    const product = await apiServices.getProductDetails(productId)
    return (
        <div>
            <ProductDetail product={product}/>
        </div>
    )
}
