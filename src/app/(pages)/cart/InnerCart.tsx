"use client";
import { Loader2, ShoppingCart as ShoppingCartIcon } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { AddToCartResponse } from "@/interfaces/cart/AddToCartResponse";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { apiServices } from "@/services/api";
import CartProduct from "@/components/products/CartProduct";
import { toast } from "sonner";
import { cartContext } from "@/contexts/cartContext";

export default function InnerCart({cart}: {cart: AddToCartResponse}) {
    const [innerCart, setInnerCart] = useState<AddToCartResponse>(cart)
    const [isCleaning, setIsCleaning] = useState(false)
    const { setCartCount } = useContext(cartContext)
    const [checkoutLoading, setCheckoutLoading] = useState(false)

    useEffect(() => {
        setCartCount(innerCart.numOfCartItems);
    }, [innerCart]);
    
    async function removeProductFromCart(productId: string) {
        const response = await apiServices.deleteProductFromCart(productId)
        setInnerCart(response)
        toast.success(response.message, {
            style: {
                color: "green"
            }
        })
    }

    async function clearCart() {
        setIsCleaning(true)
        const response = await apiServices.clearCart();
        setInnerCart(response)
        toast.success(response.message, {
            style: {
                color: "green"
            }
        })
        setIsCleaning(false)
    }

    async function updateProductCount(productId: string, count: number) {
        const response = await apiServices.updateProductCount(productId, count)
        setInnerCart(response)
        toast.success(response.message, {
            style: {
                color: "green"
            }
        })
    }

    async function handleCheckout() {
        setCheckoutLoading(true)
        const response = await apiServices.checkOut(cart.cartId)
        setCheckoutLoading(false)
        location.href = response.session.url;
    }

    if (innerCart.numOfCartItems === 0) {
        return (
            <section className="py-32">
                <div className="container max-w-lg text-center">
                    <h1 className="mb-4 text-2xl font-semibold">Your cart is empty</h1>
                    <p className="mb-8 text-muted-foreground">
                        Looks like you haven't added anything yet.
                    </p>
                    <Button asChild>
                        <Link href="/products">Continue Shopping</Link>
                    </Button>
                </div>
            </section>
        );
    }

    return (
        <section>
            <div className="container grid gap-4">
                <h1 className="mb-8 text-3xl font-semibold">Shopping Cart</h1>
                <div className="grid gap-8 lg:grid-cols-3">
                    {/* Cart Items */}
                    <div className="lg:col-span-2">
                        <div className="space-y-4">
                            {innerCart.data.products.map((item) => (
                                <CartProduct
                                    removeProductFromCart={removeProductFromCart}
                                    updateProductCount={updateProductCount}
                                    item={item}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="rounded-lg border bg-card p-6">
                            <h2 className="mb-4 text-lg font-semibold">Order Summary</h2>
                            <div className="space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="flex items-center gap-1.5 text-muted-foreground">
                                        <ShoppingCartIcon className="size-4" />
                                        {innerCart.numOfCartItems} {innerCart.numOfCartItems === 1 ? "item" : "items"}
                                    </span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Subtotal</span>
                                    <span>{formatPrice(innerCart.data.totalCartPrice)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Shipping</span>
                                    <span>{formatPrice(0)}</span>
                                </div>
                                <Separator />
                                <div className="flex justify-between font-semibold">
                                    <span>Total</span>
                                    <span>{formatPrice(innerCart.data.totalCartPrice)}</span>
                                </div>
                            </div>
                            <Button disabled={checkoutLoading} onClick={handleCheckout} size="lg" className="mt-6 w-full">
                                {checkoutLoading && <Loader2 className="animate-spin"/>}
                                Proceed to Checkout
                            </Button>
                            <p className="mt-4 text-center text-xs text-muted-foreground">
                                Taxes calculated at checkout
                            </p>
                        </div>
                    </div>
                </div>
                <Button className="w-fit px-8" onClick={clearCart} disabled={isCleaning}>
                    {isCleaning && <Loader2 className="animate-spin"/>}
                    Clear All
                </Button>
            </div>
        </section>
    );
};

