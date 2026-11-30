import portfolio from "@/data/portfolio.json";
import { offers } from "@/lib/offers";

const CONTACT_EMAIL = "hello@fullstackassets.com";

function mailto(subject: string) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
}

export default function PricingPage() {
  return (
    <div className="space-y-10">
      <section>
        <h1 className="text-2xl font-semibold">Pricing</h1>
        <p className="text-slate-300 mt-2">
          Portfolio-first pricing with bundles and a studio-level pass.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-3">
          Priced pilots you can buy today
        </h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {offers.map((o) => (
            <li
              key={o.id}
              className="p-4 rounded border border-slate-800 bg-slate-900"
            >
              <h3 className="font-medium">{o.name}</h3>
              <p className="text-sky-400 font-medium mt-1">{o.priceLabel}</p>
              {o.note && (
                <p className="text-sm text-slate-300 mt-1">{o.note}</p>
              )}
              <a
                href={o.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-3 text-sm text-sky-400 underline"
              >
                Buy with Stripe
              </a>
            </li>
          ))}
        </ul>
        <p className="text-sm text-slate-400 mt-3">
          These are assisted pilots: scope is confirmed in writing, and no
          completed checkout is on record yet.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold">
          Portfolio Pass (pricing under discussion)
        </h2>
        <p className="text-slate-300 mt-1">
          Access all 25 assets and all bundles. Not yet available for purchase.
        </p>
        <p className="text-sky-400 font-medium mt-2">
          Planned range: $499–$999 / year (not a purchasable price){" "}
          <a
            href={mailto("Portfolio Pass pricing")}
            className="text-sm underline"
          >
            Ask about the Portfolio Pass
          </a>
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-3">Bundles</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {portfolio.bundles.map((b) => (
            <div
              key={b.id}
              className="p-4 rounded border border-slate-800 bg-slate-900"
            >
              <h3 className="font-medium">{b.name}</h3>
              <p className="text-sm text-slate-300 mt-1">{b.description}</p>
              <p className="text-xs text-slate-500 mt-2">
                Includes {b.assetIds.length} assets
              </p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-3">Individual assets</h2>
        <ul className="grid gap-2 text-sm text-slate-300 md:grid-cols-2">
          {portfolio.assets.map((a) => (
            <li key={a.id} className="flex justify-between">
              <span>{a.name}</span>
              <a
                href={mailto(`Pricing inquiry: ${a.name}`)}
                className="text-xs text-sky-400 underline"
              >
                Ask for pricing
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
