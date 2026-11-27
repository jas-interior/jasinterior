'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/client'
import { Upload, X, Trash2, ExternalLink, Plus, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import type { Category, Product } from '@/types'

export default function AdminGalleryBulkPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  // Form states
  const [selectedCategoryId, setSelectedCategoryId] = useState('')
  const [baseTitle, setBaseTitle] = useState('')
  const [shortDesc, setShortDesc] = useState('')
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Uploading progress
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState({ current: 0, total: 0, percent: 0 })

  // Filter state for existing products
  const [filterCategory, setFilterCategory] = useState('all')

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setLoading(true)
    const supabase = createClient()
    const [catsRes, prodsRes] = await Promise.all([
      supabase.from('categories').select('*').order('name'),
      supabase.from('products').select('*, category:categories(*)').order('created_at', { ascending: false }).limit(200)
    ])

    if (catsRes.data) {
      setCategories(catsRes.data)
      if (catsRes.data.length > 0 && !selectedCategoryId) {
        setSelectedCategoryId(catsRes.data[0].id)
      }
    }
    if (prodsRes.data) setProducts(prodsRes.data)
    setLoading(false)
  }

  const handleFilesSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files)
      setSelectedFiles(prev => [...prev, ...filesArray])
    }
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const removeSelectedFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index))
  }

  const processAndCompressFile = async (file: File): Promise<Blob> => {
    return new Promise((resolve, reject) => {
      const img = new window.Image()
      const objectUrl = URL.createObjectURL(file)
      img.src = objectUrl

      img.onload = () => {
        const canvas = document.createElement('canvas')
        const size = Math.min(img.width, img.height)
        canvas.width = Math.min(size, 1200)
        canvas.height = Math.min(size, 1200)
        const ctx = canvas.getContext('2d')
        const startX = (img.width - size) / 2
        const startY = (img.height - size) / 2
        ctx?.drawImage(img, startX, startY, size, size, 0, 0, canvas.width, canvas.height)

        canvas.toBlob((blob) => {
          if (blob) resolve(blob)
          else reject(new Error('Canvas to blob failed'))
        }, 'image/webp', 0.85)
      }

      img.onerror = reject
    })
  }

  const handleBulkUpload = async () => {
    if (selectedFiles.length === 0) return toast.error('Please select at least one image')
    if (!selectedCategoryId) return toast.error('Please select a category')

    const categoryObj = categories.find(c => c.id === selectedCategoryId)
    const titlePrefix = baseTitle.trim() || categoryObj?.name || 'Custom Furniture'

    setIsUploading(true)
    setUploadProgress({ current: 0, total: selectedFiles.length, percent: 0 })
    const toastId = toast.loading(`Starting upload of ${selectedFiles.length} designs...`)

    const supabase = createClient()
    let successCount = 0
    let failedCount = 0

    for (let i = 0; i < selectedFiles.length; i++) {
      const file = selectedFiles[i]
      try {
        setUploadProgress({
          current: i + 1,
          total: selectedFiles.length,
          percent: Math.round(((i + 1) / selectedFiles.length) * 100)
        })

        // 1. Compress Image
        const compressedBlob = await processAndCompressFile(file)

        // 2. Upload to Supabase Storage
        const cleanName = file.name.replace(/\.[^/.]+$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-')
        const fileName = `gallery-${cleanName}-${Date.now()}-${i + 1}.webp`

        const { data: uploadData, error: uploadErr } = await supabase.storage
          .from('products')
          .upload(fileName, compressedBlob, {
            contentType: 'image/webp',
            cacheControl: '3600',
            upsert: false
          })

        if (uploadErr) {
          throw uploadErr
        }

        // 3. Get Public URL
        const { data: { publicUrl } } = supabase.storage.from('products').getPublicUrl(fileName)

        // 4. Generate Product Slug & Title
        const itemTitle = selectedFiles.length === 1 
          ? titlePrefix 
          : `${titlePrefix} #${i + 1}`

        const randomNum = Math.floor(1000 + Math.random() * 9000)
        const itemSlug = `${itemTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')}-${randomNum}`

        // 5. Insert Product into DB (Price On Request)
        const { error: insertErr } = await supabase.from('products').insert({
          title: itemTitle,
          slug: itemSlug,
          category_id: selectedCategoryId,
          short_description: shortDesc || `Custom ${categoryObj?.name || 'furniture'} design by JAS INTERIOR.`,
          description: `Custom made ${categoryObj?.name || 'furniture'}. Built to your exact dimensions, fabrics, and finish requirements. Contact us on WhatsApp for pricing and custom quotation.`,
          price: null,
          price_enabled: false, // "Price on Request"
          images: [publicUrl],
          active: true,
          featured: false
        })

        if (insertErr) throw insertErr
        successCount++
      } catch (err: any) {
        console.error(`Error uploading file ${i + 1}:`, err)
        failedCount++
      }
    }

    setIsUploading(false)
    if (failedCount === 0) {
      toast.success(`Successfully added ${successCount} products to Gallery & Shop!`, { id: toastId })
      setSelectedFiles([])
      setBaseTitle('')
      setShortDesc('')
      loadData()
    } else {
      toast.error(`Uploaded ${successCount} designs. ${failedCount} failed (Check Supabase storage policies).`, { id: toastId, duration: 6000 })
      loadData()
    }
  }

  const handleDeleteProduct = async (productId: string, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) return
    const supabase = createClient()
    const { error } = await supabase.from('products').delete().eq('id', productId)
    if (error) {
      toast.error(error.message)
    } else {
      toast.success('Product deleted')
      setProducts(prev => prev.filter(p => p.id !== productId))
    }
  }

  const filteredList = products.filter(p => {
    if (filterCategory === 'all') return true
    return p.category?.slug === filterCategory || p.category_id === filterCategory
  })

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-20">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#111111]">Gallery & Bulk Product Uploader</h1>
          <p className="text-sm text-[#666666]">
            Upload multiple designs in bulk without price ("Price on Request"). They will automatically appear on both the <strong>Gallery Page</strong> and <strong>Shop Page</strong>.
          </p>
        </div>
        <Link 
          href="/gallery" 
          target="_blank" 
          className="flex items-center gap-2 px-4 py-2 bg-white border border-[#eaeaea] hover:border-[#c8941a] text-sm font-semibold text-[#111111] rounded-xl shadow-sm transition-colors"
        >
          <span>View Live Gallery</span>
          <ExternalLink size={14} className="text-[#c8941a]" />
        </Link>
      </div>

      {/* Bulk Upload Section */}
      <div className="bg-white border border-[#eaeaea] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-[#eaeaea]">
          <div className="w-10 h-10 rounded-full bg-[#c8941a]/10 flex items-center justify-center text-[#c8941a]">
            <Sparkles size={20} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#111111]">1-Click Bulk Image Upload</h2>
            <p className="text-xs text-[#777]">Select multiple photos from your mobile/PC to create catalog designs instantly.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-semibold text-[#111111] mb-2">Target Category *</label>
            <select 
              value={selectedCategoryId} 
              onChange={(e) => setSelectedCategoryId(e.target.value)} 
              className="w-full bg-[#faf9f6] border border-[#eaeaea] rounded-xl px-4 py-3 text-sm text-[#111111] focus:border-[#c8941a] outline-none"
            >
              {categories.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#111111] mb-2">Base Product Title (e.g. Modern Sofa, Luxury Bed)</label>
            <input 
              type="text" 
              placeholder="e.g. Modern Luxury Sofa" 
              value={baseTitle} 
              onChange={(e) => setBaseTitle(e.target.value)} 
              className="w-full bg-[#faf9f6] border border-[#eaeaea] rounded-xl px-4 py-3 text-sm text-[#111111] focus:border-[#c8941a] outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#111111] mb-2">Short Description (Optional)</label>
          <input 
            type="text" 
            placeholder="e.g. Custom made with high density foam and velvet fabric." 
            value={shortDesc} 
            onChange={(e) => setShortDesc(e.target.value)} 
            className="w-full bg-[#faf9f6] border border-[#eaeaea] rounded-xl px-4 py-3 text-sm text-[#111111] focus:border-[#c8941a] outline-none"
          />
        </div>

        {/* File Dropzone */}
        <div>
          <label className="block text-xs font-semibold text-[#111111] mb-2">Select Photos (Select Multiple)</label>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFilesSelect} 
            multiple 
            accept="image/*" 
            className="hidden" 
          />

          <div 
            onClick={() => fileInputRef.current?.click()} 
            className="border-2 border-dashed border-[#c8941a]/40 hover:border-[#c8941a] bg-[#faf9f6] rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer transition-colors text-center"
          >
            <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-[#c8941a] mb-3">
              <Upload size={24} />
            </div>
            <p className="text-sm font-bold text-[#111111] mb-1">Click to Choose Photos from Computer / Phone</p>
            <p className="text-xs text-[#777]">You can select 5, 10, 20 or more photos at once. They will be auto-cropped to 1:1 WebP.</p>
          </div>
        </div>

        {/* Selected Previews */}
        {selectedFiles.length > 0 && (
          <div className="space-y-4 pt-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#111111] uppercase tracking-wider">
                {selectedFiles.length} Images Ready For Upload:
              </span>
              <button 
                onClick={() => setSelectedFiles([])} 
                className="text-xs text-red-500 hover:underline"
              >
                Clear All
              </button>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-8 gap-3 max-h-60 overflow-y-auto p-2 bg-[#faf9f6] rounded-2xl border border-[#eaeaea]">
              {selectedFiles.map((file, i) => (
                <div key={i} className="relative aspect-square rounded-xl overflow-hidden bg-white border border-[#eaeaea] group">
                  <img src={URL.createObjectURL(file)} alt="" className="w-full h-full object-cover" />
                  <button 
                    type="button" 
                    onClick={() => removeSelectedFile(i)} 
                    className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center shadow"
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
            </div>

            {/* Upload Button & Progress */}
            {isUploading ? (
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl space-y-2">
                <div className="flex justify-between text-xs font-bold text-amber-800">
                  <span>Uploading & Creating Products...</span>
                  <span>{uploadProgress.current} / {uploadProgress.total} ({uploadProgress.percent}%)</span>
                </div>
                <div className="w-full bg-amber-200 rounded-full h-2.5 overflow-hidden">
                  <div 
                    className="bg-[#c8941a] h-2.5 rounded-full transition-all duration-300" 
                    style={{ width: `${uploadProgress.percent}%` }}
                  />
                </div>
              </div>
            ) : (
              <button 
                type="button" 
                onClick={handleBulkUpload} 
                className="w-full py-4 rounded-xl btn-gold text-white font-bold text-base shadow-lg flex items-center justify-center gap-2"
              >
                <Upload size={18} />
                <span>Upload All {selectedFiles.length} Designs to Gallery</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Existing Designs Grid */}
      <div className="bg-white border border-[#eaeaea] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-[#eaeaea]">
          <div>
            <h2 className="text-lg font-bold text-[#111111]">Manage Uploaded Products & Designs</h2>
            <p className="text-xs text-[#777]">Currently displaying {filteredList.length} products</p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-[#555]">Filter:</span>
            <select 
              value={filterCategory} 
              onChange={(e) => setFilterCategory(e.target.value)} 
              className="bg-[#faf9f6] border border-[#eaeaea] rounded-xl px-3 py-1.5 text-xs text-[#111111] outline-none"
            >
              <option value="all">All Categories</option>
              {categories.map(c => (
                <option key={c.id} value={c.slug}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12 text-[#777] text-sm">Loading products...</div>
        ) : filteredList.length === 0 ? (
          <div className="text-center py-12 text-[#777] text-sm">No products found in this category.</div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
            {filteredList.map((prod) => (
              <div key={prod.id} className="border border-[#eaeaea] rounded-2xl overflow-hidden bg-[#faf9f6] flex flex-col group">
                <div className="relative aspect-square bg-gray-100">
                  {prod.images && prod.images[0] ? (
                    <Image src={prod.images[0]} alt={prod.title} fill className="object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[10px] text-gray-400">No Img</div>
                  )}
                  <span className="absolute top-1.5 left-1.5 bg-black/70 text-[#c8941a] text-[9px] font-semibold px-1.5 py-0.5 rounded">
                    {prod.category?.name || 'Item'}
                  </span>
                </div>
                <div className="p-2.5 flex flex-col flex-1">
                  <p className="text-xs font-semibold text-[#111111] line-clamp-1 mb-1">{prod.title}</p>
                  <p className="text-[10px] text-[#777] mb-2">{prod.price_enabled && prod.price ? `₹${prod.price.toLocaleString('en-IN')}` : 'Price on Request'}</p>
                  
                  <div className="mt-auto pt-2 border-t border-[#eaeaea] flex items-center justify-between">
                    <Link href={`/admin/products/${prod.id}/edit`} className="text-[10px] text-[#3b82f6] hover:underline">
                      Edit
                    </Link>
                    <button 
                      onClick={() => handleDeleteProduct(prod.id, prod.title)} 
                      className="text-[#ef4444] hover:bg-red-50 p-1 rounded transition-colors"
                      title="Delete Product"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  )
}
