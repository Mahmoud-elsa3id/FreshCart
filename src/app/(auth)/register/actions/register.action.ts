'use server'
import { registerSchemaType } from "../Schema/register.schema";

export async function registerFn(formData: registerSchemaType) {
    const data = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/signup`, {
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

    return responseBody;
}