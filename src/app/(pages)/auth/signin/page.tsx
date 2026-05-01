"use client"

import { Controller, useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Field,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function SignIn() {
    const form = useForm();
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)

    async function onSubmit(data: any) {
        setIsLoading(true)
        const response = await signIn("credentials", {
            email: data.email,
            password: data.password,
            redirect: false
        })

        if(response?.ok){
            router.push("/")
        }else {
            console.log(Error);
        }
        setIsLoading(false)
    }

    return (
        <Card className="w-full sm:max-w-md mx-auto">
            <CardHeader>
                <CardTitle>Welcome Back!</CardTitle>
                <CardDescription>Sign In Using ur credentials.</CardDescription>
            </CardHeader>
            <CardContent>
                <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
                    <FieldGroup>
                        <Controller
                            name="email"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="form-rhf-demo-title">
                                        Email
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id="form-rhf-demo-title"
                                        aria-invalid={fieldState.invalid}
                                        placeholder="your-email@example.com"
                                        // autoComplete="off"
                                        type="email"
                                    />
                                </Field>
                            )}
                        />
                        <Controller
                            name="password"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="form-rhf-demo-title">
                                        Password
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id="form-rhf-demo-title"
                                        aria-invalid={fieldState.invalid}
                                        placeholder="************"
                                        autoComplete="off"
                                        type="password"
                                    />
                                </Field>
                            )}
                        />
                    </FieldGroup>
                </form>
            </CardContent>
            <CardFooter>
                <Field orientation="horizontal">
                    <Button disabled={isLoading} type="submit" form="form-rhf-demo">
                        {isLoading ? "Loading..." : "Submit"}
                    </Button>
                </Field>
            </CardFooter>
        </Card>
    )
}
