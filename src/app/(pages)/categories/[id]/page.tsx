// import { apiServices } from "@/services/api";
// import Link from "next/link";
// import { Card, CardContent } from "@/components/ui/card";

import { apiServices } from "@/services/api";
import CategoryDetails from "./CategoryDetails";

// export default async function CategoryDetails({ params }: { params: { id: string } }) {
//     const subCategories = await apiServices.getSubCategoriesByCategory(params.id);

//     return (
//         <div className="container mx-auto p-4 space-y-6">
//             <h1 className="text-2xl font-bold">Sub Categories</h1>
//             {subCategories.length > 0 ? (
//                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                     {subCategories.map((sub: any) => (
//                         <Card key={sub._id} className="p-4 text-center hover:scale-105">
//                             <CardContent>
//                                 {sub.name}
//                             </CardContent>
//                         </Card>
//                     ))}
//                 </div>
//             ) : (
//                 <div className="text-center space-y-4">
//                     <h3 className="text-lg font-bold text-gray-900 mb-2">No Subcategories Found</h3>
//                     <p className="text-gray-500 mb-6">This category doesn't have any subcategories yet.</p>
//                     <Link href={`/products?category=${params.id}`}>
//                         <button className="bg-black text-white px-5 py-2 rounded">
//                             View All Products in This Category
//                         </button>
//                     </Link>
//                 </div>
//             )}
//         </div>
//     );
// }


export default async function CategoryPage({params}: {params: Promise<{ id: string}>}) {
    const categoryId = await params.then((res) => res.id);
    const category = await apiServices.getCategoryById(categoryId)
    
    return (
        <div className="container mx-auto p-4 space-y-8">
            <div className="flex items-center gap-5">
                <div>
                    <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">{category.name}</h1>
                    <p className="text-black/80 mt-1">Shop {category.name} products</p>
                </div>
            </div>
            <CategoryDetails />
        </div>
    );
}




// import { apiServices } from "@/services/api";
// import { Card, CardContent } from "@/components/ui/card";

// export default async function CategoryPage({ params }: { params: { id: string } }) {
//     const products = await apiServices.getProductsByCategory(params.id);

//     return (
//         <div className="container mx-auto p-4 space-y-8">
//             <h1 className="text-3xl font-bold">
//                 Category Products
//             </h1>
//             {products.length === 0 ? (
//                 <div className="text-center text-gray-500 py-20">
//                 No products found
//                 </div>
//             ) : (
//                 <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
//                 {products.map((product) => (
//                     <Card key={product._id} className="p-3 hover:shadow-lg transition">
//                     <CardContent className="flex flex-col gap-3">

//                         <img
//                         src={product.imageCover}
//                         className="h-40 object-contain"
//                         />

//                         <h2 className="text-sm font-semibold line-clamp-2">
//                         {product.title}
//                         </h2>

//                         <span className="text-green-600 font-bold">
//                         {product.price} EGP
//                         </span>

//                     </CardContent>
//                     </Card>
//                 ))}
//                 </div>
//             )}
//         </div>
//     );
// }

