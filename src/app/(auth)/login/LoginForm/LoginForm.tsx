"use client"

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Spinner } from "@/components/ui/spinner"
import { loginSchema, loginSchemaType } from "./schema/login.schema"
import { signIn } from 'next-auth/react'
import { Link } from "lucide-react"
export default function LoginForm() {

    const router = useRouter()

const [isLoading,setLoading]=useState(false)



    const { control, handleSubmit,reset } = useForm<loginSchemaType>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
        
            email: '',
            password: '',
           
        }
    })

    async function handleLogin(data: loginSchemaType) {
     setLoading(true)
        try {
          const result = await signIn('credentials', { redirect: false, ...data })
            if (result?.ok) {
                toast.success('login successfully', { position: 'top-right' });
                reset()
                setTimeout(() => { router.push('/home') }, 500)
            }else{
                toast.error('incorrect email or password', { position: 'top-right' })
            }
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Login failed';
            toast.error(message, { position: 'top-right' })
        }
        finally{
            setLoading(false)
        }
    }

    return (
        <>
            <form className="w-2/3 mx-auto my-5 " onSubmit={handleSubmit(handleLogin)}>
              <h1 className="text-center font-bold"> <span className="text-green-600">Fresh</span>Cart
</h1>
              
<p className="text-center">Sign in to continue your fresh shopping experience


</p>
                <FieldGroup>

                    

                    {/* email */}
                    <Controller
                        name="email"
                        control={control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor="email">email</FieldLabel>
                                <Input {...field} id="email" aria-invalid={fieldState.invalid} placeholder="email" autoComplete="off" type="email" />
                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                            </Field>
                        )}
                    />

                    {/* password */}
                    <Controller
                        name="password"
                        control={control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor="password">password</FieldLabel>
                                <Input {...field} id="password" aria-invalid={fieldState.invalid} placeholder="password" autoComplete="off" type="password" />
                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                            </Field>
                        )}
                    />

                    

                   
                </FieldGroup>
                <Button className="my-5">{
            isLoading?<Spinner></Spinner>:'Login'}</Button>
            <a href="/register"><p className="">New to FreshCart? <span className="text-green-600 font-bold">Create an account</span></p></a>
            </form>
        </>
    )
}