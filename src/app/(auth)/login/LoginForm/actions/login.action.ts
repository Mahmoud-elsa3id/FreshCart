'use server'
import { cookies } from "next/headers";
import { loginSchemaType } from "../schema/login.schema";

export async function loginFn(formData: loginSchemaType) {
    const data = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/signin`, {
        method: "POST",
        body: JSON.stringify(formData),
        headers: {
            "Content-Type": 'application/json'
        }
    });

    const responseBody = await data.json(); 

    if (!data.ok) {
        throw new Error(responseBody?.message || data.statusText);
    }

    // cookies
    const cookie = await cookies()
    cookie.set('token', responseBody?.token, { 
        expires: new Date(Date.now() + 60 * 60 * 1000), 
        httpOnly: true
    })

    return responseBody;
}