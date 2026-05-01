import { apiServices } from "@/services/api";
import { Order } from "@/interfaces/Order";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export default async function OrdersPage() {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
        return <p>Please login first</p>;
    }
    
    const userId = session.user.id;
    const data = await apiServices.getUserOrders(userId);
    const orders: Order[] = data;

    return (
        <div className="container mx-auto p-6 space-y-6">
            <h1 className="text-3xl font-bold">My Orders</h1>
            {orders.length === 0 ? (
                <p className="text-center">No orders yet</p>
            ) : (
                orders.map((order) => (
                    <div key={order._id} className="border rounded-xl p-6 shadow-sm space-y-4">
                        <div className="flex justify-between items-center">
                            <h2 className="font-semibold">
                                Order #{order._id.slice(0, 8)}
                            </h2>
                            <span className={`px-3 py-1 rounded-full text-sm ${
                                order.isDelivered
                                    ? "bg-green-100 text-green-600"
                                    : "bg-yellow-100 text-yellow-600"
                            }`}>
                                {order.isDelivered ? "Delivered" : "Pending"}
                            </span>
                        </div>
                        <p className="text-sm text-gray-500">
                            {new Date(order.createdAt).toDateString()}
                        </p>
                        <div className="space-y-3">
                            {order.cartItems.map((item) => (
                                <div key={item._id} className="flex items-center gap-4">
                                    <img
                                        src={item.product.imageCover}
                                        className="w-16 h-16 object-contain"
                                    />
                                    <div className="flex-1">
                                        <p className="font-medium">
                                            {item.product.title}
                                        </p>
                                        <p className="text-sm text-gray-500">
                                            Quantity: {item.count}
                                        </p>
                                    </div>
                                    <p className="font-semibold">
                                        {item.price} EGP
                                    </p>
                                </div>
                            ))}
                        </div>
                        <div className="flex justify-between items-center pt-4 border-t">
                            <p className="text-sm text-gray-500">
                                Paid via {order.paymentMethodType}
                            </p>
                            <p className="font-bold text-lg">
                                Total: {order.totalOrderPrice} EGP
                            </p>
                        </div>
                    </div>
                ))
            )}
        </div>
    );
}