"use server"
import { cookies } from "next/headers"
import { registerSchema } from "./register.schemas"
import * as zod from 'zod'

type RegisterObjectType = zod.infer<typeof registerSchema>
export async function RegisterAction(data: RegisterObjectType) {
    try {
        const res = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/signup`, {
            method: 'post',
            body: JSON.stringify(data),
            headers: {'content-type': 'application/json'}
        })
        const finalRes = await res.json();

        if (res.ok) {
            const cookie = await cookies()
            cookie.set('tkn', finalRes.token, {
                httpOnly: true,
                maxAge: 60* 60 * 24,
                sameSite: "lax"
            })
            return true;
        } else {
            return false;
        }
    } catch (error) {
        console.log(error);
    }
}