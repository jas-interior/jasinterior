import { Metadata } from 'next'
import GalleryClient from './GalleryClient'
import { getCategories, getProducts } from '@/lib/queries'

export const metadata: Metadata = {
  title: 'Furniture Design Gallery | JAS INTERIOR Ahmedabad',
  description: 'Browse our exclusive custom furniture design gallery. Scroll through sofas, luxury beds, custom wardrobes, and dining sets crafted by JAS INTERIOR in Ahmedabad, Gujarat.',
  alternates: { canonical: '/gallery' },
}

export const revalidate = 60

export default async function GalleryPage() {
  const [categories, initialProducts] = await Promise.all([
    getCategories(),
    getProducts({ limit: 1000 }),
  ])

  // Filter only products that have images
  const productsWithImages = initialProducts.filter(p => p.images && p.images.length > 0)

  return (
    <GalleryClient 
      categories={categories} 
      initialProducts={productsWithImages} 
    />
  )
}
