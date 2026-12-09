// src/app/trade-compliance/page.tsx
export const metadata = { title: "Trade Compliance & Export Controls" };

export default function TradeCompliance() {
  return (
    <article className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-4xl">
        <h1 className="text-5xl font-bold mb-8 uppercase">
          Trade Compliance &amp; Export Controls
        </h1>
        <p className="text-muted-foreground mb-8">
          <strong>Integer WW FZ-LLC</strong>
        </p>

        <div className="prose prose-lg dark:prose-invert space-y-8 text-muted-foreground">
          <p>
            Integer WW FZ-LLC is committed to conducting business in accordance
            with applicable licensing requirements, sanctions and export control
            laws.
          </p>
          <p>
            Before proceeding with a transaction, we assess applicable
            restrictions and, where required, conduct customer and supplier due
            diligence, restricted-party screening, product classification,
            end-user and end-use verification, and review of destinations and
            licensing requirements.
          </p>
          <p>
            We do not facilitate transactions prohibited by applicable law or
            the circumvention of sanctions or export controls. Transactions may
            be declined, suspended or terminated where legal requirements cannot
            be met. Products and services are subject to applicable restrictions
            and required authorisations.
          </p>
        </div>
      </div>
    </article>
  );
}
