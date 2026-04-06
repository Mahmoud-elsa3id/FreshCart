import { productInterface } from "@/interfaces/product.interface";
import { error } from "console"

export async function getProducts():Promise<productInterface[]>{
    try {
        const data=await fetch(`https://ecommerce.routemisr.com/api/v1/products`)
        
        if(!data.ok)
            throw new Error('there is an error')
    const payload =await data.json()
    
    return payload?.data;
    } 
    catch (error) {
        throw new Error('there is an error')
    }
}