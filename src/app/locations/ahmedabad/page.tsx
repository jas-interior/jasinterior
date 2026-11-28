import type { Metadata } from 'next'
import MainLayout from '@/components/layout/MainLayout'
import Link from 'next/link'
import Image from 'next/image'
import { 
  MapPin, Phone, Factory, Truck, Gem, CheckCircle2, 
  Clock, ShieldCheck, Ruler, ArrowRight, MessageCircle, 
  Star, Sparkles, Navigation, Layers, Award, Check,
  Sliders, Palette, Hammer, Compass, Eye, HeartHandshake, PhoneCall
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'JAS INTERIOR Ahmedabad Factory | Custom Luxury Furniture Manufacturer',
  description: 'Experience luxury custom furniture crafted directly at our Ahmedabad factory in Narol. Bespoke sofas, designer beds, sliding wardrobes & Italian dining tables at direct manufacturer prices. Free home measurement across Ahmedabad.',
  keywords: [
    'custom furniture manufacturer ahmedabad',
    'luxury sofa manufacturer ahmedabad',
    'custom sofa maker ahmedabad',
    'furniture factory narol ahmedabad',
    'sofa set manufacturer ahmedabad',
    'custom bed manufacturer ahmedabad',
    'sliding wardrobe maker ahmedabad',
    'italian dining table ahmedabad',
    'direct factory furniture ahmedabad',
    'furniture shop in bopal ahmedabad',
    'furniture showroom sg highway ahmedabad',
    'furniture maker sindhu bhavan road',
    'turnkey interior ahmedabad'
  ],
  alternates: {
    canonical: 'https://www.jasinterior.store/locations/ahmedabad',
  },
  openGraph: {
    title: 'Custom Furniture Manufacturer in Ahmedabad | JAS INTERIOR Factory',
    description: 'Direct factory pricing on luxury sofas, beds, wardrobes & turnkey interiors in Ahmedabad. Visit our Narol experience center.',
    url: 'https://www.jasinterior.store/locations/ahmedabad',
    siteName: 'JAS INTERIOR',
    images: [{ url: '/assets/turnkey_hero.webp', width: 1200, height: 800, alt: 'JAS INTERIOR Ahmedabad Factory & Luxury Living Room' }],
    locale: 'en_IN',
    type: 'website',
  },
}

const ahmedabadLocalities = [
  { name: 'SG Highway & Sindhu Bhavan Road', type: 'Luxury Penthouses & Villas', time: 'Free Delivery & Setup' },
  { name: 'Bopal, South Bopal & Shela', type: 'Premium 3 & 4 BHK Apartments', time: 'Free Delivery & Setup' },
  { name: 'Satellite & Prahlad Nagar', type: 'Designer Urban Residences', time: 'Free Delivery & Setup' },
  { name: 'Bodakdev & Vastrapur', type: 'Contemporary Architectural Homes', time: 'Free Delivery & Setup' },
  { name: 'Thaltej & Science City Road', type: 'Spacious Bungalows & Estates', time: 'Free Delivery & Setup' },
  { name: 'Gota, Vaishnodevi & Chandkheda', type: 'Modern Gated Townships', time: 'Free Delivery & Setup' },
  { name: 'Maninagar, Isanpur & Kankaria', type: 'Classic & Modern Living Spaces', time: 'Free Delivery & Setup' },
  { name: 'Narol & Vishala Highway', type: 'Direct Factory Experience Center', time: 'Walk-ins Welcome' },
]

const craftPillars = [
  {
    icon: Hammer,
    title: '100% Solid Teak & BWP Marine Ply',
    desc: 'We never compromise on the skeleton. Kiln-dried seasoned teak wood frames combined with genuine boiling-water-proof (BWP) marine ply ensure zero sagging and lifetime termite resistance.',
    highlight: '10-Year Warranty'
  },
  {
    icon: Sliders,
    title: 'High-Density Ergonomic Cushioning',
    desc: 'Crafted with premium 40-density high-resilience (HR) Sleepwell/Royal foam, pocket coils, and micro-fiber cushioning layers for hotel-grade luxury seating that holds shape for decades.',
    highlight: 'Zero-Sag Foam'
  },
  {
    icon: Palette,
    title: '500+ Curated Global Fabrics',
    desc: 'Choose from rich imported Turkish velvets, spill-resistant suede, breathable textured linen, bouclé, and ultra-durable Italian leatherettes. Touch and compare swatches live at our workshop.',
    highlight: 'Stain & Pet Resistant'
  },
  {
    icon: Gem,
    title: 'PVD Titanium & Italian Marble Detailing',
    desc: 'From brushed champagne gold PVD-coated stainless steel accents to imported Onyx and Italian marble tabletops, every piece exudes understated elegance and architectural finesse.',
    highlight: 'Luxury Finishes'
  }
]

const comparisonData = [
  {
    feature: 'Price Markup',
    showroom: '30% – 50% extra for SG Highway showroom rents & middlemen',
    jas: 'Direct Factory Price. You pay only for pure materials & craftsmanship.'
  },
  {
    feature: 'Custom Dimensions',
    showroom: 'Fixed sizes only. Customizing size costs heavy customization fees',
    jas: '100% Made-to-Measure to the exact millimeter of your room plan.'
  },
  {
    feature: 'Raw Frame Inspection',
    showroom: 'Impossible. You only see finished upholstery and cannot check internal wood',
    jas: 'Visit our Narol factory anytime to inspect raw wood & foam before upholstery.'
  },
  {
    feature: 'Fabric & Color Selection',
    showroom: 'Limited catalog swatches in retail binders',
    jas: 'Over 500+ fabric bolts and genuine leatherette shades available on-site.'
  },
  {
    feature: 'Warranty & Support',
    showroom: 'Third-party warranty with delays and finger-pointing',
    jas: 'Direct 10-Year Manufacturer Warranty with personal artisan assistance.'
  }
]

const featuredDesigns = [
  {
    title: 'Emerald Green Luxury Living Room',
    category: 'Custom Sectional Sofa',
    image: 'https://yvascdhszrrqzqkmbihl.supabase.co/storage/v1/object/public/products/emerald-green-luxury-living-room-2-1789668974982.webp',
    desc: 'Opulent deep emerald velvet with brushed gold PVD trims and modular seating configuration for Ahmedabad luxury villas.',
    price: '₹35,000 onwards'
  },
  {
    title: 'Luxurious Blue Sectional Suite',
    category: 'L-Shape Lounger Sofa',
    image: 'https://yvascdhszrrqzqkmbihl.supabase.co/storage/v1/object/public/products/luxurious-blue-sectional-living-room-1789668985150.webp',
    desc: 'Contoured armrests, premium royal blue textured fabric with ergonomic back cushions for maximum movie-night comfort.',
    price: '₹35,000 onwards'
  },
  {
    title: 'Warm Neutral Modern Living Room',
    category: 'Contemporary Minimalist Sofa',
    image: 'https://yvascdhszrrqzqkmbihl.supabase.co/storage/v1/object/public/products/warm-neutral-modern-living-room-1789669075825.webp',
    desc: 'Soft beige high-density bouclé seating tailored for bright apartments on Sindhu Bhavan Road and Bopal.',
    price: '₹50,000 onwards'
  },
  {
    title: 'Luxe Taupe Suite with Gold Accents',
    category: 'Luxury Designer Sofa',
    image: 'https://yvascdhszrrqzqkmbihl.supabase.co/storage/v1/object/public/products/luxe-taupe-living-room-with-gold-accents-1789668980451.webp',
    desc: 'Sleek fluted profile with champagne gold detailing, matching ottoman, and imported stain-repellent suede upholstery.',
    price: 'Custom on Request'
  }
]

const clientReviews = [
  {
    name: 'Hardik Shah',
    location: 'South Bopal, Ahmedabad',
    text: 'Visited the Narol factory directly instead of buying from SG Highway showrooms. We saved almost ₹45,000 on our 8-seater custom L-sofa and king hydraulic bed. The wood quality and finish are genuinely five-star.',
    item: 'Custom Sectional & Hydraulic Bed'
  },
  {
    name: 'Mehul Prajapati',
    location: 'Sindhu Bhavan Road, Ahmedabad',
    text: 'JAS INTERIOR made a customized Italian marble dining set and curved sofa for our 4 BHK penthouse. Jafar bhai and Aakash ensured the exact fabric shade we wanted. Outstanding craftsmanship!',
    item: 'Italian Marble Dining & Sofa'
  },
  {
    name: 'Dr. Anjali Patel',
    location: 'Prahlad Nagar, Ahmedabad',
    text: 'Superb experience visiting their workshop. They showed us the internal frame, foam density, and wood structure before stitching the fabric. 100% transparent and reliable factory.',
    item: 'Full Living Room Suite'
  }
]

const faqs = [
  {
    q: 'Where is JAS INTERIOR factory located in Ahmedabad?',
    a: 'Our factory and experience center is located at Plot No. 2, A-One Estate, Opp. Nayara Petrol Pump, Vishala Narol Highway, Near Arvee Denim Factory, Narol, Ahmedabad – 382405. Visitors are welcome Monday to Sunday from 9:00 AM to 8:00 PM.'
  },
  {
    q: 'Can I visit the factory to check wood quality and fabric swatches before placing an order?',
    a: 'Yes, absolutely! We encourage all clients to visit our Narol workshop. You can touch raw materials (solid teak wood, Century/Greenply marine ply), test foam densities, browse 500+ fabric swatches, and witness master artisans crafting furniture live.'
  },
  {
    q: 'How much can I save by buying directly from the JAS INTERIOR factory compared to retail showrooms in Ahmedabad?',
    a: 'Because you buy straight from the manufacturing unit with zero showroom rent markups, middleman commissions, or retail dealer margins, you typically save 30% to 40% on identical or superior quality furniture.'
  },
  {
    q: 'Do you provide free home measurement and design consultation in Ahmedabad?',
    a: 'Yes! For apartments and villas in Bopal, SG Highway, Satellite, Gota, Prahlad Nagar, and across Ahmedabad, our team visits your doorstep with fabric catalogs and measurement tools to inspect your space accurately.'
  },
  {
    q: 'How long does custom furniture manufacturing take, and do you deliver to my home?',
    a: 'Standard custom pieces take between 7 to 14 days to craft depending on design complexity. Once ready, our professional transport team delivers and installs the furniture inside your home anywhere in Ahmedabad.'
  }
]

export default function AhmedabadLocationPage() {
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'FurnitureStore', 'HomeGoodsStore'],
    '@id': 'https://www.jasinterior.store/locations/ahmedabad#localbusiness',
    name: 'JAS INTERIOR - Custom Furniture Manufacturer Ahmedabad',
    legalName: 'JAS INTERIOR',
    url: 'https://www.jasinterior.store/locations/ahmedabad',
    logo: 'https://www.jasinterior.store/logo.webp',
    image: 'https://www.jasinterior.store/assets/turnkey_hero.webp',
    telephone: '+918866531993',
    email: 'support@jasinterior.store',
    priceRange: '₹₹₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Plot No. 2, A-One Estate, Opp. Nayara Petrol Pump, Vishala Narol Highway, Near Arvee Denim Factory, Narol',
      addressLocality: 'Ahmedabad',
      addressRegion: 'Gujarat',
      postalCode: '382405',
      addressCountry: 'IN'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '22.9752267',
      longitude: '72.5685398'
    },
    hasMap: 'https://www.google.com/maps/place/JAS+INTERIOR/@22.9752267,72.5685398,17z/data=!3m1!4b1!4m6!3m5!1s0x395e85b813accfa1:0x690883fe6c0361d8',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '09:00',
        closes: '20:00'
      }
    ],
    areaServed: ahmedabadLocalities.map(loc => ({
      '@type': 'AdministrativeArea',
      name: `${loc.name}, Ahmedabad, Gujarat`
    }))
  }

  const faqSchemaData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(item => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a
      }
    }))
  }

  return (
    <MainLayout>
      {/* Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchemaData) }}
      />

      <div className="bg-[#fcfbf9] text-[#1a1a1a]">

        {/* TOP VIP ANNOUNCEMENT RIBBON */}
        <div className="bg-[#111111] text-[#c8941a] py-2.5 px-4 text-xs border-b border-[#222222]">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
            <div className="flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="tracking-wide">Ahmedabad Factory & Experience Center is <strong>Open Today (9 AM – 8 PM)</strong></span>
            </div>
            <div className="flex items-center gap-4 text-[11px] text-[#e0e0e0]">
              <span className="hidden md:inline">Plot No. 2, A-One Estate, Narol, Ahmedabad</span>
              <a href="tel:8866531993" className="text-[#c8941a] hover:underline flex items-center gap-1 font-semibold">
                <PhoneCall size={12} /> +91 8866531993
              </a>
            </div>
          </div>
        </div>

        {/* HERO SECTION - ULTRA LUXURY ARCHITECTURAL EDITORIAL */}
        <section className="relative overflow-hidden pt-8 pb-16 lg:py-20 border-b border-[#eae6df]">
          {/* Subtle Ambient Background Gradients */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#c8941a]/5 rounded-full blur-3xl pointer-events-none -mr-40 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#c8941a]/5 rounded-full blur-3xl pointer-events-none -ml-40 -mb-20"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Breadcrumb Navigation */}
            <div className="flex items-center gap-2 text-xs text-[#777] mb-8">
              <Link href="/" className="hover:text-[#c8941a] transition-colors">Home</Link>
              <span>/</span>
              <span className="text-[#c8941a] font-medium">Ahmedabad Experience Center</span>
            </div>

            <div className="grid lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Column: Brand Story & Conversion */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111] text-[#c8941a] text-xs font-semibold uppercase tracking-wider mb-6 shadow-sm border border-[#c8941a]/30">
                  <Sparkles size={14} className="text-[#c8941a]" />
                  <span>Direct Factory Workshop • Narol, Ahmedabad</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[3.6rem] font-light text-[#111111] leading-[1.12] mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                  The Factory Where <br />
                  <span className="italic font-normal" style={{
                    background: 'linear-gradient(135deg, #c8941a 0%, #e9a825 50%, #9b7213 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}>
                    Luxury Furniture is Born.
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-[#555555] leading-relaxed max-w-2xl mb-8">
                  Skip retail showroom rents and middleman markups of <strong>30% to 40%</strong>. We invite Ahmedabad homeowners, architects, and designers into our manufacturing facility to touch real teak, inspect high-density cushioning, and commission bespoke furniture tailored to their exact floor plan.
                </p>

                {/* VIP Action Buttons */}
                <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 mb-10">
                  <a
                    href="https://wa.me/918866531993?text=Namaste%20JAS%20INTERIOR%2C%20I%20am%20from%20Ahmedabad%20and%20want%20to%20visit%20your%20Narol%20factory%20for%20custom%20furniture."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-7 py-4 rounded-xl bg-green-600 hover:bg-green-700 text-white font-bold text-sm flex items-center gap-2.5 shadow-lg shadow-green-600/20 transition-all hover:scale-[1.02]"
                  >
                    <MessageCircle size={18} />
                    <span>WhatsApp Factory Inquiry</span>
                  </a>

                  <a
                    href="tel:8866531993"
                    className="px-7 py-4 rounded-xl btn-gold font-bold text-sm flex items-center gap-2.5 shadow-lg shadow-[#c8941a]/20 transition-all hover:scale-[1.02]"
                  >
                    <Phone size={18} />
                    <span>Call Jafar: 8866531993</span>
                  </a>

                  <a
                    href="#factory-map"
                    className="px-6 py-4 rounded-xl bg-white border border-[#d8d3c9] hover:border-[#c8941a] text-[#111111] font-bold text-sm flex items-center gap-2 transition-all hover:bg-[#faf7f2]"
                  >
                    <Navigation size={17} className="text-[#c8941a]" />
                    <span>Get Factory Location</span>
                  </a>
                </div>

                {/* Micro Guarantee Badges */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[#eae6df]">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 size={18} className="text-[#c8941a] flex-shrink-0" />
                    <span className="text-xs font-semibold text-[#333]">30-40% Factory Direct</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck size={18} className="text-[#c8941a] flex-shrink-0" />
                    <span className="text-xs font-semibold text-[#333]">10-Yr Solid Frame</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Ruler size={18} className="text-[#c8941a] flex-shrink-0" />
                    <span className="text-xs font-semibold text-[#333]">100% Custom Sizes</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Truck size={18} className="text-[#c8941a] flex-shrink-0" />
                    <span className="text-xs font-semibold text-[#333]">Ahmedabad Delivery</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Architectural Image Composition */}
              <div className="lg:col-span-5 relative">
                <div className="relative mx-auto max-w-md lg:max-w-none">
                  {/* Distinctive Luxury Arch Mask Frame */}
                  <div className="relative aspect-[4/5] overflow-hidden rounded-t-[140px] rounded-br-[60px] rounded-bl-[20px] shadow-2xl border-4 border-white bg-white">
                    <Image
                      src="/assets/turnkey_hero.webp"
                      alt="Luxury Living Room Custom Made by JAS INTERIOR Ahmedabad Factory"
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-700"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    
                    {/* Bottom Floating Overlay */}
                    <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-white/40 shadow-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-[10px] font-bold text-[#c8941a] uppercase tracking-wider">Ahmedabad Masterpiece</div>
                          <div className="text-sm font-bold text-[#111111]">Direct from Narol Workshop</div>
                        </div>
                        <div className="text-right">
                          <span className="inline-block px-2.5 py-1 rounded-full bg-[#111] text-[#c8941a] text-[10px] font-bold">10-Yr Guarantee</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Floating Gold Experience Badge */}
                  <div className="absolute -top-4 -left-4 sm:-left-8 bg-[#111111] text-white p-4 sm:p-5 rounded-2xl shadow-xl border border-[#c8941a]/40 max-w-[190px]">
                    <div className="flex items-center gap-1 text-[#c8941a] mb-1">
                      <Star size={14} fill="#c8941a" />
                      <Star size={14} fill="#c8941a" />
                      <Star size={14} fill="#c8941a" />
                      <Star size={14} fill="#c8941a" />
                      <Star size={14} fill="#c8941a" />
                    </div>
                    <div className="text-xs font-bold text-white">15+ Years Mastery</div>
                    <div className="text-[10px] text-[#aaa] mt-0.5">Ahmedabad Custom Furniture Craftsmanship</div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 4 PILLARS OF WORKSHOP CRAFTSMANSHIP */}
        <section className="py-20 px-4 bg-white border-b border-[#eae6df]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-bold text-[#c8941a] uppercase tracking-[0.2em] block mb-2">Uncompromising Quality</span>
              <h2 className="text-3xl sm:text-4xl font-light text-[#111]" style={{ fontFamily: 'Playfair Display, serif' }}>
                Inside Our <span className="font-semibold italic">Ahmedabad Workshop</span>
              </h2>
              <p className="text-sm sm:text-base text-[#666] mt-4 leading-relaxed">
                Every sofa, bed, and wardrobe is engineered from the ground up using authentic materials that retail showrooms frequently cut corners on.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {craftPillars.map((pillar, idx) => {
                const IconComponent = pillar.icon
                return (
                  <div key={idx} className="group p-8 rounded-3xl bg-[#faf8f5] border border-[#eae6df] hover:border-[#c8941a] hover:bg-white hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
                    <div>
                      <div className="w-14 h-14 rounded-2xl bg-white group-hover:bg-[#111] border border-[#e2ddd5] flex items-center justify-center text-[#c8941a] mb-6 shadow-sm transition-colors duration-300">
                        <IconComponent size={28} />
                      </div>
                      <span className="inline-block px-3 py-1 rounded-full bg-[#c8941a]/15 text-[#9b7213] text-[11px] font-bold mb-3">
                        {pillar.highlight}
                      </span>
                      <h3 className="text-lg font-bold text-[#111] mb-3 leading-snug">{pillar.title}</h3>
                      <p className="text-xs text-[#666] leading-relaxed mb-6">{pillar.desc}</p>
                    </div>
                    <div className="pt-4 border-t border-[#eae6df] flex items-center gap-2 text-xs font-bold text-[#c8941a]">
                      <span>Witness at Workshop</span>
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* FACTORY VS SHOWROOM COMPARISON MATRIX */}
        <section className="py-20 px-4 bg-[#f6f3ed] border-b border-[#eae6df]">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-xs font-bold text-[#c8941a] uppercase tracking-widest block mb-2">Transparency First</span>
              <h2 className="text-3xl sm:text-4xl font-light text-[#111]" style={{ fontFamily: 'Playfair Display, serif' }}>
                Retail Showrooms vs. <span className="font-semibold italic">JAS INTERIOR Factory</span>
              </h2>
              <p className="text-sm text-[#666] mt-3">
                See why smart homeowners in Bopal, Satellite, and SG Highway order straight from the workshop.
              </p>
            </div>

            <div className="bg-white rounded-3xl border border-[#e2ddd5] shadow-lg overflow-hidden">
              <div className="grid grid-cols-12 bg-[#111111] text-white p-5 text-xs sm:text-sm font-bold tracking-wider uppercase">
                <div className="col-span-4 sm:col-span-3 text-[#aaa]">Key Aspect</div>
                <div className="col-span-4 sm:col-span-4 text-[#e0a96d]">SG Highway Showrooms</div>
                <div className="col-span-4 sm:col-span-5 text-[#c8941a] flex items-center gap-1.5">
                  <Sparkles size={14} /> JAS INTERIOR Factory
                </div>
              </div>

              <div className="divide-y divide-[#eae6df]">
                {comparisonData.map((row, idx) => (
                  <div key={idx} className="grid grid-cols-12 p-5 text-xs sm:text-sm items-center hover:bg-[#faf8f5] transition-colors">
                    <div className="col-span-4 sm:col-span-3 font-bold text-[#111]">{row.feature}</div>
                    <div className="col-span-4 sm:col-span-4 text-[#777] pr-2 leading-relaxed">{row.showroom}</div>
                    <div className="col-span-4 sm:col-span-5 text-[#111] font-medium flex items-start gap-2 leading-relaxed">
                      <Check size={16} className="text-green-600 flex-shrink-0 mt-0.5" />
                      <span>{row.jas}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center mt-8">
              <a
                href="https://wa.me/918866531993?text=Namaste%20JAS%20INTERIOR%2C%20I%20want%20a%20factory-direct%20quote%20for%20my%20furniture."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#111111] text-[#c8941a] font-bold text-xs uppercase tracking-wider hover:bg-black transition-colors"
              >
                <span>Request Comparative Factory Quote</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>

        {/* BESPOKE DESIGNS CURATED FOR AHMEDABAD */}
        <section className="py-20 px-4 bg-white border-b border-[#eae6df]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
              <div>
                <span className="text-xs font-bold text-[#c8941a] uppercase tracking-widest">Handcrafted In Narol</span>
                <h2 className="text-3xl sm:text-4xl font-light text-[#111] mt-1" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Popular Living Room & Bedroom Collections
                </h2>
              </div>
              <Link href="/gallery" className="mt-4 md:mt-0 text-sm font-bold text-[#c8941a] hover:underline flex items-center gap-1.5">
                <span>View Full 100+ Design Gallery</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
              {featuredDesigns.map((prod, idx) => (
                <div key={idx} className="group bg-[#faf8f5] rounded-3xl border border-[#eae6df] overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-black/5">
                      <Image
                        src={prod.image}
                        alt={prod.title}
                        fill
                        className="object-cover group-hover:scale-108 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      />
                      <div className="absolute top-3 left-3 bg-[#111111]/90 backdrop-blur-xs text-[#c8941a] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                        {prod.category}
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-base font-bold text-[#111111] mb-2 group-hover:text-[#c8941a] transition-colors">{prod.title}</h3>
                      <p className="text-xs text-[#666666] leading-relaxed mb-4">{prod.desc}</p>
                      <div className="text-sm font-bold text-[#111]">{prod.price}</div>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <a
                      href={`https://wa.me/918866531993?text=Hello%20JAS%20INTERIOR%2C%20I%20like%20the%20${encodeURIComponent(prod.title)}%20seen%20on%20your%20Ahmedabad%20page.%20Can%20you%20share%20details%3F`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 px-4 rounded-xl bg-white group-hover:bg-[#111] text-[#111] group-hover:text-[#c8941a] border border-[#d8d3c9] group-hover:border-[#111] text-xs font-bold flex items-center justify-center gap-2 transition-all"
                    >
                      <MessageCircle size={15} />
                      <span>Inquire on WhatsApp</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* AHMEDABAD NEIGHBORHOODS SERVED */}
        <section className="py-20 px-4 bg-[#faf8f5] border-b border-[#eae6df]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-xs font-bold text-[#c8941a] uppercase tracking-widest block mb-2">Doorstep Service</span>
              <h2 className="text-3xl sm:text-4xl font-light text-[#111]" style={{ fontFamily: 'Playfair Display, serif' }}>
                Delivering to Ahmedabad’s <span className="font-semibold italic">Finest Neighborhoods</span>
              </h2>
              <p className="text-sm text-[#666] mt-3">
                Our logistics and assembly craftsmen handle delivery and room placement with protective blankets and white-glove setup.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {ahmedabadLocalities.map((loc, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-white border border-[#eae6df] hover:border-[#c8941a] hover:shadow-md transition-all">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#c8941a]/15 text-[#c8941a] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <MapPin size={16} />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-[#111]">{loc.name}</h3>
                      <p className="text-[11px] text-[#777] mt-1">{loc.type}</p>
                      <span className="inline-block mt-2 text-[10px] font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded-md border border-green-200">
                        {loc.time}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <p className="text-xs text-[#666]">
                Also serving <strong>Gandhinagar, Vadodara, Surat, Rajkot, and Anand</strong> with customized transit logistics.
              </p>
            </div>
          </div>
        </section>

        {/* CLIENT REVIEWS FROM AHMEDABAD */}
        <section className="py-20 px-4 bg-white border-b border-[#eae6df]">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-bold text-[#c8941a] uppercase tracking-widest block mb-2">Verified Testimonials</span>
              <h2 className="text-3xl sm:text-4xl font-light text-[#111]" style={{ fontFamily: 'Playfair Display, serif' }}>
                What Ahmedabad Clients Say
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {clientReviews.map((rev, idx) => (
                <div key={idx} className="p-8 rounded-3xl bg-[#faf8f5] border border-[#eae6df] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1 text-[#c8941a] mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={15} fill="#c8941a" />
                      ))}
                    </div>
                    <p className="text-xs text-[#555] leading-relaxed italic mb-6">"{rev.text}"</p>
                  </div>
                  <div className="pt-4 border-t border-[#eae6df]">
                    <div className="text-xs font-bold text-[#111]">{rev.name}</div>
                    <div className="text-[11px] text-[#888]">{rev.location}</div>
                    <div className="text-[10px] text-[#c8941a] font-semibold mt-1">Ordered: {rev.item}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE CENTER LOCATION & OFFICIAL GOOGLE MAP */}
        <section id="factory-map" className="py-20 px-4 bg-[#111111] text-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              
              {/* Left Visit Info */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <span className="text-xs font-bold text-[#c8941a] uppercase tracking-widest">Plan Your Visit</span>
                  <h2 className="text-3xl sm:text-4xl font-light text-white mt-2 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                    Ahmedabad Factory & <br /><span className="italic font-normal text-[#c8941a]">Experience Center</span>
                  </h2>
                  <p className="text-sm text-[#aaa] leading-relaxed">
                    Step onto our workshop floor. Touch raw timber, feel velvet & bouclé fabrics, test foam firmness, and design your bespoke pieces alongside our master artisans.
                  </p>
                </div>

                <div className="bg-[#1a1a1a] p-6 rounded-2xl border border-[#2d2d2d] space-y-4">
                  <div className="flex items-start gap-3.5">
                    <MapPin size={22} className="text-[#c8941a] mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="text-sm font-bold text-white">Factory Address</h3>
                      <p className="text-xs text-[#bbb] mt-1 leading-relaxed">
                        Plot No. 2, A-One Estate, Opp. Nayara Petrol Pump, Vishala Narol Highway, Near Arvee Denim Factory, Narol, Ahmedabad, Gujarat – 382405
                      </p>
                      <a
                        href="https://www.google.com/maps/place/JAS+INTERIOR/@22.9752267,72.5685398,17z/data=!3m1!4b1!4m6!3m5!1s0x395e85b813accfa1:0x690883fe6c0361d8"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#c8941a] hover:underline mt-2.5"
                      >
                        <Navigation size={13} />
                        <span>Open Directions in Google Maps</span>
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 pt-3.5 border-t border-[#2a2a2a]">
                    <Clock size={20} className="text-[#c8941a] mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="text-sm font-bold text-white">Opening Hours</h3>
                      <p className="text-xs text-[#bbb] mt-0.5">Monday to Sunday: 9:00 AM – 8:00 PM</p>
                      <p className="text-[11px] text-[#888]">Open 7 Days a Week for Factory Tours</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 pt-3.5 border-t border-[#2a2a2a]">
                    <Phone size={20} className="text-[#c8941a] mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="text-sm font-bold text-white">Direct Artisan Phone Lines</h3>
                      <p className="text-xs text-[#bbb] mt-0.5">Jafar Pathan: <a href="tel:8866531993" className="text-white hover:text-[#c8941a] font-semibold">+91 8866531993</a></p>
                      <p className="text-xs text-[#bbb]">Akash Parmar: <a href="tel:9173293129" className="text-white hover:text-[#c8941a] font-semibold">+91 9173293129</a></p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="https://wa.me/918866531993?text=Namaste%20JAS%20INTERIOR%2C%20I%20am%20planning%20to%20visit%20your%20Narol%20factory%20in%20Ahmedabad."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3.5 px-5 rounded-xl bg-green-600 hover:bg-green-700 text-white text-xs font-bold flex items-center justify-center gap-2 text-center transition-all"
                  >
                    <MessageCircle size={16} />
                    <span>Book Factory Visit on WhatsApp</span>
                  </a>
                  <a
                    href="tel:8866531993"
                    className="py-3.5 px-6 rounded-xl btn-gold text-xs font-bold flex items-center justify-center gap-2 text-center"
                  >
                    <Phone size={16} />
                    <span>Call Now</span>
                  </a>
                </div>
              </div>

              {/* Right Official Map Embed */}
              <div className="lg:col-span-7">
                <div className="p-2 sm:p-3 rounded-3xl bg-[#1e1e1e] border-2 border-[#c8941a]/40 shadow-2xl overflow-hidden">
                  <div className="relative w-full h-[450px] sm:h-[500px] rounded-2xl overflow-hidden">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3673.3208359006017!2d72.56853977531291!3d22.975226679206855!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e85b813accfa1%3A0x690883fe6c0361d8!2sJAS%20INTERIOR!5e0!3m2!1sen!2sin!4v1795865891183!5m2!1sen!2sin"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen={false}
                      loading="lazy"
                      referrerPolicy="strict-origin-when-cross-origin"
                      title="JAS INTERIOR Ahmedabad Factory Official Map Location"
                    />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* FREQUENTLY ASKED QUESTIONS */}
        <section className="py-20 px-4 bg-white border-t border-[#eae6df]">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-xs font-bold text-[#c8941a] uppercase tracking-widest block mb-2">Helpful Information</span>
              <h2 className="text-3xl sm:text-4xl font-light text-[#111]" style={{ fontFamily: 'Playfair Display, serif' }}>
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="bg-[#faf8f5] p-6 sm:p-7 rounded-2xl border border-[#eae6df]">
                  <h3 className="text-base font-bold text-[#111] mb-2.5">{faq.q}</h3>
                  <p className="text-xs sm:text-sm text-[#666] leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* GRAND FINAL LUXURY CALL TO ACTION */}
        <section className="py-20 px-4 bg-[#faf8f5] border-t border-[#eae6df]">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-16 h-16 rounded-full bg-[#111111] text-[#c8941a] flex items-center justify-center mx-auto mb-6 shadow-md border border-[#c8941a]/30">
              <Compass size={32} />
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-[#111] mb-5" style={{ fontFamily: 'Playfair Display, serif' }}>
              Crafted in Ahmedabad. <br />
              <span className="font-semibold italic text-[#8c7b68]">Tailored for Your Home.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#666] max-w-2xl mx-auto mb-10 leading-relaxed">
              Send us your floor plan or Pinterest photo reference on WhatsApp, or book a free home measurement anywhere in Ahmedabad.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="https://wa.me/918866531993?text=Namaste%20JAS%20INTERIOR%2C%20I%20want%20to%20send%20my%20furniture%20design%20reference%20for%20my%20Ahmedabad%20home."
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-xl bg-green-600 hover:bg-green-700 text-white font-bold text-sm flex items-center gap-2 shadow-lg shadow-green-600/20 transition-all hover:scale-105"
              >
                <MessageCircle size={18} />
                <span>Send Design on WhatsApp</span>
              </a>
              <Link href="/inquiry" className="px-8 py-4 rounded-xl btn-gold font-bold text-sm flex items-center gap-2 shadow-lg shadow-[#c8941a]/20 transition-all hover:scale-105">
                <span>Request Detailed Quote</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

      </div>
    </MainLayout>
  )
}
