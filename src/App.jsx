import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  CalendarCheck,
  Camera,
  ChevronRight,
  Clapperboard,
  Gem,
  Globe,
  Headphones,
  Mail,
  MapPin,
  Menu,
  Mic2,
  MonitorUp,
  Phone,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  Tv,
  Users,
  WandSparkles,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'

const siteUrl = 'https://www.iconeventsmanagement.in'
const phone = '+91 98221 13150'
const email = 'iconeventsgoa@gmail.com'
const whatsapp = 'https://wa.me/919822113150?text=Hi%20Icon%20Events%20Management%2C%20I%20would%20like%20to%20plan%20an%20event%20or%20rent%20AV%20equipment%20in%20Goa.'

const navItems = [
  ['Home', '/'],
  ['Events', '/events'],
  ['Rentals', '/rentals'],
  ['Testimonials', '/testimonials'],
  ['Blog', '/blog'],
  ['Contact', '/contact'],
]

const seo = {
  '/': {
    title: 'Event Management Company in Goa | AV Rentals Goa | Icon Events Management',
    description:
      'Icon Events Management is a premium event management company in Goa offering corporate events, weddings, private parties, projector rentals, LED walls, sound systems and event rentals.',
  },
  '/events': {
    title: 'Corporate Events & Wedding Planner Goa | Icon Events Management',
    description:
      'Plan corporate events, weddings, exhibitions, birthdays, cultural events and private celebrations in Goa with Icon Events Management.',
  },
  '/rentals': {
    title: 'Projector, LED Wall & Sound System on Rent in Goa | Icon Events',
    description:
      'Rent projectors, LED walls, LED TVs, speakers, sound systems, laptops, lighting, furniture, tents and event equipment across Goa.',
  },
  '/testimonials': {
    title: 'Client Testimonials | Icon Events Management Goa',
    description:
      'Read client feedback for Icon Events Management, trusted for event planning, AV rentals, branding, weddings and corporate events in Goa.',
  },
  '/blog': {
    title: 'Event Planning Blog Goa | Corporate, Wedding & AV Rental Ideas',
    description:
      'Insights from Icon Events Management on corporate events in Goa, wedding planning, projector rentals, LED walls, sound systems and event production.',
  },
  '/contact': {
    title: 'Contact Icon Events Management | Event Planner & AV Rentals Goa',
    description:
      'Contact Icon Events Management for event management, wedding planning, corporate event production and AV rental services in Goa.',
  },
}

const eventServices = [
  {
    title: 'Corporate Events',
    slug: 'corporate-events-goa',
    icon: BriefcaseBusiness,
    image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=78',
    text: 'Premium conferences, award nights, product launches, dealer meets, team gatherings, seminars and annual events with branding-led execution.',
  },
  {
    title: 'Weddings',
    slug: 'wedding-planner-goa',
    icon: Sparkles,
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=78',
    text: 'Elegant Goa wedding planning with decor, sound, lighting, photography, videography, hospitality support and reliable vendor coordination.',
  },
  {
    title: 'Private Parties',
    slug: 'private-party-planner-goa',
    icon: Gem,
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=78',
    text: 'Birthdays, theme parties, social events and intimate celebrations planned with polished styling, entertainment and full event support.',
  },
  {
    title: 'Exhibitions & Branding',
    slug: 'exhibition-branding-goa',
    icon: WandSparkles,
    image: 'https://images.unsplash.com/photo-1560523159-4a9692d222ef?auto=format&fit=crop&w=900&q=78',
    text: 'Stall design, venue branding, banners, backdrops, registration desks, manpower and high-visibility production for business events.',
  },
]

const rentals = [
  {
    title: 'Projector on Rent in Goa',
    icon: MonitorUp,
    text: 'HD projectors, projection screens, laptops and technical support for conferences, classrooms, weddings and corporate meetings.',
  },
  {
    title: 'LED Wall on Rent in Goa',
    icon: Tv,
    text: 'Indoor and outdoor LED wall setups for stage backdrops, brand launches, exhibitions, concerts, weddings and large-format displays.',
  },
  {
    title: 'Sound System on Rent in Goa',
    icon: Headphones,
    text: 'Speakers, microphones, mixers, DJ sound, PA systems and live event audio managed by professional AV technicians.',
  },
  {
    title: 'LED TV on Rent in Goa',
    icon: Clapperboard,
    text: 'LED TVs, display stands and screen solutions for expo booths, hospitality counters, presentations and VIP event areas.',
  },
  {
    title: 'Lighting & Decor Rentals',
    icon: Star,
    text: 'Stage lights, ambient lighting, decor, floral styling, furniture rentals, tents and allied event rental services.',
  },
  {
    title: 'Manpower & Allied Support',
    icon: Users,
    text: 'Event manpower, catering coordination, photography, videography, setup crews and on-ground vendor management.',
  },
]

const gallery = [
  ['Corporate conference production with branded stage lighting in Goa', 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=900&q=78'],
  ['Luxury wedding reception decor and event lighting in Goa', 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=78'],
  ['LED wall rental and AV setup for a business event in Goa', 'https://images.unsplash.com/photo-1503428593586-e225b39bddfe?auto=format&fit=crop&w=900&q=78'],
  ['Sound system and stage production for private celebration in Goa', 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=900&q=78'],
  ['Exhibition branding and display setup for Goa event', 'https://images.unsplash.com/photo-1559223607-b4d0555ae227?auto=format&fit=crop&w=900&q=78'],
  ['Outdoor event tent, furniture and decor rental setup in Goa', 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=78'],
]

const testimonials = [
  {
    name: 'Corporate Client',
    role: 'Annual conference, Panaji',
    quote:
      'Icon Events managed the stage, branding, projector setup and sound with complete professionalism. The event looked premium and ran on schedule.',
  },
  {
    name: 'Wedding Family',
    role: 'Destination wedding, North Goa',
    quote:
      'The team handled decor, lighting, sound and vendor coordination beautifully. Our guests noticed the detailing and smooth execution.',
  },
  {
    name: 'Exhibition Organizer',
    role: 'Business expo, Margao',
    quote:
      'We needed LED displays, furniture, manpower and branding support at short notice. Icon Events delivered a reliable end-to-end setup.',
  },
]

const posts = [
  {
    title: 'How to Choose an Event Management Company in Goa',
    slug: 'event-management-company-in-goa',
    date: '2026-05-01',
    excerpt:
      'A practical checklist for comparing Goa event planners for corporate events, weddings, AV production, decor and vendor reliability.',
  },
  {
    title: 'Projector vs LED Wall Rental for Goa Events',
    slug: 'projector-vs-led-wall-rental-goa',
    date: '2026-04-18',
    excerpt:
      'Understand when a projector is enough and when an LED wall creates better impact for conferences, weddings and exhibitions.',
  },
  {
    title: 'Corporate Event Planning Essentials in Goa',
    slug: 'corporate-events-goa-planning',
    date: '2026-03-29',
    excerpt:
      'From venue branding and stage design to sound systems and guest flow, these are the details that make a corporate event feel premium.',
  },
]

const faqs = [
  ['Do you provide event management across Goa?', 'Yes. Icon Events Management supports corporate events, weddings, private parties, exhibitions and rentals across North Goa, South Goa, Panaji, Margao and nearby locations.'],
  ['Can I rent only AV equipment without full event planning?', 'Yes. You can rent projectors, LED walls, LED TVs, speakers, microphones, laptops, lighting and allied AV equipment with setup support.'],
  ['Do you handle wedding decor and sound together?', 'Yes. The team can coordinate wedding decor, sound, lighting, photography, videography, manpower, furniture rentals and vendor support.'],
]

function App() {
  return (
    <>
      <SeoManager />
      <StructuredData />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/rentals" element={<Rentals />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

function SeoManager() {
  const { pathname } = useLocation()

  useEffect(() => {
    const page = seo[pathname] || seo['/']
    document.title = page.title
    setMeta('description', page.description)
    setMeta('og:title', page.title, 'property')
    setMeta('og:description', page.description, 'property')
    setMeta('og:type', 'website', 'property')
    setMeta('og:url', `${siteUrl}${pathname === '/' ? '' : pathname}`, 'property')
    setMeta('twitter:card', 'summary_large_image')
    setCanonical(`${siteUrl}${pathname === '/' ? '' : pathname}`)
  }, [pathname])

  return null
}

function setMeta(name, content, attr = 'name') {
  let tag = document.head.querySelector(`meta[${attr}="${name}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, name)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function setCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', href)
}

function StructuredData() {
  const schema = useMemo(() => [
    {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'Icon Events Management',
      image: `${siteUrl}/favicon.svg`,
      url: siteUrl,
      telephone: phone,
      email,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Goa',
        addressRegion: 'Goa',
        addressCountry: 'IN',
      },
      areaServed: ['Goa', 'Panaji', 'Margao', 'North Goa', 'South Goa'],
      priceRange: '$$',
      description: seo['/'].description,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      serviceType: 'EventService',
      provider: { '@type': 'LocalBusiness', name: 'Icon Events Management' },
      areaServed: { '@type': 'AdministrativeArea', name: 'Goa' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Event Management and AV Rental Services',
        itemListElement: [...eventServices, ...rentals].map((item) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: item.title, description: item.text },
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(([question, answer]) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
    ...posts.map((post) => ({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      datePublished: post.date,
      author: { '@type': 'Organization', name: 'Icon Events Management' },
      publisher: { '@type': 'Organization', name: 'Icon Events Management' },
      description: post.excerpt,
      url: `${siteUrl}/blog#${post.slug}`,
    })),
  ], [])

  return <script type="application/ld+json">{JSON.stringify(schema)}</script>
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="glass-nav fixed left-0 right-0 top-0 z-50">
      <div className="container-page flex h-16 items-center justify-between gap-3 sm:h-20">
        <Link to="/" className="min-w-0 flex-1 lg:flex-none" aria-label="Icon Events Management home">
          <img className="h-11 w-auto max-w-[230px] object-contain sm:h-14 sm:max-w-[360px]" src="/logo.svg" alt="Icon Events Management logo" />
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {navItems.map(([label, href]) => (
            <NavLink
              key={href}
              to={href}
              className={({ isActive }) =>
                `text-sm font-semibold uppercase tracking-[0.18em] transition ${isActive ? 'text-red-400' : 'text-white/74 hover:text-white'}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <a href={whatsapp} className="red-gradient hidden rounded-full px-5 py-3 text-sm font-bold text-white shadow-lg shadow-red-950/40 lg:inline-flex">
          WhatsApp
        </a>
        <button
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-white lg:hidden"
          aria-label="Open menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-white/10 bg-black/95 px-5 py-5 lg:hidden">
          <div className="grid gap-4">
            {navItems.map(([label, href]) => (
              <NavLink key={href} to={href} className="text-sm font-semibold uppercase tracking-[0.18em] text-white/85">
                {label}
              </NavLink>
            ))}
            <a href={whatsapp} className="red-gradient inline-flex w-full justify-center rounded-full px-5 py-3 text-sm font-bold text-white sm:w-fit">
              WhatsApp Enquiry
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}

function Home() {
  return (
    <>
      <Hero />
      <ProofStrip />
      <About />
      <StoryRibbon />
      <SignatureExperiences />
      <ProductionStack />
      <WhyChoose />
      <Gallery />
      <ProcessSection />
      <TestimonialsSection />
      <BlogPreview />
      <SeoBlocks />
      <ContactBand />
    </>
  )
}

function Hero({ compact = false, title = 'Premium Event Management & AV Rentals in Goa', subtitle = 'Creating unforgettable corporate events, weddings, celebrations, and high-impact audio-visual experiences across Goa.', eyebrow = 'Goa Event Management + AV Rentals', bg = 'hero-bg' }) {
  return (
    <section className={`${bg} relative flex min-h-[88vh] overflow-hidden pt-16 sm:min-h-[92vh] sm:pt-24`}>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.72)_42%,rgba(0,0,0,0.34)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent" />
      <div className="absolute left-0 top-0 h-full w-2 bg-red-600" />
      <div className="container-page relative z-10 flex w-full items-center py-12 sm:py-16">
        <Reveal>
          <div className="max-w-4xl">
            <div className="mb-5 inline-flex max-w-full items-center gap-3 border border-white/14 bg-black/45 px-3 py-2 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-white/82 backdrop-blur sm:mb-7 sm:px-4 sm:text-xs sm:tracking-[0.22em]">
              <span className="h-2 w-2 rounded-full bg-red-500 shadow-[0_0_20px_rgba(239,68,68,0.9)]" />
              {eyebrow}
            </div>
            <h1 className="font-display text-balance text-4xl font-bold leading-[1.04] text-white min-[390px]:text-5xl sm:text-6xl lg:text-7xl">
              {title}
            </h1>
            <p className="mt-6 max-w-2xl border-l-2 border-red-500 pl-4 text-base leading-7 text-white/78 sm:mt-7 sm:pl-5 sm:text-xl sm:leading-8">{subtitle}</p>
            <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:gap-4">
              <ButtonLink to="/contact">Plan an Event <ArrowRight size={18} /></ButtonLink>
              <ButtonLink to="/rentals" variant="ghost">Explore Rentals</ButtonLink>
            </div>
            {!compact && (
              <div className="mt-9 grid max-w-3xl grid-cols-1 border-y border-white/14 bg-black/30 backdrop-blur min-[430px]:grid-cols-3 sm:mt-12">
                {[
                  ['120', 'Corporate events'],
                  ['85', 'Wedding setups'],
                  ['360', 'Event support'],
                ].map(([value, label]) => (
                  <div key={label} className="border-b border-white/12 p-4 last:border-b-0 min-[430px]:border-b-0 min-[430px]:border-r min-[430px]:last:border-r-0 sm:p-5">
                    <p className="font-display text-2xl font-bold text-white sm:text-3xl"><CountUp value={Number(value)} suffix={value === '360' ? '' : '+'} /></p>
                    <p className="mt-1 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-white/52 sm:text-xs sm:tracking-[0.16em]">{label}</p>
                  </div>
                ))}
              </div>
            )}
            <div className="mt-7 flex flex-wrap gap-2 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-white/58 sm:mt-8 sm:gap-3 sm:text-xs sm:tracking-[0.18em]">
              <span>Corporate Events Goa</span>
              <span className="text-red-400">/</span>
              <span>Wedding Planner Goa</span>
              <span className="text-red-400">/</span>
              <span>AV Rentals Goa</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function ProofStrip() {
  const items = ['Corporate Events Goa', 'Wedding Planner Goa', 'LED Wall on Rent in Goa', 'Projector on Rent in Goa', 'Sound System on Rent in Goa', 'Event Rentals Goa']
  return (
    <section className="overflow-hidden border-y border-white/10 bg-[#090909] py-5">
      <div className="animate-marquee flex min-w-max gap-10 text-sm font-black uppercase tracking-[0.22em] text-white/62">
        {[...items, ...items].map((item, index) => (
          <span className="flex items-center gap-10" key={`${item}-${index}`}>
            {item}
            <span className="h-2 w-2 rounded-full bg-red-500" />
          </span>
        ))}
      </div>
    </section>
  )
}

function StoryRibbon() {
  const items = [
    ['01', 'Brief with intent', 'Guest count, event type, venue, brand needs and rental requirements are mapped before the first setup decision.'],
    ['02', 'Design the impact', 'Stage, decor, lighting, screens, branding and movement are shaped around how the event should feel.'],
    ['03', 'Build the experience', 'Vendors, AV equipment, manpower and timelines come together in one execution plan.'],
  ]

  return (
    <section className="bg-black py-14 text-white sm:py-20">
      <div className="container-page">
        <Reveal>
          <div className="flex flex-col gap-5 border-y border-white/10 py-8 md:flex-row md:items-center md:justify-between">
            <h2 className="font-display max-w-xl text-3xl font-bold sm:text-4xl">A better event website should read like a production plan.</h2>
            <p className="max-w-md leading-7 text-white/62">
              These motion-led content blocks give visitors short, scannable reasons to trust the team instead of forcing them through plain paragraphs.
            </p>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {items.map(([number, title, text], index) => (
            <Reveal key={title} delay={index * 0.08}>
              <motion.article
                className="story-card group relative min-h-56 overflow-hidden border border-white/10 bg-white/[0.04] p-5 sm:min-h-64 sm:p-7"
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 240, damping: 22 }}
              >
                <span className="absolute right-5 top-4 font-display text-8xl font-bold text-white/[0.04] transition group-hover:text-red-500/14">{number}</span>
                <div className="relative z-10">
                  <p className="text-xs font-black uppercase tracking-[0.22em] text-red-300">{number} / Planning layer</p>
                  <h3 className="font-display mt-7 text-2xl font-bold sm:mt-8 sm:text-3xl">{title}</h3>
                  <p className="mt-5 leading-7 text-white/62">{text}</p>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="bg-[#f7f4ee] py-16 text-black sm:py-24">
      <div className="container-page grid gap-12 sm:gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <Reveal>
          <div className="relative">
            <img className="aspect-[4/5] w-full object-cover" src="https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1000&q=82" alt="Premium event management setup and guest seating in Goa" loading="lazy" />
            <div className="relative -mt-8 ml-5 max-w-xs border border-black/10 bg-black p-5 text-white shadow-2xl sm:absolute sm:-bottom-7 sm:-right-3 sm:ml-0 sm:mt-0 sm:p-6 md:-right-7">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-red-300">Goa based</p>
              <p className="font-display mt-3 text-3xl leading-tight">Local vendor strength with agency-level finish.</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div>
            <SectionKicker>About Icon Events Management</SectionKicker>
            <h2 className="font-display mt-4 text-3xl font-bold leading-tight sm:text-5xl">Not just planning. Production, presentation and calm control on event day.</h2>
            <div className="mt-7 grid gap-5 text-base leading-7 text-black/72 sm:mt-8 sm:gap-6 sm:text-lg sm:leading-8">
            <p>
              Icon Events Management plans and produces corporate events, weddings, private parties, birthdays, theme decoration, branding, exhibitions, cultural events and social events across Goa.
            </p>
            <p>
              The team also provides projector rentals, LED wall rentals, LED TV rentals, sound systems, speakers, laptops, lighting, decor, catering, photography, videography, manpower, furniture rentals, tents and allied event rental services.
            </p>
            </div>
            <div className="mt-9 grid gap-4 sm:grid-cols-3">
              {['Concept', 'Production', 'Execution'].map((item) => (
                <div key={item} className="border-l-2 border-red-600 bg-white p-5 shadow-sm">
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-black/42">{item}</p>
                  <p className="mt-2 font-display text-2xl font-bold">Premium</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function SignatureExperiences() {
  return (
    <section className="section-pattern py-16 sm:py-24">
      <div className="container-page">
        <SectionHeader
          kicker="Signature Event Services"
          title="Designed for boardrooms, ballrooms, beachfronts and brand stages."
          text="The site now leads with the outcomes clients buy: presence, precision, atmosphere and reliable execution across Goa."
          dark
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {eventServices.map((service, index) => {
            const Icon = service.icon
            return (
              <Reveal key={service.title} delay={index * 0.05}>
                <motion.article
                  className="group relative min-h-[330px] overflow-hidden border border-white/12 bg-black sm:min-h-[380px]"
                  whileHover={{ scale: 1.015 }}
                  transition={{ type: 'spring', stiffness: 180, damping: 18 }}
                >
                  <img className="absolute inset-0 h-full w-full object-cover opacity-48 transition duration-700 group-hover:scale-105 group-hover:opacity-62" src={service.image} alt={`${service.title} event planning in Goa`} loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />
                  <div className="absolute -left-24 top-0 h-full w-20 rotate-12 bg-white/18 blur-lg transition duration-700 group-hover:left-[120%]" />
                  <div className="relative z-10 flex h-full min-h-[330px] flex-col justify-end p-5 sm:min-h-[380px] sm:p-7 md:p-9">
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white shadow-[0_0_42px_rgba(233,29,54,0.38)]">
                      <Icon size={24} />
                    </div>
                    <p className="text-xs font-black uppercase tracking-[0.24em] text-red-300">0{index + 1} / Icon Events</p>
                    <h3 className="font-display mt-3 text-3xl font-bold text-white sm:text-4xl">{service.title}</h3>
                    <p className="mt-4 max-w-xl leading-7 text-white/72 sm:leading-8">{service.text}</p>
                  </div>
                </motion.article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function ProductionStack() {
  return (
    <section className="relative overflow-hidden bg-white py-16 text-black sm:py-24">
      <div className="absolute left-0 top-0 h-full w-2 bg-red-600" />
      <div className="container-page grid gap-12 lg:grid-cols-[0.86fr_1.14fr] lg:items-start">
        <Reveal>
          <div className="sticky top-28">
            <SectionKicker>AV Rental Command Center</SectionKicker>
            <h2 className="font-display mt-4 text-3xl font-bold leading-tight sm:text-5xl">Screens, sound, lighting and support that make the venue feel expensive.</h2>
            <p className="mt-5 text-base leading-7 text-black/66 sm:mt-6 sm:text-lg sm:leading-8">
              From a projector on rent in Goa to a full LED wall and sound system setup, rentals are presented as a production stack, not a catalogue list.
            </p>
            <div className="mt-8 overflow-hidden bg-black">
              <img className="aspect-[16/10] w-full object-cover opacity-90" src="https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=1100&q=82" alt="Professional AV rental lighting and sound setup in Goa" loading="lazy" />
            </div>
          </div>
        </Reveal>
        <div className="grid gap-4">
          {rentals.map((item, index) => {
            const Icon = item.icon
            return (
              <Reveal key={item.title} delay={index * 0.04}>
                <motion.article
                  className="rental-row group grid gap-4 border border-black/10 bg-[#f7f4ee] p-5 transition hover:border-red-500/60 hover:bg-white sm:gap-5 sm:p-6 md:grid-cols-[auto_1fr_auto] md:items-center"
                  whileHover={{ x: 10 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-black text-red-400 transition group-hover:bg-red-600 group-hover:text-white">
                    <Icon size={24} />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-bold sm:text-3xl">{item.title}</h3>
                    <p className="mt-3 max-w-2xl leading-7 text-black/64">{item.text}</p>
                  </div>
                  <span className="hidden text-4xl font-black text-black/8 md:block">0{index + 1}</span>
                </motion.article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function ServicesSection({ full = false }) {
  return (
    <section className="section-pattern py-16 sm:py-24">
      <div className="container-page">
        <SectionHeader
          kicker="Event Services"
          title="Corporate events, weddings and celebrations designed with precision."
          text="A full-service event management company in Goa for brands, families and hosts who need refined planning and dependable production."
          dark
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {eventServices.map((service, index) => (
            <ServiceCard key={service.title} item={service} index={index} />
          ))}
        </div>
        {full && <FaqBlock />}
      </div>
    </section>
  )
}

function RentalsSection({ full = false }) {
  return (
    <section className="bg-white py-16 text-black sm:py-24">
      <div className="container-page">
        <SectionHeader
          kicker="AV Rental Services"
          title="Projectors, LED walls, sound systems and complete event rentals in Goa."
          text="Technical rentals with setup support for meetings, exhibitions, weddings, concerts, hotel events and brand activations."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rentals.map((item, index) => {
            const Icon = item.icon
            return (
              <Reveal key={item.title} delay={index * 0.04}>
                <article className="card-glow h-full border border-black/10 bg-[#fbfaf7] p-7">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-black text-red-400">
                    <Icon size={24} />
                  </div>
                  <h3 className="font-display text-2xl font-bold">{item.title}</h3>
                  <p className="mt-4 leading-7 text-black/68">{item.text}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
        {full && <SeoRentalCopy />}
      </div>
    </section>
  )
}

function WhyChoose() {
  const items = [
    ['End-to-end event planning', CalendarCheck],
    ['Professional AV setup', Mic2],
    ['Goa-based local expertise', MapPin],
    ['Creative execution', Award],
    ['Reliable vendor network', ShieldCheck],
  ]
  return (
    <section className="bg-black py-16 sm:py-24">
      <div className="container-page grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
        <Reveal>
          <SectionKicker dark>Why Choose Us</SectionKicker>
          <h2 className="font-display mt-4 text-3xl font-bold leading-tight text-white sm:text-5xl">A sharper reason to choose Icon Events.</h2>
          <p className="mt-5 text-base leading-7 text-white/68 sm:text-lg sm:leading-8">
            Premium clients do not only need suppliers. They need one team that can align creative direction, venue realities, technical setup and guest experience.
          </p>
        </Reveal>
        <div className="grid gap-0 border border-white/10 md:grid-cols-2">
          {items.map(([label, Icon], index) => (
            <Reveal key={label} delay={index * 0.05}>
              <motion.div
                className="group min-h-36 border-b border-white/10 bg-white/[0.035] p-5 transition hover:bg-red-600 sm:min-h-40 sm:p-6 md:border-r"
                whileHover={{ rotateX: 2, rotateY: -2 }}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red-600 text-white transition group-hover:bg-white group-hover:text-red-600">
                  <Icon size={20} />
                </span>
                <h3 className="mt-5 max-w-xs text-xl font-bold text-white sm:mt-7 sm:text-2xl">{label}</h3>
                <p className="mt-3 text-sm leading-6 text-white/54 group-hover:text-white/82">
                  {[
                    'Planning, rentals, vendors and day-of execution move through one accountable team.',
                    'Screens, sound, lighting and stage support are treated as part of the guest experience.',
                    'Goa venue knowledge helps reduce delays, sourcing issues and setup surprises.',
                    'Theme decoration, branding and production choices are designed to feel intentional.',
                    'A practical network for decor, catering, photography, manpower, tents and furniture.',
                  ][index]}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Gallery() {
  return (
    <section className="bg-[#f7f4ee] py-16 text-black sm:py-24">
      <div className="container-page">
        <SectionHeader
          kicker="Gallery / Recent Setups"
          title="A visual language built around light, scale and occasion."
          text="The gallery is intentionally editorial: larger images, stronger contrast and fewer boxed elements so the work feels premium."
        />
        <div className="mt-10 grid auto-rows-[220px] gap-4 sm:mt-12 sm:auto-rows-[230px] md:grid-cols-4 md:gap-5">
          {gallery.map(([alt, src], index) => (
            <Reveal key={alt} delay={index * 0.04}>
              <motion.figure
                className={`group relative h-full overflow-hidden bg-black ${index === 0 || index === 5 ? 'md:col-span-2 md:row-span-2' : ''}`}
                whileHover={{ scale: 0.985 }}
              >
                <img className="h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-105 group-hover:opacity-100" src={src} alt={alt} loading="lazy" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/86 to-transparent p-5 text-sm font-bold uppercase tracking-[0.14em] text-white/82 opacity-0 transition group-hover:opacity-100">
                  {alt}
                </figcaption>
              </motion.figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProcessSection() {
  const steps = [
    ['Brief', 'We map venue, audience, brand, guest count, equipment and event goals.'],
    ['Design', 'We shape the event look, AV plan, decor direction, branding and vendor list.'],
    ['Produce', 'We coordinate rentals, manpower, setup timelines, rehearsals and technical checks.'],
    ['Deliver', 'We manage on-ground execution so the event feels polished from entry to closing.'],
  ]

  return (
    <section className="bg-white py-16 text-black sm:py-24">
      <div className="container-page">
        <SectionHeader
          kicker="Process"
          title="A premium event is built before the guests arrive."
          text="This gives the website a more credible agency feel and shows corporate and wedding clients how Icon Events controls execution."
        />
        <div className="mt-10 grid gap-5 sm:mt-14 sm:gap-6 lg:grid-cols-4">
          {steps.map(([title, text], index) => (
            <Reveal key={title} delay={index * 0.05}>
              <motion.article
                className="relative min-h-60 border-l border-black/12 bg-[#f7f4ee] p-5 sm:min-h-72 sm:p-7"
                whileHover={{ y: -6, backgroundColor: '#ffffff' }}
              >
                <span className="text-5xl font-black text-red-600/16 sm:text-6xl">0{index + 1}</span>
                <h3 className="font-display mt-5 text-2xl font-bold sm:mt-6 sm:text-3xl">{title}</h3>
                <p className="mt-4 leading-7 text-black/64">{text}</p>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function TestimonialsSection({ full = false }) {
  return (
    <section className="bg-black py-16 sm:py-24">
      <div className="container-page">
        <SectionHeader
          kicker="Testimonials"
          title="Trusted for events that need polish and control."
          text="Feedback from corporate, wedding and exhibition clients using Icon Events Management in Goa."
          dark
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <Reveal key={item.name} delay={index * 0.06}>
              <motion.article className="card-glow h-full border border-white/12 bg-white/[0.045] p-7" whileHover={{ y: -8 }}>
                <Quote className="text-red-400" size={34} />
                <p className="mt-6 leading-8 text-white/76">{item.quote}</p>
                <div className="mt-7 border-t border-white/10 pt-5">
                  <h3 className="font-bold text-white">{item.name}</h3>
                  <p className="mt-1 text-sm text-white/50">{item.role}</p>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
        {full && (
          <div className="mt-14 border border-red-500/30 bg-red-950/20 p-8 text-white/78">
            <h2 className="font-display text-3xl font-bold text-white">Client-focused event planning in Goa</h2>
            <p className="mt-4 max-w-3xl leading-8">
              Every event needs a dependable team behind the scenes. Icon Events Management supports clients with planning, production, AV rentals, decor, branding and on-ground coordination so the experience feels organized from setup to pack-up.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

function BlogPreview() {
  return (
    <section className="bg-white py-16 text-black sm:py-24">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            kicker="Blog"
            title="Planning notes for better Goa events."
            text="SEO-rich guidance for event hosts, brand teams and families comparing event rentals and event management services."
          />
          <ButtonLink to="/blog" variant="dark">View Blog</ButtonLink>
        </div>
        <PostGrid />
      </div>
    </section>
  )
}

function SeoBlocks() {
  return (
    <section className="bg-[#f7f4ee] py-16 text-black sm:py-20">
      <div className="container-page grid gap-8 lg:grid-cols-3">
        {[
          ['Event Management Company in Goa', 'Plan corporate events, weddings, birthdays, cultural events and exhibitions with a Goa-based event team that understands venues, vendors and guest expectations.'],
          ['Corporate Events Goa', 'Create professional conferences, launches, award nights and branded business gatherings with stage design, AV, manpower and production support.'],
          ['Event Rentals Goa', 'Book projectors, LED walls, LED TVs, sound systems, lighting, decor, tents, furniture, laptops and allied rentals for events of every size.'],
        ].map(([title, text]) => (
          <motion.article key={title} className="border-t-2 border-red-500 bg-white p-7 shadow-sm" whileHover={{ y: -7 }}>
            <h2 className="font-display text-2xl font-bold">{title}</h2>
            <p className="mt-4 leading-7 text-black/68">{text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

function ContactBand() {
  return (
    <section className="bg-black py-16 sm:py-20">
      <div className="container-page border border-white/12 bg-white/[0.045] p-5 sm:p-8 md:p-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <SectionKicker dark>Start Your Event</SectionKicker>
            <h2 className="font-display mt-4 text-3xl font-bold text-white sm:text-4xl">Need event planning or AV rentals in Goa?</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/68 sm:text-lg sm:leading-8">
              Share your date, venue, guest count and rental needs. The team will help you plan the right event setup.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
            <ButtonLink to="/contact">Get a Quote</ButtonLink>
            <a href={whatsapp} className="inline-flex w-full items-center justify-center gap-2 border border-white/18 px-5 py-4 text-center text-xs font-bold uppercase tracking-[0.13em] text-white transition hover:border-red-400 hover:text-red-300 sm:w-auto sm:px-6 sm:text-sm sm:tracking-[0.16em]">
              WhatsApp Now <ChevronRight size={17} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Events() {
  return (
    <>
      <Hero compact bg="event-bg" eyebrow="Events in Goa" title="Corporate events, weddings and celebrations managed end to end." subtitle="Premium event planning in Goa for conferences, launches, exhibitions, weddings, birthdays, private parties, cultural events and social occasions." />
      <ServicesSection full />
      <WhyChoose />
      <Gallery />
      <ContactBand />
    </>
  )
}

function Rentals() {
  return (
    <>
      <Hero compact bg="rentals-bg" eyebrow="AV Rentals Goa" title="Projector, LED wall, sound system and event rentals in Goa." subtitle="Professional AV and allied event rentals for conferences, weddings, exhibitions, hotel events, parties and brand activations across Goa." />
      <RentalsSection full />
      <Gallery />
      <ContactBand />
    </>
  )
}

function Testimonials() {
  return (
    <>
      <PageIntro kicker="Testimonials" title="Client feedback from events across Goa." text="Icon Events Management is trusted for corporate events, weddings, exhibitions, AV rentals and celebrations that need dependable execution." />
      <TestimonialsSection full />
      <ContactBand />
    </>
  )
}

function Blog() {
  return (
    <>
      <PageIntro kicker="Blog" title="Event planning insights for Goa." text="Guides on event management, wedding planning, AV rentals, LED walls, projectors, sound systems and event production in Goa." />
      <section className="bg-white py-16 text-black sm:py-24">
        <div className="container-page">
          <PostGrid />
          <div className="mt-10 grid gap-5 sm:mt-14 sm:gap-6">
            {posts.map((post) => (
              <article id={post.slug} key={post.slug} className="border border-black/10 bg-[#f7f4ee] p-5 sm:p-8">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-red-600">{post.date}</p>
                <h2 className="font-display mt-3 text-2xl font-bold sm:text-3xl">{post.title}</h2>
                <p className="mt-4 max-w-4xl leading-8 text-black/68">{post.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function Contact() {
  return (
    <>
      <PageIntro kicker="Contact" title="Plan your event or rent AV equipment in Goa." text="Contact Icon Events Management for corporate events, wedding planning, projector rental, LED wall rental, sound systems, lighting, decor and event rental support." />
      <section className="bg-[#f7f4ee] py-16 text-black sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="grid gap-5">
            <ContactCard icon={Phone} title="Phone" text={phone} href={`tel:${phone.replace(/\s/g, '')}`} />
            <ContactCard icon={Mail} title="Email" text={email} href={`mailto:${email}`} />
            <ContactCard icon={MapPin} title="Location" text="Goa, India" />
            <a href={whatsapp} className="red-gradient inline-flex items-center justify-center gap-2 px-6 py-4 text-sm font-bold uppercase tracking-[0.16em] text-white shadow-lg shadow-red-900/25">
              WhatsApp CTA <ArrowRight size={18} />
            </a>
          </div>
          <form className="border border-black/10 bg-white p-5 shadow-xl shadow-black/5 sm:p-7" onSubmit={(event) => event.preventDefault()}>
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Name" placeholder="Your name" />
              <Field label="Phone" placeholder="Phone number" />
              <Field label="Email" placeholder="Email address" type="email" />
              <Field label="Service" placeholder="Event / Rental need" />
            </div>
            <label className="mt-5 block">
              <span className="mb-2 block text-sm font-bold text-black/72">Message</span>
              <textarea className="min-h-36 w-full border border-black/12 bg-[#f7f4ee] px-4 py-3 outline-none transition focus:border-red-500" placeholder="Tell us your event date, venue, guest count and AV requirements." />
            </label>
            <button className="red-gradient mt-6 inline-flex w-full items-center justify-center gap-2 px-5 py-4 text-xs font-bold uppercase tracking-[0.13em] text-white sm:w-auto sm:px-7 sm:text-sm sm:tracking-[0.16em]" type="submit">
              Send Enquiry <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </section>
    </>
  )
}

function Field({ label, ...props }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-bold text-black/72">{label}</span>
      <input className="w-full border border-black/12 bg-[#f7f4ee] px-4 py-3 outline-none transition focus:border-red-500" {...props} />
    </label>
  )
}

function ContactCard({ icon: Icon, title, text, href }) {
  const content = (
    <div className="flex items-center gap-4 border border-black/10 bg-white p-5">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-black text-red-400">
        <Icon size={22} />
      </span>
      <div>
        <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-black/50">{title}</h2>
        <p className="mt-1 font-semibold text-black">{text}</p>
      </div>
    </div>
  )
  return href ? <a href={href}>{content}</a> : content
}

function PageIntro({ kicker, title, text }) {
  return (
    <section className="section-pattern pt-28 pb-14 sm:pt-36 sm:pb-20">
      <div className="container-page max-w-4xl">
        <Reveal>
          <SectionKicker dark>{kicker}</SectionKicker>
          <h1 className="font-display mt-5 text-balance text-4xl font-bold leading-tight text-white sm:text-6xl">{title}</h1>
          <p className="mt-6 text-base leading-7 text-white/70 sm:text-lg sm:leading-8">{text}</p>
        </Reveal>
      </div>
    </section>
  )
}

function PostGrid() {
  return (
    <div className="mt-10 grid gap-5 sm:mt-12 sm:gap-6 md:grid-cols-3">
      {posts.map((post, index) => (
        <Reveal key={post.slug} delay={index * 0.05}>
          <article className="card-glow h-full border border-black/10 bg-[#fbfaf7] p-5 sm:p-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-red-600">{post.date}</p>
            <h3 className="font-display mt-4 text-xl font-bold sm:text-2xl">{post.title}</h3>
            <p className="mt-4 leading-7 text-black/66">{post.excerpt}</p>
          </article>
        </Reveal>
      ))}
    </div>
  )
}

function ServiceCard({ item, index }) {
  const Icon = item.icon
  return (
    <Reveal delay={index * 0.05}>
      <article className="card-glow group h-full overflow-hidden border border-white/12 bg-white/[0.045]">
        <img className="h-48 w-full object-cover opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-100" src={item.image} alt={`${item.title} event management service in Goa`} loading="lazy" />
        <div className="p-5 sm:p-6">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-white">
            <Icon size={22} />
          </div>
          <h3 className="font-display text-2xl font-bold text-white">{item.title}</h3>
          <p className="mt-4 leading-7 text-white/66">{item.text}</p>
        </div>
      </article>
    </Reveal>
  )
}

function FaqBlock() {
  return (
    <div className="mt-16 grid gap-5">
      <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Event management FAQ</h2>
      {faqs.map(([question, answer]) => (
        <article key={question} className="border border-white/10 bg-white/[0.04] p-5 sm:p-6">
          <h3 className="text-xl font-bold text-white">{question}</h3>
          <p className="mt-3 leading-7 text-white/68">{answer}</p>
        </article>
      ))}
    </div>
  )
}

function SeoRentalCopy() {
  return (
    <div className="mt-16 border-t border-black/10 pt-10">
      <h2 className="font-display text-3xl font-bold sm:text-4xl">Complete AV and event rental support in Goa</h2>
      <p className="mt-5 max-w-4xl text-base leading-7 text-black/68 sm:text-lg sm:leading-8">
        Whether you need a projector on rent in Goa for a meeting, an LED wall on rent in Goa for a stage, or a sound system on rent in Goa for a wedding or corporate event, Icon Events Management helps with equipment, setup, testing and on-site coordination.
      </p>
    </div>
  )
}

function SectionHeader({ kicker, title, text, dark = false }) {
  return (
    <Reveal>
      <div className="max-w-3xl">
        <SectionKicker dark={dark}>{kicker}</SectionKicker>
        <h2 className={`font-display mt-4 text-3xl font-bold leading-tight sm:text-5xl ${dark ? 'text-white' : 'text-black'}`}>{title}</h2>
        <p className={`mt-5 text-base leading-7 sm:text-lg sm:leading-8 ${dark ? 'text-white/66' : 'text-black/66'}`}>{text}</p>
      </div>
    </Reveal>
  )
}

function SectionKicker({ children, dark = false }) {
  return (
    <p className={`text-sm font-extrabold uppercase tracking-[0.22em] ${dark ? 'text-red-300' : 'text-red-600'}`}>
      {children}
    </p>
  )
}

function ButtonLink({ to, children, variant = 'red' }) {
  const base = 'group inline-flex w-full items-center justify-center gap-2 px-5 py-4 text-center text-xs font-bold uppercase tracking-[0.13em] transition sm:w-auto sm:px-6 sm:text-sm sm:tracking-[0.16em]'
  const styles = {
    red: 'red-gradient text-white shadow-lg shadow-red-950/35 hover:shadow-red-700/30',
    ghost: 'border border-white/22 text-white hover:border-red-400 hover:text-red-300',
    dark: 'bg-black text-white hover:bg-red-700',
  }
  return <Link className={`${base} ${styles[variant]}`} to={to}>{children}</Link>
}

function Reveal({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.65, ease: 'easeOut', delay }}
    >
      {children}
    </motion.div>
  )
}

function CountUp({ value, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, { duration: 1400, bounce: 0 })
  const rounded = useTransform(springValue, (latest) => `${Math.round(latest)}${suffix}`)
  const [display, setDisplay] = useState(`0${suffix}`)

  useEffect(() => {
    const unsubscribe = rounded.on('change', (latest) => setDisplay(latest))
    return unsubscribe
  }, [rounded])

  useEffect(() => {
    if (inView) motionValue.set(value)
  }, [inView, motionValue, value])

  return <span ref={ref}>{display}</span>
}

function Footer() {
  return (
    <footer className="bg-[#050505] py-12 text-white sm:py-14">
      <div className="container-page grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <img className="h-14 w-auto max-w-[280px] object-contain sm:h-16 sm:max-w-[360px]" src="/logo.svg" alt="Icon Events Management logo" />
          <p className="mt-5 max-w-md leading-7 text-white/60">
            Premium event management, corporate events, wedding planning and AV rentals in Goa.
          </p>
          <div className="mt-6 flex gap-3">
            <a className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/72 hover:text-red-300" href="#" aria-label="Portfolio gallery"><Camera size={18} /></a>
            <a className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/72 hover:text-red-300" href="#" aria-label="Website"><Globe size={18} /></a>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white/46">Quick Links</h2>
          <div className="mt-5 grid gap-3">
            {navItems.map(([label, href]) => <Link key={href} className="text-white/68 hover:text-white" to={href}>{label}</Link>)}
          </div>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white/46">Contact</h2>
          <div className="mt-5 grid gap-3 text-white/68">
            <a className="hover:text-white" href={`mailto:${email}`}>{email}</a>
            <a className="hover:text-white" href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a>
            <p>Goa, India</p>
          </div>
        </div>
      </div>
      <div className="container-page mt-10 border-t border-white/10 pt-6 text-sm text-white/42">
        Copyright 2026 Icon Events Management. Event Management Company in Goa and AV Rental Services.
      </div>
    </footer>
  )
}

export default App
