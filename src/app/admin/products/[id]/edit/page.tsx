'use client'
import { useState, useEffect, useRef } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { ArrowLeft, Save, Upload, X } from 'lucide-react'
import toast from 'react-hot-toast'

export default function EditProductPage() {
  const router = useRouter()
  const params = useParams()
  const id = params.id as string

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [categories, setCategories] = useState<any[]>([])
  const [variants, setVariants] = useState<{size: string, price: string}[]>([])
  const [imageUrls, setImageUrls] = useState<string[]>([])
  const [manualUrl, setManualUrl] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    description: '',
    short_description: '',
    category_id: '',
    price: '',
    price_enabled: true,
    featured: false,
    active: true
  })

  useEffect(() => {
    const loadData = async () => {
      const supabase = createClient()
      const [catsRes, prodRes] = await Promise.all([
        supabase.from('categories').select('id, name').eq('active', true),
        supabase.from('products').select('*').eq('id', id).single()
      ])

      if (catsRes.data) setCategories(catsRes.data)
      if (prodRes.data) {
        const p = prodRes.data
        if (p.images && Array.isArray(p.images)) setImageUrls(p.images)
        if (p.variants) setVariants(p.variants.map((v:any) => ({ size: v.size, price: v.price.toString() })));
        setFormData({
          title: p.title || '',
          slug: p.slug || '',
          description: p.description || '',
          short_description: p.short_description || '',
          category_id: p.category_id || '',
          price: p.price ? p.price.toString() : '',
          price_enabled: p.price_enabled ?? true,
          featured: p.featured ?? false,
          active: p.active ?? true
        })
      } else {
        toast.error('Product not found')
        router.push('/admin/products')
      }
      setLoading(false)
    }
    loadData()
  }, [id, router])

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (fileInputRef.current) fileInputRef.current.value = ''

    setIsUploading(true)
    const toastId = toast.loading('Compressing & Uploading image...')

    try {
      const img = new window.Image()
      const objectUrl = URL.createObjectURL(file)
      img.src = objectUrl

      await new Promise((resolve, reject) => {
        img.onload = resolve
        img.onerror = reject
      })

      const canvas = document.createElement('canvas')
      const size = Math.min(img.width, img.height)
      canvas.width = Math.min(size, 1200)
      canvas.height = Math.min(size, 1200)
      const ctx = canvas.getContext('2d')

      const startX = (img.width - size) / 2
      const startY = (img.height - size) / 2
      ctx?.drawImage(img, startX, startY, size, size, 0, 0, canvas.width, canvas.height)

      const blob: Blob = await new Promise((resolve, reject) => {
        canvas.toBlob((b) => {
          if (b) resolve(b)
          else reject(new Error('Canvas to Blob failed'))
        }, 'image/webp', 0.85)
      })

      const supabase = createClient()
      const safeSeoName = (formData.slug || 'product').toLowerCase().replace(/[^a-z0-9]+/g, '-')
      const fileName = `${safeSeoName}-${Date.now()}.webp`

      const { error } = await supabase.storage.from('products').upload(fileName, blob, {
        contentType: 'image/webp',
        cacheControl: '3600',
        upsert: false
      })

      if (error) {
        if (error.message.includes('row-level security') || error.message.includes('policy') || (error as any).statusCode === '403') {
          throw new Error('Supabase Storage Policy missing. Run the SQL policy in Supabase SQL editor to allow uploads to products bucket.')
        }
        if (error.message.includes('Bucket not found')) {
          throw new Error('Supabase Storage bucket "products" does not exist. Please create it in your Supabase dashboard and make it public.')
        }
        throw error
      }

      const { data: { publicUrl } } = supabase.storage.from('products').getPublicUrl(fileName)
      setImageUrls(prev => [...prev, publicUrl])
      toast.success('Image compressed & uploaded!', { id: toastId })
    } catch (err: any) {
      console.error(err)
      toast.error(err.message || 'Image upload failed', { id: toastId, duration: 6000 })
    } finally {
      setIsUploading(false)
    }
  }

  const handleAddManualUrl = () => {
    if (!manualUrl.trim()) return
    setImageUrls(prev => [...prev, manualUrl.trim()])
    setManualUrl('')
    toast.success('Image link added!')
  }

  const removeImage = (idx: number) => {
    setImageUrls(imageUrls.filter((_, i) => i !== idx))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    const toastId = toast.loading('Saving changes...')

    try {
      const supabase = createClient()
      
      const payload = {
        title: formData.title,
        slug: formData.slug,
        description: formData.description,
        short_description: formData.short_description,
        category_id: formData.category_id || null,
        price: formData.price ? parseFloat(formData.price) : null,
        price_enabled: formData.price_enabled,
        featured: formData.featured,
        active: formData.active,
        images: imageUrls,
        variants: variants.filter(v => v.size && v.price).map(v => ({ size: v.size, price: Number(v.price) }))
      }

      const { error } = await supabase.from('products').update(payload).eq('id', id)
      
      if (error) throw error
      
      toast.success('Product updated successfully!', { id: toastId })
      router.push('/admin/products')
      router.refresh()
    } catch (err: any) {
      toast.error(err.message || 'Error updating product', { id: toastId })
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="p-8">Loading product details...</div>

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/products" className="w-10 h-10 rounded-full bg-white border border-[#eaeaea] flex items-center justify-center text-[#555] hover:text-[#111111] transition-colors"><ArrowLeft size={20} /></Link>
        <h1 className="text-2xl font-bold text-[#111111]">Edit Product</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white border border-[#eaeaea] p-6 rounded-2xl space-y-4">
          <h2 className="text-lg font-semibold text-[#111111] mb-4">Basic Details</h2>
          
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-[#555] mb-1">Product Title *</label>
              <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="input-gold" />
            </div>
            <div>
              <label className="block text-xs text-[#555] mb-1">SEO URL (Slug) *</label>
              <input required type="text" value={formData.slug} onChange={e => setFormData({...formData, slug: e.target.value})} className="input-gold" />
            </div>
          </div>

          <div>
            <label className="block text-xs text-[#555] mb-1">Category</label>
            <select value={formData.category_id} onChange={e => setFormData({...formData, category_id: e.target.value})} className="input-gold">
              <option value="">No Category</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs text-[#555] mb-1">Description</label>
            <textarea rows={4} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="input-gold resize-none" />
          </div>
        </div>

        {/* Images Manager */}
        <div className="bg-white border border-[#eaeaea] p-6 rounded-2xl space-y-4">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h2 className="text-lg font-semibold text-[#111111]">Product Images</h2>
              <p className="text-xs text-[#777]">Upload photo from device or paste direct image URL</p>
            </div>
            <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
          </div>

          {/* Direct URL input fallback */}
          <div className="flex gap-2 mb-4">
            <input 
              type="text" 
              value={manualUrl} 
              onChange={(e) => setManualUrl(e.target.value)} 
              placeholder="Paste Image URL directly (https://...)" 
              className="input-gold text-xs h-9 flex-1" 
            />
            <button 
              type="button" 
              onClick={handleAddManualUrl} 
              className="px-4 py-2 bg-[#111111] hover:bg-[#333333] text-white text-xs font-semibold rounded-lg shrink-0 transition-colors"
            >
              Add URL
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {imageUrls.map((url, i) => (
              <div key={i} className="relative aspect-square rounded-lg overflow-hidden bg-white border border-[#eaeaea] group">
                <img src={url} alt="" className="w-full h-full object-cover" />
                <button type="button" onClick={() => removeImage(i)} className="absolute top-2 right-2 w-6 h-6 bg-red-500/80 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"><X size={14} /></button>
              </div>
            ))}
            <button 
              type="button" 
              onClick={() => fileInputRef.current?.click()} 
              disabled={isUploading}
              className="aspect-square rounded-lg border-2 border-dashed border-[#eaeaea] hover:border-[#c8941a]/40 flex flex-col items-center justify-center text-[#666666] hover:text-[#c8941a] transition-colors disabled:opacity-50"
            >
              <Upload size={24} className="mb-2" />
              <span className="text-xs font-semibold">{isUploading ? 'Uploading...' : 'Upload Image'}</span>
            </button>
          </div>
        </div>

        <div className="bg-white border border-[#eaeaea] p-6 rounded-2xl space-y-4">
          <h2 className="text-lg font-semibold text-[#111111] mb-4">Pricing & Status</h2>
          
          <div className="flex items-center gap-3 mb-4">
            <input type="checkbox" id="price_enabled" checked={formData.price_enabled} onChange={e => setFormData({...formData, price_enabled: e.target.checked})} className="w-4 h-4 accent-[#c8941a]" />
            <label htmlFor="price_enabled" className="text-sm text-[#111111]">Show Price (If unchecked, shows "Price on Request")</label>
          </div>

          {formData.price_enabled && (
            <div className="space-y-4">
              <div><label className="block text-xs text-[#555] mb-1.5">Base Price (₹)</label><input type="number" name="price" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="input-gold" placeholder="e.g. 15000" /></div>
              
              <div className="pt-4 border-t border-[#eaeaea]">
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-semibold text-[#111111]">Size Variants (Optional)</label>
                  <div className="flex items-center gap-4">
                    {categories.find(c => c.id === formData.category_id)?.slug === 'regular-wardrobe' && (
                      <button type="button" onClick={() => setVariants([...variants, {size: '3 × 6.25 ft', price: ''}, {size: '4 × 6.25 ft', price: ''}, {size: '5 × 6.25 ft', price: ''}, {size: '6 × 6.25 ft', price: ''}, {size: '7 × 7 ft', price: ''}])} className="text-xs text-[#3b82f6] font-medium hover:underline">+ Quick Fill Wardrobe Sizes</button>
                    )}
                    {categories.find(c => c.id === formData.category_id)?.slug === 'regular-bed' && (
                      <button type="button" onClick={() => setVariants([...variants, {size: '4 × 6 ft', price: ''}, {size: '5 × 6 ft', price: ''}, {size: '6 × 6 ft', price: ''}])} className="text-xs text-[#3b82f6] font-medium hover:underline">+ Quick Fill Bed Sizes</button>
                    )}
                    <button type="button" onClick={() => setVariants([...variants, {size: '', price: ''}])} className="text-xs text-[#c8941a] font-medium hover:underline">+ Add Variant</button>
                  </div>
                </div>
                {variants.map((v, i) => (
                  <div key={i} className="flex items-center gap-2 mb-2">
                    <input type="text" placeholder="Size (e.g. 4 x 6 ft)" value={v.size} onChange={(e) => { const newV = [...variants]; newV[i].size = e.target.value; setVariants(newV) }} className="flex-1 border border-[#eaeaea] rounded-lg px-3 py-2 text-sm text-[#111111] focus:outline-none focus:border-[#c8941a]" style={{ minWidth: "120px" }} />
                    <input type="number" placeholder="Price" value={v.price} onChange={(e) => { const newV = [...variants]; newV[i].price = e.target.value; setVariants(newV) }} className="w-28 border border-[#eaeaea] rounded-lg px-3 py-2 text-sm text-[#111111] focus:outline-none focus:border-[#c8941a]" />
                    <button type="button" onClick={() => setVariants(variants.filter((_, idx) => idx !== i))} className="text-red-500 hover:bg-red-50 p-1.5 rounded-lg">X</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#eaeaea]">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={formData.active} onChange={e => setFormData({...formData, active: e.target.checked})} className="w-5 h-5 accent-[#c8941a]" />
              <span className="text-sm font-medium text-[#111111]">Active (Visible)</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={formData.featured} onChange={e => setFormData({...formData, featured: e.target.checked})} className="w-5 h-5 accent-[#c8941a]" />
              <span className="text-sm font-medium text-[#111111]">Featured Product</span>
            </label>
          </div>
        </div>

        <button type="submit" disabled={saving} className="w-full flex items-center justify-center gap-2 py-4 rounded-xl btn-gold font-semibold text-lg">
          <Save size={20} /> {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  )
}
