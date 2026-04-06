import { brandInterface } from './../interfaces/brands.interface';

export async function getBrands(): Promise<brandInterface[]> {
  const data = await fetch('https://ecommerce.routemisr.com/api/v1/brands', {
    next: { revalidate: 3600 }
  })

  if (!data.ok) {
    throw new Error(`Failed to fetch brands: ${data.status} ${data.statusText}`)
  }

  const payload = await data.json()

  if (!payload?.data) {
    throw new Error('Unexpected API response shape')
  }

  return payload.data
}