import type { Metadata } from 'next'
import MainLayout from '@/components/layout/MainLayout'
import Link from 'next/link'
import { 
  MapPin, Phone, Factory, Truck, Gem, CheckCircle, 
  Clock, ShieldCheck, Ruler, ArrowRight, MessageCircle, 
  Star, Sparkles, Navigation, Layers, Award
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Custom Furniture Manufacturer in Ahmedabad | Factory Price Sofas & Beds - JAS INTERIOR',
  description: 'Looking for custom furniture in Ahmedabad? Visit JAS INTERIOR factory in Narol, Ahmedabad for bespoke luxury sofas, designer beds, sliding wardrobes & Italian dining tables at direct factory prices. Free home measurement & delivery across Ahmedabad.',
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
    title: 'Custom Furniture Manufacturer in Ahmedabad | JAS INTERIOR',
    description: 'Direct factory prices on custom sofas, beds, wardrobes, and luxury interiors in Ahmedabad. Visit our factory in Narol.',
    url: 'https://www.jasinterior.store/locations/ahmedabad',
    siteName: 'JAS INTERIOR',
    images: [{ url: '/logo.webp', width: 512, height: 512, alt: 'JAS INTERIOR Ahmedabad Factory' }],
    locale: 'en_IN',
    type: 'website',
  },
}

const ahmedabadLocalities = [
  { name: 'SG Highway & Sindhu Bhavan Road', desc: 'Luxury villas, penthouses & high-end apartments' },
  { name: 'Bopal, South Bopal & Shela', desc: 'Modern 2, 3 & 4 BHK apartments and duplexes' },
  { name: 'Satellite & Prahlad Nagar', desc: 'Premium living spaces & designer living rooms' },
  { name: 'Bodakdev & Vastrapur', desc: 'Bespoke custom sofas & contemporary interiors' },
  { name: 'Thaltej & Science City Road', desc: 'Spacious bungalows & architectural homes' },
  { name: 'Gota & Vaishnodevi Circle', desc: 'Fast-growing residential hubs & family flats' },
  { name: 'Maninagar & Isanpur', desc: 'Classic & modern custom wood furniture' },
  { name: 'Narol & Vishala Highway', desc: 'Direct factory pickup & experience center visit' },
  { name: 'Chandkheda & Motera', desc: 'Full-house custom furniture & turnkey packages' },
  { name: 'Paldi, Navrangpura & Ambawadi', desc: 'Heritage & contemporary urban homes' },
]

const categoriesAhmedabad = [
  {
    title: 'Luxury Sectional & L-Shape Sofas',
    desc: 'Custom-crafted for your exact living room layout. Choose from 500+ premium velvet, suede, and genuine leatherette fabrics with high-density comfort foam.',
    link: '/shop/sofa',
    tag: 'Direct Factory Price'
  },
  {
    title: 'Designer King & Queen Beds',
    desc: 'Heavy solid wood structure with smooth hydraulic storage, upholstered headboards, and tailored nightstands designed to maximize bedroom space.',
    link: '/shop/bed',
    tag: '10-Year Warranty'
  },
  {
    title: 'Floor-to-Ceiling Sliding Wardrobes',
    desc: 'BWP Marine plywood construction with premium acrylic, laminate, or tinted glass finishes. Soft-close German hardware and customized organizers.',
    link: '/shop/wardrobe',
    tag: 'Precision Fit'
  },
  {
    title: 'Italian & Onyx Marble Dining Tables',
    desc: 'Statement dining sets with solid teak wood or metallic gold PVD bases and imported quartz or marble tops. Available in 4, 6, and 8 seater configurations.',
    link: '/shop/dining-table',
    tag: 'Bespoke Crafted'
  },
]

const faqs = [
  {
    q: 'Where is JAS INTERIOR factory located in Ahmedabad?',
    a: 'Our factory and experience center is located at Plot No. 2, A-One Estate, Opp. Nayara Petrol Pump, Vishala Narol Highway, Near Arvee Denim Factory, Narol, Ahmedabad – 382405. Visitors are welcome Monday to Sunday from 9:00 AM to 8:00 PM.'
  },
  {
    q: 'Can I visit the factory to check wood quality and fabric swatches before placing an order?',
    a: 'Yes, absolutely! We encourage all clients to visit our Narol factory. You can inspect raw materials (solid teak wood, Century/Greenply marine ply), test foam densities, browse 500+ fabric swatches, and see ongoing furniture manufacturing in real-time.'
  },
  {
    q: 'How much can I save by buying directly from the JAS INTERIOR factory compared to retail showrooms in Ahmedabad?',
    a: 'Because you buy straight from the manufacturer with zero showroom rent markups, middleman commissions, or retail dealer margins, you typically save 30% to 40% on identical or superior quality furniture.'
  },
  {
    q: 'Do you provide free home measurement and consultation in Ahmedabad?',
    a: 'Yes! For apartments and homes in Bopal, SG Highway, Satellite, Gota, Prahlad Nagar, Narol, and across Ahmedabad, our design team visits your home with measurement tapes and sample catalogs to measure your space accurately.'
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
    image: 'https://www.jasinterior.store/logo.webp',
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
    })),
    makesOffer: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Custom Sofa Manufacturing Ahmedabad'
        }
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Custom Bed & Wardrobe Manufacturing Ahmedabad'
        }
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Turnkey Interior Execution Ahmedabad'
        }
      }
    ]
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

      <div className="bg-[#faf9f6]">
        {/* Breadcrumb Strip */}
        <div className="border-b border-[#eaeaea] bg-white py-3 px-4">
          <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs text-[#666]">
            <Link href="/" className="hover:text-[#c8941a] transition-colors">Home</Link>
            <span>/</span>
            <span>Locations</span>
            <span>/</span>
            <span className="text-[#111] font-semibold">Ahmedabad</span>
          </div>
        </div>

        {/* Hero Section */}
        <section className="py-12 md:py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-4xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#c8941a]/10 border border-[#c8941a]/30 text-xs md:text-sm font-semibold text-[#c8941a] mb-5">
                <Sparkles size={16} />
                <span>Direct Factory Experience Center • Narol, Ahmedabad</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#111111] leading-tight mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                Custom Furniture Manufacturer in <span style={{background:'linear-gradient(135deg,#c8941a,#e9a825,#c8941a)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>Ahmedabad</span>
              </h1>
              <p className="text-base sm:text-lg text-[#555555] leading-relaxed max-w-3xl mx-auto mb-8">
                Skip retail showroom markups. Get bespoke luxury sofas, designer beds, sliding wardrobes, and Italian dining tables crafted right at our Narol factory with 100% solid wood and direct manufacturer pricing.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                <a
                  href="https://wa.me/918866531993?text=Hello%20JAS%20INTERIOR%2C%20I%20am%20from%20Ahmedabad%20and%20need%20custom%20furniture."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold flex items-center gap-2 shadow-sm transition-all hover:scale-105"
                >
                  <MessageCircle size={18} />
                  <span>WhatsApp Consultation</span>
                </a>
                <a
                  href="tel:8866531993"
                  className="px-6 py-3.5 rounded-xl btn-gold font-semibold flex items-center gap-2 shadow-sm transition-all hover:scale-105"
                >
                  <Phone size={18} />
                  <span>Call: 8866531993</span>
                </a>
                <a
                  href="https://www.google.com/maps/place/JAS+INTERIOR/@22.9752267,72.5685398,17z/data=!3m1!4b1!4m6!3m5!1s0x395e85b813accfa1:0x690883fe6c0361d8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-white border border-[#eaeaea] hover:border-[#c8941a] text-[#111] font-semibold flex items-center gap-2 transition-all"
                >
                  <Navigation size={18} className="text-[#c8941a]" />
                  <span>Visit Factory Map</span>
                </a>
              </div>
            </div>

            {/* Quick Stat Badges */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-2xl border border-[#eaeaea] text-center shadow-xs">
                <div className="text-2xl sm:text-3xl font-bold text-[#c8941a] mb-1">30-40%</div>
                <div className="text-xs sm:text-sm font-semibold text-[#111]">Direct Factory Savings</div>
                <div className="text-[11px] text-[#777] mt-0.5">No retail showroom markup</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-[#eaeaea] text-center shadow-xs">
                <div className="text-2xl sm:text-3xl font-bold text-[#c8941a] mb-1">10-Year</div>
                <div className="text-xs sm:text-sm font-semibold text-[#111]">Structural Warranty</div>
                <div className="text-[11px] text-[#777] mt-0.5">Teak & BWP marine plywood</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-[#eaeaea] text-center shadow-xs">
                <div className="text-2xl sm:text-3xl font-bold text-[#c8941a] mb-1">500+</div>
                <div className="text-xs sm:text-sm font-semibold text-[#111]">Fabric & Shade Swatches</div>
                <div className="text-[11px] text-[#777] mt-0.5">Velvet, suede & leatherette</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-[#eaeaea] text-center shadow-xs">
                <div className="text-2xl sm:text-3xl font-bold text-[#c8941a] mb-1">100%</div>
                <div className="text-xs sm:text-sm font-semibold text-[#111]">Ahmedabad Delivery</div>
                <div className="text-[11px] text-[#777] mt-0.5">White-glove home installation</div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Buy From Factory Section */}
        <section className="py-16 px-4 bg-white border-y border-[#eaeaea]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#111] mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                Why Ahmedabad Homeowners Prefer JAS INTERIOR
              </h2>
              <p className="text-sm sm:text-base text-[#666]">
                Buying custom furniture directly from the factory gives you complete control over dimensions, materials, and price.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-6 rounded-2xl bg-[#faf9f6] border border-[#eaeaea]">
                <div className="w-12 h-12 rounded-xl bg-[#c8941a]/10 flex items-center justify-center text-[#c8941a] mb-5">
                  <Factory size={26} />
                </div>
                <h3 className="text-lg font-bold text-[#111] mb-2">Direct Manufacturer Pricing</h3>
                <p className="text-sm text-[#666] leading-relaxed">
                  Retail showrooms on SG Highway or Sindhu Bhavan Road add huge rent overheads and salesperson commissions. By ordering straight from our Narol factory, you get genuine high-end quality at honest wholesale pricing.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#faf9f6] border border-[#eaeaea]">
                <div className="w-12 h-12 rounded-xl bg-[#c8941a]/10 flex items-center justify-center text-[#c8941a] mb-5">
                  <Ruler size={26} />
                </div>
                <h3 className="text-lg font-bold text-[#111] mb-2">Exact Made-to-Measure Fit</h3>
                <p className="text-sm text-[#666] leading-relaxed">
                  No standard sizes that crowd your balcony doors or leave awkward gaps. We customize every sofa length, bed height, and wardrobe configuration to fit your floor plan flawlessly.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#faf9f6] border border-[#eaeaea]">
                <div className="w-12 h-12 rounded-xl bg-[#c8941a]/10 flex items-center justify-center text-[#c8941a] mb-5">
                  <ShieldCheck size={26} />
                </div>
                <h3 className="text-lg font-bold text-[#111] mb-2">Live Factory Quality Check</h3>
                <p className="text-sm text-[#666] leading-relaxed">
                  You are welcome to step inside our workshop to check the solid wood frame, test the foam density before upholstery, and verify the craftsmanship before your furniture gets packed.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
              <div>
                <span className="text-xs font-semibold text-[#c8941a] uppercase tracking-wider">Bespoke Furniture Collection</span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#111] mt-1" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Popular Furniture Crafted for Ahmedabad Homes
                </h2>
              </div>
              <Link href="/gallery" className="mt-4 md:mt-0 text-sm font-semibold text-[#c8941a] hover:underline flex items-center gap-1">
                Browse Full Design Gallery <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {categoriesAhmedabad.map((cat, idx) => (
                <div key={idx} className="bg-white rounded-2xl border border-[#eaeaea] p-6 flex flex-col justify-between hover:shadow-md transition-shadow group">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#c8941a]/10 text-[11px] font-bold text-[#c8941a] mb-4">
                      {cat.tag}
                    </span>
                    <h3 className="text-lg font-bold text-[#111] mb-2 group-hover:text-[#c8941a] transition-colors">{cat.title}</h3>
                    <p className="text-xs text-[#666] leading-relaxed mb-6">{cat.desc}</p>
                  </div>
                  <Link href={cat.link} className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111] hover:text-[#c8941a] transition-colors pt-4 border-t border-[#eaeaea]">
                    <span>Explore Designs</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Localities SEO Grid */}
        <section className="py-16 px-4 bg-white border-y border-[#eaeaea]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111] text-xs font-medium text-[#c8941a] mb-3">
                <MapPin size={14} />
                <span>Ahmedabad Service Coverage</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#111] mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
                Doorstep Delivery & Installation Across Ahmedabad
              </h2>
              <p className="text-sm text-[#666]">
                Our dedicated logistics and assembly team delivers custom furniture to all major residential complexes, high-rises, and gated communities across Ahmedabad.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {ahmedabadLocalities.map((loc, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-[#faf9f6] border border-[#eaeaea] hover:border-[#c8941a] transition-colors">
                  <div className="flex items-start gap-2.5">
                    <MapPin size={16} className="text-[#c8941a] mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="text-xs font-bold text-[#111]">{loc.name}</h3>
                      <p className="text-[11px] text-[#777] mt-1 leading-snug">{loc.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 rounded-xl bg-[#c8941a]/10 border border-[#c8941a]/20 text-center max-w-2xl mx-auto">
              <p className="text-xs text-[#555]">
                Living elsewhere in Gujarat? We also deliver to <strong className="text-[#111]">Gandhinagar, Vadodara, Surat, Rajkot, Anand, and Bhavnagar</strong> with specialized transit packing.
              </p>
            </div>
          </div>
        </section>

        {/* Factory Visit Details & Map */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <span className="text-xs font-bold text-[#c8941a] uppercase tracking-wider">Experience Center & Workshop</span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#111] mt-1 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                    Visit Our Narol Factory
                  </h2>
                  <p className="text-sm text-[#666] leading-relaxed">
                    Come touch the fabrics, test the seating comfort, and discuss your custom layout with master craftsmen. Walk-ins and pre-booked appointments are both welcome.
                  </p>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-[#eaeaea] shadow-xs space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin size={20} className="text-[#c8941a] mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="text-sm font-bold text-[#111]">Factory Address</h3>
                      <p className="text-xs text-[#666] mt-1 leading-relaxed">
                        Plot No. 2, A-One Estate, Opp. Nayara Petrol Pump, Vishala Narol Highway, Near Arvee Denim Factory, Narol, Ahmedabad, Gujarat – 382405
                      </p>
                      <a
                        href="https://www.google.com/maps/place/JAS+INTERIOR/@22.9752267,72.5685398,17z/data=!3m1!4b1!4m6!3m5!1s0x395e85b813accfa1:0x690883fe6c0361d8"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#c8941a] hover:underline mt-2"
                      >
                        <Navigation size={14} /> Get Driving Directions
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-3 border-t border-[#eaeaea]">
                    <Clock size={20} className="text-[#c8941a] mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="text-sm font-bold text-[#111]">Working Hours</h3>
                      <p className="text-xs text-[#666] mt-0.5">Monday to Sunday: 9:00 AM – 8:00 PM</p>
                      <p className="text-[11px] text-[#888]">Open on all 7 days for factory tours</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-3 border-t border-[#eaeaea]">
                    <Phone size={20} className="text-[#c8941a] mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="text-sm font-bold text-[#111]">Direct Contact & WhatsApp</h3>
                      <p className="text-xs text-[#666] mt-0.5">Jafar Pathan: <a href="tel:8866531993" className="text-[#111] font-semibold hover:text-[#c8941a]">+91 8866531993</a></p>
                      <p className="text-xs text-[#666]">Akash Parmar: <a href="tel:9173293129" className="text-[#111] font-semibold hover:text-[#c8941a]">+91 9173293129</a></p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <a
                    href="https://wa.me/918866531993?text=Namaste%20JAS%20INTERIOR%2C%20I%20want%20to%20visit%20your%20Narol%20factory%20in%20Ahmedabad."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 px-4 rounded-xl bg-green-600 hover:bg-green-700 text-white text-xs font-bold flex items-center justify-center gap-2 text-center transition-colors"
                  >
                    <MessageCircle size={16} /> Book Factory Visit on WhatsApp
                  </a>
                  <a
                    href="tel:8866531993"
                    className="py-3 px-5 rounded-xl btn-gold text-xs font-bold flex items-center justify-center gap-2 text-center"
                  >
                    <Phone size={16} /> Call Now
                  </a>
                </div>
              </div>

              {/* Map Embed */}
              <div className="lg:col-span-7 bg-white p-2 rounded-2xl border border-[#eaeaea] shadow-md h-[460px] sm:h-[500px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3673.3208359006017!2d72.56853977531291!3d22.975226679206855!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e85b813accfa1%3A0x690883fe6c0361d8!2sJAS%20INTERIOR!5e0!3m2!1sen!2sin!4v1795865891183!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, borderRadius: '12px' }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  title="JAS INTERIOR Ahmedabad Factory Location Map"
                />
              </div>
            </div>
          </div>
        </section>

        {/* FAQs for Ahmedabad */}
        <section className="py-16 px-4 bg-white border-t border-[#eaeaea]">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-xs font-bold text-[#c8941a] uppercase tracking-wider">Clear Answers</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#111] mt-1" style={{ fontFamily: 'Playfair Display, serif' }}>
                Frequently Asked Questions - Ahmedabad
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="bg-[#faf9f6] p-6 rounded-2xl border border-[#eaeaea]">
                  <h3 className="text-sm sm:text-base font-bold text-[#111] mb-2">{faq.q}</h3>
                  <p className="text-xs sm:text-sm text-[#666] leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-16 px-4 bg-[#111] text-white">
          <div className="max-w-4xl mx-auto text-center">
            <Award size={36} className="text-[#c8941a] mx-auto mb-4" />
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Furnish Your Ahmedabad Home with True Craftsmanship
            </h2>
            <p className="text-sm sm:text-base text-[#aaa] max-w-2xl mx-auto mb-8">
              Send us your floor plan or photo reference on WhatsApp, or schedule a free site measurement with our expert team in Ahmedabad.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/inquiry" className="px-8 py-3.5 rounded-xl btn-gold font-bold text-sm">
                Request Free Quote
              </Link>
              <a
                href="https://wa.me/918866531993?text=Namaste%20JAS%20INTERIOR%2C%20I%20need%20custom%20furniture%20quote%20for%20my%20Ahmedabad%20home."
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 transition-colors"
              >
                Send Design on WhatsApp
              </a>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  )
}
