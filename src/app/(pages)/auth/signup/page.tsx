"use client"
import { Controller, useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { zodResolver } from "@hookform/resolvers/zod"
import { registerSchema } from "./register.schemas"
import * as zod from 'zod'
import { RegisterAction } from "./register.action"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { useState } from "react"

type RegisterObjectType = zod.infer<typeof registerSchema>
export default function SignUp() {
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)
    const { handleSubmit, control } = useForm<RegisterObjectType>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            name: "",
            email: "",
            password: "",
            rePassword: "",
            phone: ""
        }
    });

    async function onSubmit(data: RegisterObjectType) {
        setIsLoading(true)
        const isRegisteredSuccessfully = await RegisterAction(data);

        if (isRegisteredSuccessfully) {
            toast.success("Email created successfully", {duration: 3000, position: 'top-right'})
            setTimeout(() => {
                router.push('/auth/signin')
            }, 3000)
        }else {
            toast.error("account already exist", {duration: 3000, position: 'top-right'})
        }
        setIsLoading(false)
    }

    return (
        <Card className="w-full sm:max-w-md mx-auto">
            <CardHeader>
                <CardTitle>Create Your Account</CardTitle>
                <CardDescription>Start your fresh journey with us today</CardDescription>
            </CardHeader>
            <CardContent>
                <form id="form-rhf-demo" onSubmit={handleSubmit(onSubmit)}>
                    <FieldGroup>
                        <Controller
                            name="name"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="name">
                                        UserName:
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id="name"
                                        aria-invalid={fieldState.invalid}
                                        placeholder="Username..."
                                        type="text"
                                    />
                                </Field>
                            )}
                        />
                        <Controller
                            name="email"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="form-rhf-demo-title">
                                        Email:
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id="form-rhf-demo-title"
                                        aria-invalid={fieldState.invalid}
                                        placeholder="your-email@example.com"
                                        type="email"
                                    />
                                </Field>
                            )}
                        />
                        <Controller
                            name="password"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="form-rhf-demo-title">
                                        Password:
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id="form-rhf-demo-title"
                                        aria-invalid={fieldState.invalid}
                                        placeholder="Password..."
                                        type="password"
                                    />
                                </Field>
                            )}
                        />
                        <Controller
                            name="rePassword"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="rePassword">
                                        Password confirmation:
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id="rePassword"
                                        aria-invalid={fieldState.invalid}
                                        placeholder="Password confirmation..."
                                        type="password"
                                    />
                                </Field>
                            )}
                        />
                        <Controller
                            name="phone"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="phone">
                                        Phone Number:
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id="phone"
                                        aria-invalid={fieldState.invalid}
                                        placeholder="User Phone..."
                                        type="tel"
                                    />
                                </Field>
                            )}
                        />
                    </FieldGroup>
                </form>
            </CardContent>
            <CardFooter>
                <Field orientation="horizontal">
                    <Button type="submit" form="form-rhf-demo">
                        {isLoading ? "Loading..." : "Create My Account"} 
                    </Button>
                </Field>
            </CardFooter>
        </Card>
    )
}


