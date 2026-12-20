import Image from "next/image";
import { ArrowDown, ArrowUpRight, Check } from "lucide-react";

const deliverables = [
  "Mobile storefront on a free Shopify theme",
  "Homepage, collections, and up to 10 products",
  "Payments and shipping in your Shopify account",
  "A test order and a recorded handover",
];

const questions = [
  {
    title: "What do I need to provide?",
    answer: "Send your product photos, descriptions, prices, and shipping details. If you already have a Shopify account or domain, include that in your email.",
  },
  {
    title: "Are there any ongoing fees?",
    answer: "The US$275 covers the build. You pay Shopify and domain fees directly. If a paid app is needed, we agree on it before adding it.",
  },
  {
    title: "How soon can my store launch?",
    answer: "I'll confirm a launch date after reviewing your catalog, photos, shipping setup, and payment requirements.",
  },
  {
    title: "Can we do everything by email?",
    answer: "Yes. We can agree on scope, review the store, and go through the handover remotely by email.",
  },
];

const projectEmail = "mailto:ali@aethelonlabs.com?subject=Shopify%20launch%20inquiry&body=Business%20name%3A%0AWhat%20you%20sell%3A%0AProduct%20count%3A%0ACurrent%20website%20or%20social%20page%3A";

const primaryButton = "inline-flex items-center justify-center gap-2 rounded-sm bg-[#22231c] px-5 py-3 font-semibold text-[#f9f6ed] transition-colors hover:bg-[#414333] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#565938]";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f8f6f0] text-[#22231c]">
      <header className="border-b border-[#ded9cc]">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 py-5 lg:px-10">
          <a href="/" className="font-display text-2xl font-semibold">Aethelon Labs</a>
          <div className="flex flex-wrap items-center gap-5 text-sm font-medium">
            <a href="#pricing" className="hover:underline">What's included</a>
            <a href="#faq" className="hover:underline">FAQ</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </div>
        </nav>
      </header>

      <main>
        <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 pb-16 pt-12 lg:grid-cols-[0.95fr_1.05fr] lg:px-10 lg:pb-24 lg:pt-20">
          <div>
            <h1 className="max-w-xl font-display text-5xl leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
              Your first Shopify store, built for US$275.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-[#505144]">
              Start selling your first 10 products online. I'll build the storefront, set up payments and shipping, and test checkout before handover.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a href={projectEmail} className={primaryButton}>Email Ali <ArrowUpRight size={17} aria-hidden="true" /></a>
              <a href="#pricing" className="inline-flex items-center gap-2 py-2 text-sm font-semibold hover:underline">See the scope <ArrowDown size={15} aria-hidden="true" /></a>
            </div>
          </div>
          <figure className="rounded-sm bg-[#e7e1d2] p-4 sm:p-7">
            <Image
              src="/aethelon-storefront-demo.webp"
              alt="Aethelon storefront demo showing a furniture product catalog"
              width={1100}
              height={580}
              sizes="(max-width: 1023px) 90vw, 52vw"
              priority
              className="h-auto w-full border border-[#c6beaa] bg-white"
            />
            <figcaption className="mt-3 text-sm text-[#505144]">Aethelon Labs portfolio demo</figcaption>
          </figure>
        </section>

        <section id="pricing" className="border-y border-[#ded9cc] bg-[#efebe0]">
          <div className="mx-auto grid max-w-7xl gap-7 px-6 py-14 sm:grid-cols-[1fr_1fr] lg:px-10 lg:py-20">
            <div>
              <h2 className="font-display text-4xl tracking-tight">What's included</h2>
              <p className="mt-4 max-w-sm leading-relaxed text-[#505144]">
                US$275 fixed for the build. Shopify, domain, and any agreed app fees are separate.
              </p>
            </div>
            <ul className="grid gap-4">
              {deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 border-b border-[#d9d2c3] pb-4">
                  <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-[#535c39]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="faq" className="mx-auto grid max-w-7xl gap-7 px-6 py-14 sm:grid-cols-[1fr_1fr] lg:px-10 lg:py-20">
          <h2 className="font-display text-4xl tracking-tight">Questions before you start</h2>
          <div>
            {questions.map(({ title, answer }) => (
              <details key={title} className="border-b border-[#ded9cc] py-4 first:pt-0">
                <summary className="cursor-pointer font-semibold">{title}</summary>
                <p className="mt-3 max-w-lg leading-relaxed text-[#505144]">{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="contact" className="bg-[#22231c] text-[#f8f6f0]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-7 px-6 py-14 lg:px-10 lg:py-16">
            <div>
              <h2 className="font-display text-4xl tracking-tight">Tell me what you sell</h2>
              <p className="mt-3 max-w-xl text-[#e5dfce]">Email your business name and the products you want to launch. I'll confirm what's included and the timing in writing.</p>
            </div>
            <a href={projectEmail} className="inline-flex items-center gap-2 rounded-sm bg-[#f8f6f0] px-5 py-3 font-semibold text-[#22231c] hover:bg-[#e5dfce]">
              ali@aethelonlabs.com <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>
      <footer className="mx-auto max-w-7xl px-6 py-6 text-sm text-[#505144] lg:px-10">Aethelon Labs</footer>
    </div>
  );
}
