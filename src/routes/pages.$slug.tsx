import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { faq } from "@/data/faq";
import { waLink } from "@/lib/format";
import about from "@/assets/about.jpg";
import craft from "@/assets/craft.jpg";

interface Page { title: string; intro: string; body: string[]; image?: string }

const pages: Record<string, Page> = {
  about: { title: "About Hanavelle", image: about, intro: "Quiet luxury, designed for Pakistan.", body: [
    "Hanavelle was founded on the belief that the Pakistani woman deserves a handbag made to the standards she already expects from the world's great houses, without the wait, the import duties or the compromise.",
    "We design for the woman whose days move between boardrooms, family gatherings and celebrations. Our pieces are deliberately restrained: honest materials, considered proportions, and no logo louder than necessary.",
    "Every bag is made in small batches and inspected by hand before it is wrapped and sent to you." ] },
  craftsmanship: { title: "Craftsmanship", image: craft, intro: "Slow hands. Lasting things.", body: [
    "We select leathers hide by hide, favouring full-grain and naturally finished skins that age with grace.",
    "Edges are painted and burnished in layers. Stress points are reinforced and hand-stitched with waxed thread. Hardware is tested for weight, finish and closure before it is fitted.",
    "Each finished piece is inspected before dispatch, and covered by our 12-month care promise on stitching and hardware." ] },
  contact: { title: "Contact", intro: "We are here to help, every day from 10am to 8pm.", body: [
    "WhatsApp: +92 340 8992313", "Email: care@hanavelle.com", "For order updates, please share your order number so we can assist you quickly." ] },
  shipping: { title: "Shipping", intro: "Delivered across Pakistan.", body: [faq[0]!.answer, "Orders placed before 2pm on working days are dispatched the same day."] },
  returns: { title: "Returns and Exchanges", intro: "A 7-day easy exchange.", body: [faq[1]!.answer, "Sale items and personalised pieces are final sale."] },
  care: { title: "Care Guide", intro: "Small rituals, years of wear.", body: [faq[4]!.answer, "Leather: condition every three to four months. Suede: brush in one direction and avoid water. Saffiano: wipe with a soft, dry cloth."] },
  dimensions: { title: "Size and Dimensions", intro: "Measurements for every piece.", body: ["Exact width, height, depth and strap drop are listed on each product page under Dimensions.", "Not sure which size suits you? Message our concierge on WhatsApp with what you carry daily and we will advise."] },
  faqs: { title: "Frequently Asked Questions", intro: "Everything you need to know.", body: faq.map((f) => `${f.label}: ${f.answer}`) },
  terms: { title: "Terms of Service", intro: "Last updated October 2026.", body: ["By placing an order with Hanavelle you agree to provide accurate delivery information. Prices are listed in Pakistani Rupees and include applicable taxes.", "We reserve the right to cancel orders that cannot be verified. Full terms are available on request."] },
  privacy: { title: "Privacy Policy", intro: "Your information, handled with care.", body: ["We collect only what we need to fulfil your order and, with your consent, to send our newsletter. We never sell your data.", "To request deletion of your information, contact care@hanavelle.com."] },
  account: { title: "Your Account", intro: "Client accounts are coming soon.", body: ["In the meantime, our concierge can help with order history, tracking and exchanges on WhatsApp."] },
};

export const Route = createFileRoute("/pages/$slug")({
  loader: ({ params }) => { const p = pages[params.slug]; if (!p) throw notFound(); return { title: p.title, intro: p.intro }; },
  head: ({ loaderData }) => ({
    meta: loaderData ? [
      { title: `${loaderData.title} | Hanavelle` }, { name: "description", content: loaderData.intro },
      { property: "og:title", content: `${loaderData.title} | Hanavelle` }, { property: "og:description", content: loaderData.intro },
    ] : [{ title: "Page unavailable | Hanavelle" }, { name: "robots", content: "noindex" }],
  }),
  component: InfoPage,
});

function InfoPage() {
  const { slug } = Route.useParams();
  const p = pages[slug]!;
  return (
    <div className="container-lux grid gap-12 py-16 md:grid-cols-12 md:py-24">
      <div className={p.image ? "md:col-span-6" : "md:col-span-8"}>
        <nav aria-label="Breadcrumb" className="text-[12px] text-muted-foreground"><Link to="/">Home</Link> / {p.title}</nav>
        <h1 className="display mt-5 text-5xl md:text-6xl">{p.title}</h1>
        <p className="mt-4 text-[17px]">{p.intro}</p>
        <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-muted-foreground">{p.body.map((b) => <p key={b}>{b}</p>)}</div>
        {(slug === "contact" || slug === "account") && (
          <a href={waLink("Hello Hanavelle, I'd like some help.")} target="_blank" rel="noreferrer" className="link-underline mt-8 inline-block text-[13px]">Message us on WhatsApp</a>
        )}
      </div>
      {p.image && (
        <div className="aspect-[4/5] overflow-hidden md:col-span-5 md:col-start-8">
          <img src={p.image} alt="" width={1024} height={1280} className="h-full w-full object-cover" />
        </div>
      )}
    </div>
  );
}
