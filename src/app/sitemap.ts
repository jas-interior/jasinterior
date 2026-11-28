import { MetadataRoute } from 'next'
import { getProducts, getCategories, getBlogPosts } from '@/lib/queries'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.jasinterior.store'

  const routes = [
    { path: '', priority: 1.0, freq: 'daily' as const },
    { path: '/locations/ahmedabad', priority: 0.95, freq: 'daily' as const },
    { path: '/shop', priority: 0.9, freq: 'daily' as const },
    { path: '/gallery', priority: 0.9, freq: 'daily' as const },
    { path: '/custom-furniture', priority: 0.85, freq: 'weekly' as const },
    { path: '/turnkey-interior', priority: 0.85, freq: 'weekly' as const },
    { path: '/about', priority: 0.7, freq: 'monthly' as const },
    { path: '/contact', priority: 0.8, freq: 'weekly' as const },
    { path: '/inquiry', priority: 0.8, freq: 'weekly' as const },
  ].map((item) => ({
    url: `${baseUrl}${item.path}`,
    lastModified: new Date(),
    changeFrequency: item.freq,
    priority: item.priority,
  }))

  try {
    const products = await getProducts({ limit: 1000 })
    const productRoutes = products.map((product) => ({
      url: `${baseUrl}/product/${product.slug}`,
      lastModified: new Date(product.updated_at || new Date()),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    }))

    const categories = await getCategories()
    const categoryRoutes = categories.map((cat) => ({
      url: `${baseUrl}/shop/${cat.slug}`,
      lastModified: new Date(cat.updated_at || new Date()),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }))

    const posts = await getBlogPosts()
    const blogRoutes = posts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.updated_at || post.published_at || new Date()),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }))

    return [...routes, ...categoryRoutes, ...productRoutes, ...blogRoutes]
  } catch (err) {
    console.error('Error generating sitemap dynamic routes:', err)
    return routes
  }
}
