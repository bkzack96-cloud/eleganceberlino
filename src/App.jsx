import React, { useEffect, useState } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import { Facebook, Instagram, Music2, Send, Shield, Mail, Globe, MapPin, ArrowRight, PlayCircle, Info } from 'lucide-react'

const TG_URL = "https://t.me/elegance_berlin";

export default function App() {
  const [showPrivacy, setShowPrivacy] = useState(false)
  const [showTerms, setShowTerms] = useState(false)

  const handleJoinClick = () => {
    try { window.gtag && window.gtag('event', 'join_telegram_click', { event_category: 'engagement' }) } catch (e) {}
  }

  useEffect(() => {
    const handler = (e) => {
      const t = e.target
      if (t && t.matches && t.matches('a[href^="#"]')) {
        const id = t.getAttribute('href').slice(1)
        const el = document.getElementById(id)
        if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
      }
    }
    document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-neutral-950 text-neutral-100">
        {/* Header */}
        <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-neutral-950/60 bg-neutral-950/80 border-b border-neutral-800">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <a href="#home" className="flex items-center gap-2">
              <img src="/images/logo.png" alt="Elegance Berlin" className="w-7 h-7 object-contain"/>
              <span className="font-semibold tracking-wide">Elegance Berlin</span>
            </a>
            <nav className="hidden md:flex items-center gap-6 text-sm">
              <a href="#vibe" className="hover:text-white/90">Vibe</a>
              <a href="#highlights" className="hover:text-white/90">Highlights</a>
              <a href="#gallery" className="hover:text-white/90">Gallery</a>
              <a href="#join" className="hover:text-white/90">Join</a>
            </nav>
            <div className="flex items-center gap-3">
              <a href={TG_URL} target="_blank" rel="noopener nofollow ugc" onClick={handleJoinClick}
                className="inline-flex items-center gap-2 rounded-2xl px-4 py-2 bg-white text-neutral-900 font-medium hover:opacity-90 transition neon-glow">
                <Send className="w-4 h-4"/>
                Join on Telegram
              </a>
            </div>
          </div>
        </header>

        {/* Hero */}
        <section id="home" className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06),transparent_60%)]"/>
          <div className="max-w-6xl mx-auto px-4 pt-16 pb-24 grid md:grid-cols-2 gap-10 items-center">
            <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:0.6}}>
              <p className="text-sm uppercase tracking-[0.25em] text-white/60">Underground • Party • Lifestyle</p>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight mt-3 neon-text">Berlin’s hidden nightlife, curated.</h1>
              <p className="text-white/70 mt-5 max-w-prose">Exclusive parties, underground culture, and authentic moments from the city’s pulse. Follow the rhythm, discover what’s next, and get first access—only on Elegance Berlin.</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href={TG_URL} target="_blank" rel="noopener nofollow ugc" onClick={handleJoinClick}
                  className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 bg-white text-neutral-900 font-semibold hover:opacity-90 transition neon-glow">
                  <Send className="w-4 h-4"/>
                  Join on Telegram
                </a>
                <a href="#vibe" className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 border border-white/20 hover:border-white/40 transition">
                  <PlayCircle className="w-4 h-4"/>
                  Explore the vibe
                </a>
              </div>
              <div className="mt-6 flex items-center gap-5 text-white/50 text-sm">
                <div className="flex items-center gap-2"><Shield className="w-4 h-4"/>Google‑Ads friendly</div>
                <div className="flex items-center gap-2"><Globe className="w-4 h-4"/>HTTPS • Mobile‑first</div>
              </div>
            </motion.div>
            <motion.div initial={{opacity:0,scale:0.98}} animate={{opacity:1,scale:1}} transition={{duration:0.6, delay:0.1}}
              className="relative aspect-[4/5] md:aspect-[5/6] rounded-3xl overflow-hidden ring-1 ring-white/10 shadow-2xl">
              <img src="/images/hero.jpg" alt="Berlin club crowd" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/60 to-transparent"/>
              <div className="absolute bottom-4 left-4 right-4 text-white/90 text-sm flex items-center gap-2">
                <Info className="w-4 h-4"/> Real nightlife. No fake hype.
              </div>
            </motion.div>
          </div>
        </section>

        {/* Vibe */}
        <section id="vibe" className="max-w-6xl mx-auto px-4 py-16">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {title: 'Curated Parties', desc: 'Handpicked underground events with authentic energy.'},
              {title: 'Lifestyle & Culture', desc: 'Fashion, art, and the city’s off‑map stories.'},
              {title: 'First Access', desc: 'Be early. Get drops, line‑ups, and invites first.'},
            ].map((f, i) => (
              <motion.div key={i} initial={{opacity:0, y:10}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{duration:0.4, delay:i*0.05}}
                className="rounded-2xl p-6 ring-1 ring-white/10 bg-white/5">
                <h3 className="text-xl font-semibold">{f.title}</h3>
                <p className="text-white/70 mt-2">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Highlights */}
        <section id="highlights" className="bg-white/5 border-y border-white/10">
          <div className="max-w-6xl mx-auto px-4 py-16">
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <div>
                <h2 className="text-3xl font-bold">This week’s highlights</h2>
                <p className="text-white/70 mt-3">A taste of what you’ll find on the channel—no spoilers, just signals.</p>
                <ul className="mt-6 space-y-3 text-white/80">
                  <li className="flex items-start gap-3"><ArrowRight className="w-4 h-4 mt-1"/> Rooftop afters with vinyl‑only techno.</li>
                  <li className="flex items-start gap-3"><ArrowRight className="w-4 h-4 mt-1"/> Pop‑up gallery × warehouse crossover.</li>
                  <li className="flex items-start gap-3"><ArrowRight className="w-4 h-4 mt-1"/> Street style: monochrome fits that hit.</li>
                </ul>
              </div>
              <div className="rounded-2xl overflow-hidden ring-1 ring-white/10">
                <img src="/images/gallery-1.jpg" alt="Club lights" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section id="gallery" className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-3xl font-bold">Gallery</h2>
          <p className="text-white/70 mt-2">Scenes that define the mood.</p>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              "/images/gallery-1.jpg",
              "/images/gallery-2.jpg",
              "/images/gallery-3.jpg",
              "/images/gallery-4.jpg"
            ].map((src, i) => (
              <motion.div key={i} initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}} transition={{duration:0.4, delay:i*0.05}}
                className="aspect-square rounded-2xl overflow-hidden ring-1 ring-white/10">
                <img src={src} alt="nightlife" className="w-full h-full object-cover"/>
              </motion.div>
            ))}
          </div>
        </section>

        {/* QR Join */}
        <section id="qr" className="border-t border-white/10 bg-[radial-gradient(ellipse_at_center,rgba(0,255,255,0.08),transparent_60%)]">
          <div className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold neon-text">Scan the neon. Join the vibe.</h2>
              <p className="text-white/70 mt-3">Point your camera and jump straight into Elegance Berlin on Telegram. Prefer classic? Use the button above.</p>
            </div>
            <div className="flex justify-center">
              <div className="bg-white rounded-2xl p-3 neon-border">
                <img src="/images/qr-telegram.png" alt="Scan to join Elegance Berlin on Telegram" className="w-56 h-56 object-contain"/>
              </div>
            </div>
          </div>
        </section>

        {/* Join CTA */}
        <section id="join" className="bg-gradient-to-b from-white/5 to-transparent">
          <div className="max-w-6xl mx-auto px-4 py-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold">Ready to join the underground?</h2>
            <p className="text-white/70 mt-3">Tap below and get in. No spam. Pure signal.</p>
            <div className="mt-6">
              <a href={TG_URL} target="_blank" rel="noopener nofollow ugc" onClick={handleJoinClick}
                className="inline-flex items-center gap-2 rounded-2xl px-6 py-3 bg-white text-neutral-900 font-semibold hover:opacity-90 transition neon-glow">
                <Send className="w-4 h-4"/>
                Join Elegance Berlin on Telegram
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-4 gap-8 text-sm">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-2"><Music2 className="w-5 h-5"/><span className="font-semibold">Elegance Berlin</span></div>
              <p className="text-white/60 max-w-prose">Underground • Party • Lifestyle — curated moments from Berlin. No fake followers. No paid views. Authentic only.</p>
              <div className="flex items-center gap-4 mt-4 text-white/60">
                <a href="#" className="hover:text-white/90" aria-label="Instagram"><Instagram className="w-4 h-4"/></a>
                <a href="#" className="hover:text-white/90" aria-label="Facebook"><Facebook className="w-4 h-4"/></a>
                <a href={TG_URL} target="_blank" rel="noopener nofollow ugc" className="hover:text-white/90" aria-label="Telegram"><Send className="w-4 h-4"/></a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Contact</h4>
              <ul className="space-y-2 text-white/70">
                <li className="flex items-center gap-2"><Mail className="w-4 h-4"/> hello@elegance.berlin</li>
                <li className="flex items-center gap-2"><MapPin className="w-4 h-4"/> Berlin, Germany</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Legal</h4>
              <ul className="space-y-2 text-white/70">
                <li><button onClick={() => setShowPrivacy(true)} className="hover:text-white/90 underline underline-offset-4">Privacy Policy</button></li>
                <li><button onClick={() => setShowTerms(true)} className="hover:text-white/90 underline underline-offset-4">Terms of Use</button></li>
              </ul>
            </div>
          </div>
          <div className="text-center text-white/40 text-xs py-6 border-t border-white/10">© {new Date().getFullYear()} Elegance Berlin. All rights reserved.</div>
        </footer>

        {/* Privacy Modal */}
        {showPrivacy && (
          <div className="fixed inset-0 z-50 bg-black/60 grid place-items-center p-4" role="dialog" aria-modal>
            <div className="max-w-3xl w-full bg-neutral-900 rounded-2xl ring-1 ring-white/10 p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold">Privacy Policy</h3>
                <button onClick={() => setShowPrivacy(false)} className="text-white/70 hover:text-white">Close</button>
              </div>
              <div className="mt-4 space-y-4 text-white/70 max-h-[60vh] overflow-y-auto pr-2">
                <p>We respect your privacy. This site uses basic analytics (GA4) to understand traffic and improve content. We do not sell personal data.</p>
                <p>Data collected: device info, pages viewed, referral source, and outbound clicks to Telegram. If you contact us by email, we will process your message to respond.</p>
                <p>Cookies: used only for analytics. You can opt out using your browser settings.</p>
                <p>Third parties: Google Analytics. See their policies for details. Outbound links to Telegram are marked as nofollow/ugc.</p>
                <p>Contact: hello@elegance.berlin</p>
              </div>
            </div>
          </div>
        )}

        {/* Terms Modal */}
        {showTerms && (
          <div className="fixed inset-0 z-50 bg-black/60 grid place-items-center p-4" role="dialog" aria-modal>
            <div className="max-w-3xl w-full bg-neutral-900 rounded-2xl ring-1 ring-white/10 p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold">Terms of Use</h3>
                <button onClick={() => setShowTerms(false)} className="text-white/70 hover:text-white">Close</button>
              </div>
              <div className="mt-4 space-y-4 text-white/70 max-h-[60vh] overflow-y-auto pr-2">
                <p>Content is provided for inspiration and community updates. No illegal activities are promoted. You must be 18+ to access nightlife content.</p>
                <p>We reserve the right to update these terms. Use of this site constitutes acceptance of the latest version.</p>
                <p>For inquiries or takedowns: hello@elegance.berlin</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </MotionConfig>
  )
}
