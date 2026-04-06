export interface Root {
  results: number
  metadata: Metadata
  data: brandInterface[]
}

export interface Metadata {
  currentPage: number
  numberOfPages: number
  limit: number
  nextPage: number
}

export interface brandInterface {
  _id: string
  name: string
  slug: string
  image: string
  createdAt: string
  updatedAt: string
}
