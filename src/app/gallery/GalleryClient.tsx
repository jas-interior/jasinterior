'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import MainLayout from '@/components/layout/MainLayout'
import type { Category, Product } from '@/types'
import { MessageSquare, Eye, X, ChevronLeft, ChevronRight, Share2, Sparkles, Search } from 'lucide-react'
import { WHATSAPP_NUMBER, getWhatsAppLink, getProductInquiryMessage } from '@/lib/utils'
import toast from 'react-hot-toast'

interface GalleryClientProps {
  categories: Category[]
  initialProducts: Product[]
}

export default function GalleryClient({ categories, initialProducts }: GalleryClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [search, setSearch] = useState('')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  // Filter products by category and search
  const filteredProducts = useMemo(() => {
    return initialProducts.filter(p => {
      const matchCat = selectedCategory === 'all' || p.category?.slug === selectedCategory || p.category_id === selectedCategory
      const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.category?.name.toLowerCase().includes(search.toLowerCase())
      return matchCat && matchSearch
    })
  }, [initialProducts, selectedCategory, search])

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: initialProducts.length }
    initialProducts.forEach(p => {
      const slug = p.category?.slug
      if (slug) {
        counts[slug] = (counts[slug] || 0) + 1
      }
    })
    return counts
  }, [initialProducts])

  // Lightbox navigation
  const openLightbox = (index: number) => setLightboxIndex(index)
  const closeLightbox = () => setLightboxIndex(null)
  
  const showPrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredProducts.length) % filteredProducts.length)
    }
  }

  const showNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredProducts.length)
    }
  }

  const activeProduct = lightboxIndex !== null ? filteredProducts[lightboxIndex] : null

  const handleShare = async (p: Product, e: React.MouseEvent) => {
    e.stopPropagation()
    const url = `https://www.jasinterior.store/product/${p.slug}`
    if (navigator.share) {
      try {
        await navigator.share({ title: p.title, url })
      } catch (err) {}
    } else {
      await navigator.clipboard.writeText(url)
      toast.success('Product link copied!')
    }
  }

  return (
    <MainLayout>
      <div className="bg-[#faf9f6] min-h-screen py-10 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Banner */}
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#c8941a]/10 border border-[#c8941a]/20 text-[#c8941a] text-xs font-semibold uppercase tracking-widest mb-4">
              <Sparkles size={14} /> Design Inspiration Gallery
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111111] mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Explore Our Custom <span className="text-[#c8941a]">Furniture Designs</span>
            </h1>
            <p className="text-[#666666] text-sm sm:text-base leading-relaxed">
              Scroll through our exclusive portfolio of custom made sofas, beds, wardrobes, and living sets. Click any image to view details or inquire directly on WhatsApp.
            </p>
          </div>

          {/* Search & Stats Bar */}
          <div className="max-w-md mx-auto mb-8 relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#777]" />
            <input 
              type="text" 
              placeholder="Search designs (e.g. Sofa, Bed, Wardrobe)..." 
              value={search} 
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white border border-[#eaeaea] focus:border-[#c8941a] rounded-xl pl-11 pr-4 py-3 text-sm text-[#111111] shadow-sm outline-none transition-all"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#999] hover:text-black">Clear</button>
            )}
          </div>

          {/* Category Filter Pills (Horizontal Scrollable) */}
          <div className="mb-10 overflow-x-auto pb-3 scrollbar-none flex gap-2 sm:gap-3 justify-start lg:justify-center">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all shadow-sm flex items-center gap-2 ${
                selectedCategory === 'all'
                  ? 'bg-[#111111] text-[#c8941a] ring-2 ring-[#c8941a]'
                  : 'bg-white text-[#555] hover:text-black border border-[#eaeaea]'
              }`}
            >
              <span>All Designs</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full ${selectedCategory === 'all' ? 'bg-[#c8941a] text-white' : 'bg-gray-100 text-[#666]'}`}>
                {categoryCounts['all'] || 0}
              </span>
            </button>

            {categories.map((cat) => {
              const count = categoryCounts[cat.slug] || 0
              if (count === 0 && selectedCategory !== cat.slug) return null
              const isSelected = selectedCategory === cat.slug
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all shadow-sm flex items-center gap-2 ${
                    isSelected
                      ? 'bg-[#111111] text-[#c8941a] ring-2 ring-[#c8941a]'
                      : 'bg-white text-[#555] hover:text-black border border-[#eaeaea]'
                  }`}
                >
                  <span>{cat.name}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${isSelected ? 'bg-[#c8941a] text-white' : 'bg-gray-100 text-[#666]'}`}>
                    {count}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Results Info */}
          <div className="flex items-center justify-between mb-6 text-xs text-[#777]">
            <span>Showing <strong>{filteredProducts.length}</strong> designs</span>
            <span>Tap any photo to view full size</span>
          </div>

          {/* Gallery Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-[#eaeaea] p-8">
              <p className="text-lg font-semibold text-[#111111] mb-2">No designs found</p>
              <p className="text-sm text-[#777] mb-6">Try selecting another category or clearing your search.</p>
              <button onClick={() => { setSelectedCategory('all'); setSearch('') }} className="px-6 py-2.5 btn-gold rounded-xl text-xs font-semibold">
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {filteredProducts.map((product, idx) => {
                const productUrl = `https://www.jasinterior.store/product/${product.slug}`
                const imageUrl = product.images?.[0] || '/placeholder.png'
                const waMessage = getProductInquiryMessage(product.title, productUrl)
                const waLink = getWhatsAppLink(WHATSAPP_NUMBER, waMessage)

                return (
                  <div 
                    key={product.id}
                    className="bg-white rounded-2xl border border-[#eaeaea] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
                  >
                    {/* Image Area */}
                    <div 
                      onClick={() => openLightbox(idx)}
                      className="relative aspect-square overflow-hidden bg-gray-50 cursor-pointer"
                    >
                      <Image
                        src={imageUrl}
                        alt={product.title}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />

                      {/* Category Badge */}
                      <span className="absolute top-2.5 left-2.5 bg-black/75 backdrop-blur-sm text-[#c8941a] text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md z-10">
                        {product.category?.name || 'Design'}
                      </span>

                      {/* Share Button */}
                      <button 
                        onClick={(e) => handleShare(product, e)}
                        className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 backdrop-blur-sm shadow flex items-center justify-center text-[#555] hover:text-[#c8941a] hover:bg-white z-10 transition-colors"
                        title="Share Design"
                      >
                        <Share2 size={13} />
                      </button>

                      {/* Hover Overlay with Preview Icon */}
                      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                        <span className="bg-white/95 text-black text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
                          <Eye size={14} className="text-[#c8941a]" /> View Full Photo
                        </span>
                      </div>
                    </div>

                    {/* Content Area */}
                    <div className="p-3.5 flex flex-col flex-1">
                      <Link href={`/product/${product.slug}`} className="hover:text-[#c8941a] transition-colors">
                        <h3 className="font-semibold text-xs sm:text-sm text-[#111111] line-clamp-2 leading-snug mb-3">
                          {product.title}
                        </h3>
                      </Link>

                      <div className="mt-auto pt-2 border-t border-[#f0f0f0] flex flex-col sm:flex-row gap-2">
                        {/* WhatsApp Button with Direct URL */}
                        <a
                          href={waLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-green-700/15 hover:bg-green-700/25 border border-green-700/30 text-green-700 text-xs font-semibold transition-colors"
                          title="Ask price & customization on WhatsApp"
                        >
                          <MessageSquare size={13} />
                          <span>WhatsApp</span>
                        </a>

                        <Link
                          href={`/product/${product.slug}`}
                          className="flex items-center justify-center py-2 px-3 rounded-xl bg-[#faf9f6] hover:bg-[#eaeaea] text-[#555] hover:text-black text-xs font-medium border border-[#eaeaea] transition-colors"
                        >
                          Details
                        </Link>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}

        </div>
      </div>

      {/* Lightbox Modal */}
      {activeProduct && lightboxIndex !== null && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button 
            onClick={closeLightbox}
            className="absolute top-4 right-4 z-50 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            aria-label="Close"
          >
            <X size={24} />
          </button>

          {/* Prev Arrow */}
          <button 
            onClick={(e) => { e.stopPropagation(); showPrev(); }}
            className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-50 w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
            aria-label="Previous"
          >
            <ChevronLeft size={28} />
          </button>

          {/* Next Arrow */}
          <button 
            onClick={(e) => { e.stopPropagation(); showNext(); }}
            className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-50 w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
            aria-label="Next"
          >
            <ChevronRight size={28} />
          </button>

          {/* Modal Content */}
          <div 
            className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center bg-[#111111] rounded-2xl sm:rounded-3xl border border-white/10 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image Container */}
            <div className="relative w-full h-[55vh] sm:h-[65vh] bg-black">
              <Image
                src={activeProduct.images?.[0] || '/placeholder.png'}
                alt={activeProduct.title}
                fill
                priority
                className="object-contain"
              />
            </div>

            {/* Info Footer */}
            <div className="w-full p-4 sm:p-6 bg-[#1a1a1a] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <span className="text-[#c8941a] text-xs font-semibold uppercase tracking-wider">
                  {activeProduct.category?.name || 'Design'} • ({lightboxIndex + 1} of {filteredProducts.length})
                </span>
                <h2 className="text-white text-base sm:text-lg font-bold line-clamp-1 mt-0.5">
                  {activeProduct.title}
                </h2>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <a
                  href={getWhatsAppLink(
                    WHATSAPP_NUMBER, 
                    getProductInquiryMessage(activeProduct.title, `https://www.jasinterior.store/product/${activeProduct.slug}`)
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-green-600 hover:bg-green-500 text-white font-semibold text-xs sm:text-sm transition-colors shadow-md"
                >
                  <MessageSquare size={16} />
                  <span>Enquire This Design on WhatsApp</span>
                </a>

                <Link
                  href={`/product/${activeProduct.slug}`}
                  className="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </MainLayout>
  )
}
