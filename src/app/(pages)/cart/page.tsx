import { apiServices } from '@/services/api'
import InnerCart from './InnerCart'

export default async function Cart() {
    const cart = await apiServices.getCart()
    return (
        <InnerCart key={cart.data._id} cart={cart}/>
    )
}

