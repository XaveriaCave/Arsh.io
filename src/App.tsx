import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import {
  APPROACH_PRINCIPLES,
  CONTACT_INFO,
  GROUP_HIGHLIGHTS,
  HERO_MEDIA,
  PRODUCTS,
  PROOF_METRICS,
  ProductItem,
  SERVICES,
  VENTURE_LABS,
} from './data/arshData';
import { Header } from './components/Header';
import { SafeImage } from './components/SafeImage';
import { ProductImageSlider } from './components/ProductImageSlider';
import { EcosystemWorkbench } from './components/EcosystemWorkbench';
import { ProductDetailModal } from './components/ProductDetailModal';
import { BookingSection } from './components/BookingSection';
import { LegalModal } from './components/LegalModal';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [legalTab, setLegalTab] = useState<'terms' | 'privacy' | null>(null);
  const [preselectedTopic, setPreselectedTopic] = useState<string>('');

  const scrollToBooking = (topicName?: string) => {
    if (topicName) {
      setPreselectedTopic(topicName);
    }
    const el = document.getElementById('book');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#09090B] text-zinc-100 flex flex-col">
      <Header
        onOpenLegal={(tab) => setLegalTab(tab)}
        onBookClick={() => scrollToBooking()}
      />

      <main className="flex-1">
        {/* 1. Hero Section */}
        <section aria-labelledby="hero-heading" className="pt-14 pb-16 lg:pt-20 lg:pb-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
                <p className="text-sm font-medium text-zinc-400">
                  Arsh.io Parent Group · Products &amp; Engineering Services
                </p>

                <h1
                  id="hero-heading"
                  className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-bold tracking-tight leading-[1.08] text-zinc-50 text-balance"
                >
                  Focused software products and rapid engineering under one roof.
                </h1>

                <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-xl">
                  Arsh.io builds and operates four core platforms—Office.Studio, Curiosity.Box,
                  ArshMind, and Workstation—alongside Venture Labs builds while partnering with
                  ambitious teams to take new software ideas from blueprint to production in 45 days.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => scrollToBooking('45-Day Product Launch Sprint')}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    <span>Schedule Discovery Call</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href="#products"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 hover:text-white transition-colors py-2 whitespace-nowrap shrink-0"
                  >
                    <span>Explore Our Products</span>
                    <ArrowUpRight className="w-4 h-4 text-zinc-500" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[280px] sm:min-h-[360px] rounded-2xl overflow-hidden border border-zinc-800/80 bg-[#111114]">
                  <SafeImage
                    src={HERO_MEDIA.src}
                    alt={HERO_MEDIA.alt}
                    fallbackTitle="Arsh.io Studio"
                    className="w-full h-full lg:h-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#09090B]/70 via-transparent to-transparent pointer-events-none"
                  />
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Group Strip Below Hero Split */}
            <div className="mt-14 pt-8 border-t border-zinc-800/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {GROUP_HIGHLIGHTS.map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <p className="font-display text-2xl font-semibold text-zinc-50 font-mono tabular-nums">
                    {item.value}
                  </p>
                  <p className="text-sm font-medium text-zinc-200">{item.label}</p>
                  <p className="text-xs text-zinc-400 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Product Ecosystem Grid + Interactive Workbench + Venture Labs */}
        <section
          id="products"
          aria-labelledby="products-heading"
          className="py-20 lg:py-28 border-t border-zinc-800/80"
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-2xl space-y-3 mb-12">
              <p className="text-xs font-medium text-emerald-400">Product Ecosystem</p>
              <h2
                id="products-heading"
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-50 text-balance"
              >
                Four specialized platforms owned and operated by Arsh.io.
              </h2>
              <p className="text-base text-zinc-400 leading-relaxed">
                Each product addresses a distinct operational or personal discipline—from 3D
                company-wise AI agent orchestration to gamified learning, scenario planning, and
                founder collaboration.
              </p>
            </div>

            {/* Asymmetric Bento Grid (2+1 & 1+2) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {PRODUCTS.map((product) => {
                const spanClass = product.featuredSpan ? 'lg:col-span-7' : 'lg:col-span-5';
                return (
                  <article
                    key={product.id}
                    className={`${spanClass} rounded-2xl border border-zinc-800/90 bg-[#111114] overflow-hidden flex flex-col justify-between transition-colors hover:border-zinc-700`}
                  >
                    <div className="p-6 sm:p-8 space-y-5">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                          <span className="font-mono tabular-nums text-zinc-300">
                            {product.index}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{product.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{product.audience}</span>
                        </div>
                      </div>

                      <div className="space-y-2.5">
                        <h3 className="font-display text-2xl font-semibold tracking-tight text-zinc-50">
                          {product.name}
                        </h3>
                        <p className="text-sm sm:text-base text-zinc-200 leading-relaxed">
                          {product.tagline}
                        </p>
                        <p className="text-sm text-zinc-400 leading-relaxed">
                          {product.description}
                        </p>
                      </div>

                      <ul className="space-y-2 pt-1">
                        {product.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-start gap-2.5 text-sm text-zinc-300"
                          >
                            <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>

                      <p className="text-xs text-zinc-500 pt-1">
                        {product.techStack.join(' · ')}
                      </p>
                    </div>

                    <div className="px-6 sm:px-8 pb-6 sm:pb-8 space-y-5">
                      <ProductImageSlider
                        images={product.images}
                        fallbackTitle={product.name}
                      />

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                        <div className="flex items-center gap-4">
                          <button
                            type="button"
                            onClick={() => setSelectedProduct(product)}
                            className="text-sm font-medium text-zinc-200 hover:text-white underline underline-offset-4 decoration-zinc-700 hover:decoration-zinc-400 transition-colors cursor-pointer"
                          >
                            Inspect Architecture
                          </button>
                          {product.liveUrl && (
                            <a
                              href={product.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
                            >
                              <span>Launch Live</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => scrollToBooking(product.name)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>Book Demo</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Interactive Product Architecture Workbench */}
            <EcosystemWorkbench onBookProduct={(name) => scrollToBooking(name)} />

            {/* Venture Labs / Additional Live Builds */}
            <div className="mt-20 pt-16 border-t border-zinc-800/80">
              <div className="max-w-2xl space-y-3 mb-10">
                <p className="text-xs font-medium text-emerald-400">Venture Labs</p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-50 text-balance">
                  Additional live builds and experimental systems from Arsh.io Labs.
                </h3>
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                  Specialized interactive sandboxes, multi-agent research swarms, and simulation
                  tools actively shipped and maintained alongside our core suite.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {VENTURE_LABS.map((lab) => (
                  <article
                    key={lab.id}
                    className="rounded-2xl border border-zinc-800/90 bg-[#111114] overflow-hidden flex flex-col justify-between hover:border-zinc-700 transition-colors"
                  >
                    <div className="p-6 space-y-4">
                      <div className="flex items-center gap-2 text-xs text-zinc-400">
                        <span className="font-mono tabular-nums text-zinc-300">{lab.index}</span>
                        <span aria-hidden="true">·</span>
                        <span>{lab.category}</span>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-display text-xl font-semibold text-zinc-50">
                          {lab.name}
                        </h4>
                        <p className="text-sm text-zinc-400 leading-relaxed">{lab.description}</p>
                      </div>

                      <p className="text-xs text-zinc-500">{lab.stack.join(' · ')}</p>
                    </div>

                    <div className="px-6 pb-6 space-y-4">
                      <div className="aspect-[16/9] rounded-xl overflow-hidden border border-zinc-800/80 bg-zinc-950 flex items-center justify-center">
                        <SafeImage
                          src={lab.image}
                          alt={lab.imageAlt}
                          fallbackTitle={lab.name}
                          className="w-full h-full object-contain"
                        />
                      </div>

                      <div className="flex items-center justify-between gap-4 pt-1">
                        {lab.liveUrl ? (
                          <a
                            href={lab.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
                          >
                            <span>Open Live Build</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          <span className="text-xs text-zinc-500">Internal Release</span>
                        )}

                        {lab.githubUrl && (
                          <a
                            href={lab.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-medium text-zinc-300 hover:text-white underline underline-offset-4 decoration-zinc-700 hover:decoration-zinc-400 transition-colors"
                          >
                            Source Code
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Parent Services & Concrete Tech Stack Capabilities */}
        <section
          id="services"
          aria-labelledby="services-heading"
          className="py-20 lg:py-28 border-t border-zinc-800/80 bg-[#0C0C0F]"
        >
          <div className="max-w-7xl mx-auto px-6 space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8 space-y-3">
                <p className="text-xs font-medium text-emerald-400">
                  Custom Engineering Services
                </p>
                <h2
                  id="services-heading"
                  className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-50 text-balance"
                >
                  Multiple engineering services, tailored to your exact requirements.
                </h2>
                <p className="text-base text-zinc-400 leading-relaxed max-w-2xl">
                  We provide end-to-end delivery across 3D spatial interfaces, AI agent workflows,
                  full-stack platforms, and enterprise ERP—adapting scope and stack to what your
                  project actually needs. Book a call and we will discuss your requirements,
                  architecture, and delivery window.
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <button
                  type="button"
                  onClick={() => scrollToBooking('45-Day Product Launch Sprint')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Book a Call to Discuss</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Numbered Editorial Services List */}
            <div className="divide-y divide-zinc-800/80 border-y border-zinc-800/80">
              {SERVICES.map((service) => (
                <div
                  key={service.index}
                  className="py-8 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
                >
                  <div className="lg:col-span-4 space-y-2.5">
                    <div className="flex items-center gap-2.5 text-xs text-zinc-400">
                      <span className="font-mono tabular-nums text-emerald-400">
                        {service.index}.
                      </span>
                      <span>{service.cadence}</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-zinc-50">
                      {service.title}
                    </h3>
                    <p className="text-xs font-mono text-zinc-400 leading-relaxed pt-1">
                      {service.stack.join(' · ')}
                    </p>
                  </div>

                  <div className="lg:col-span-4">
                    <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                      {service.summary}
                    </p>
                  </div>

                  <div className="lg:col-span-4 space-y-2.5">
                    {service.deliverables.map((del) => (
                      <div key={del} className="flex items-start gap-2.5 text-sm text-zinc-300">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Discovery Scope & Proof Metrics Strip */}
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs font-medium text-zinc-400">
                  What we align on during your discovery call—scoped and tailored to your requirements:
                </p>
                <button
                  type="button"
                  onClick={() => scrollToBooking('45-Day Product Launch Sprint')}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer self-start sm:self-auto"
                >
                  <span>Discuss your requirements</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {PROOF_METRICS.map((item) => (
                  <div key={item.metric} className="space-y-1.5">
                    <p className="font-display text-2xl sm:text-3xl font-semibold text-zinc-50 font-mono tabular-nums">
                      {item.metric}
                    </p>
                    <p className="text-sm text-zinc-400 leading-relaxed">{item.context}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Group Operating Approach */}
        <section
          id="approach"
          aria-labelledby="approach-heading"
          className="py-20 lg:py-24 border-t border-zinc-800/80"
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-2xl space-y-3 mb-12">
              <p className="text-xs font-medium text-emerald-400">Operating Approach</p>
              <h2
                id="approach-heading"
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-50 text-balance"
              >
                Built by operators who run their own software in production.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {APPROACH_PRINCIPLES.map((principle) => (
                <div
                  key={principle.index}
                  className="p-6 sm:p-7 rounded-2xl border border-zinc-800/90 bg-[#111114] space-y-3"
                >
                  <p className="text-xs font-mono tabular-nums text-emerald-400">
                    {principle.index}.
                  </p>
                  <h3 className="font-display text-lg font-semibold text-zinc-50">
                    {principle.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{principle.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Book / Contact Section */}
        <BookingSection
          preselectedTopic={preselectedTopic}
          onOpenLegal={(tab) => setLegalTab(tab)}
        />
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-zinc-800/80 bg-[#09090B] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-zinc-800/80">
            <div className="md:col-span-5 space-y-3">
              <a
                href="#top"
                aria-label="Arsh.io Home"
                className="inline-flex items-center gap-2.5 whitespace-nowrap"
              >
                <img
                  src={`${import.meta.env.BASE_URL}assets/aistudio/arsh-mark-zebra-cropped_e5ac5030.png`}
                  alt=""
                  aria-hidden="true"
                  className="h-7 w-7 object-contain shrink-0"
                />
                <span className="inline-flex items-end gap-0.5">
                  <img
                    src={`${import.meta.env.BASE_URL}assets/aistudio/arsh-logo-white_c80894e7.png`}
                    alt="Arsh.io"
                    className="h-5 w-auto object-contain shrink-0"
                  />
                  <span className="font-display text-sm font-semibold text-zinc-300 leading-none -translate-y-[3px]">
                    .io
                  </span>
                </span>
              </a>
              <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
                Parent group for Office.Studio, Curiosity.Box, ArshMind, Workstation, and
                rapid product engineering services.
              </p>
              <div className="space-y-1 text-xs text-zinc-500 pt-1">
                <p>
                  Email:{' '}
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="text-zinc-300 hover:text-white transition-colors"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </p>
                <p>
                  Phone:{' '}
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="text-zinc-300 hover:text-white font-mono tabular-nums transition-colors"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-zinc-400">
                {CONTACT_INFO.socials.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {soc.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="text-xs font-medium text-zinc-300">Products</p>
              <ul className="space-y-2 text-sm text-zinc-400">
                {PRODUCTS.map((p) => (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(p)}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      {p.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2 space-y-3">
              <p className="text-xs font-medium text-zinc-300">Group</p>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li>
                  <a href="#products" className="hover:text-white transition-colors">
                    Ecosystem
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#approach" className="hover:text-white transition-colors">
                    Approach
                  </a>
                </li>
                <li>
                  <a href="#book" className="hover:text-white transition-colors">
                    Book a Call
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2 space-y-3">
              <p className="text-xs font-medium text-zinc-300">Legal</p>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalTab('terms')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Terms &amp; Conditions
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalTab('privacy')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-zinc-500">
            <p>© {new Date().getFullYear()} Arsh.io. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setLegalTab('terms')}
                className="hover:text-zinc-300 transition-colors cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
              <button
                type="button"
                onClick={() => setLegalTab('privacy')}
                className="hover:text-zinc-300 transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onBookProduct={(name) => scrollToBooking(name)}
      />

      <LegalModal
        activeTab={legalTab}
        onChangeTab={(tab) => setLegalTab(tab)}
        onClose={() => setLegalTab(null)}
      />
    </div>
  );
}
