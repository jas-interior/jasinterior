import MainLayout from '@/components/layout/MainLayout'
import { Phone, Mail, MapPin, MessageCircle, Clock } from 'lucide-react'
import ContactForm from './ContactForm'

export const metadata = {
  title: 'Contact JAS INTERIOR | Custom Furniture in Gujarat',
  description: 'Get in touch with JAS INTERIOR. Visit our factory & experience center in Ahmedabad or contact us for custom furniture inquiries across Gujarat.',
}

export default function ContactPage() {
  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <div className="w-8 h-px bg-[#c8941a]" /><span className="text-xs text-[#c8941a] font-semibold uppercase tracking-widest">Get In Touch</span><div className="w-8 h-px bg-[#c8941a]" />
          </div>
          <h1 className="section-title">Contact JAS INTERIOR</h1>
          <p className="text-[#666666] mt-4 max-w-2xl mx-auto">Have a question about our furniture or want to discuss a custom design? We're here to help.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white border border-[#eaeaea] rounded-2xl p-6">
              <div className="w-12 h-12 bg-[#c8941a]/10 rounded-full flex items-center justify-center mb-4"><Phone className="text-[#c8941a]" /></div>
              <h3 className="font-semibold text-[#111111] mb-4">Contact Numbers</h3>
              <div className="space-y-3">
                <a href="tel:8866531993" className="flex items-center gap-3 text-[#555555] hover:text-[#c8941a]"><Phone size={16} className="text-[#555]" /> 8866531993 (Support)</a>
                <a href="tel:9173293129" className="flex items-center gap-3 text-[#555555] hover:text-[#c8941a]"><Phone size={16} className="text-[#555]" /> 9173293129 (Akash Parmar)</a>
              </div>
            </div>

            <div className="bg-white border border-[#eaeaea] rounded-2xl p-6">
              <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center mb-4"><MessageCircle className="text-green-500" /></div>
              <h3 className="font-semibold text-[#111111] mb-4">WhatsApp Support</h3>
              <p className="text-sm text-[#666666] mb-4">Fastest way to get quotes and share your custom designs with us.</p>
              <a href="https://wa.me/918866531993" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 bg-green-700/20 text-green-400 border border-green-700/30 rounded-xl text-sm font-semibold hover:bg-green-700/30 transition-colors">Chat on WhatsApp</a>
            </div>

            <div className="bg-white border border-[#eaeaea] rounded-2xl p-6">
              <div className="w-12 h-12 bg-[#c8941a]/10 rounded-full flex items-center justify-center mb-4"><MapPin className="text-[#c8941a]" /></div>
              <h3 className="font-semibold text-[#111111] mb-4">Our Factory & Experience Center</h3>
              <p className="text-sm text-[#555555] leading-relaxed mb-4">
                Plot No. 2, A-One Estate,<br />
                Opp. Nayara Petrol Pump,<br />
                Vishala Narol Highway, Near Arvee Denim Factory,<br />
                Narol, Ahmedabad, Gujarat – 382405
              </p>
              <div className="flex items-center gap-2 text-sm text-[#666666]"><Clock size={16} className="text-[#555]" /> Open Mon-Sat, 10 AM - 8 PM</div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white border border-[#eaeaea] rounded-3xl p-6 sm:p-10 h-full">
              <h2 className="font-serif text-2xl font-bold text-[#111111] mb-6" style={{fontFamily:'Playfair Display,serif'}}>Send us a Message</h2>
              <ContactForm />
            </div>
          </div>
        </div>

        {/* Google Maps Embed */}
        <div className="mt-12">
          <div className="bg-white border border-[#eaeaea] rounded-3xl p-3 sm:p-4 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 pb-3 gap-2">
              <div>
                <h3 className="font-semibold text-lg text-[#111111]">JAS INTERIOR Factory & Experience Center</h3>
                <p className="text-xs text-[#666666]">Plot No. 2, A-One Estate, Opp. Nayara Petrol Pump, Vishala Narol Highway, Narol, Ahmedabad – 382405</p>
              </div>
              <a
                href="https://www.google.com/maps/place/JAS+INTERIOR/@22.9752267,72.5685398,17z/data=!3m1!4b1!4m6!3m5!1s0x395e85b813accfa1:0x690883fe6c0361d8"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl btn-outline-gold text-xs font-semibold w-fit"
              >
                Open in Google Maps &rarr;
              </a>
            </div>
            <div className="w-full h-[400px] rounded-2xl overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3673.3208359006017!2d72.56853977531291!3d22.975226679206855!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e85b813accfa1%3A0x690883fe6c0361d8!2sJAS%20INTERIOR!5e0!3m2!1sen!2sin!4v1795865891183!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="JAS INTERIOR Factory Google Map"
              />
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
