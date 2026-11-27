import AnimatedSection from "@/components/AnimatedSection";
import { brokerageCategories, sparePartsCategories, type Category } from "@/constant";
import Image from "next/image";

export const metadata = {
  title: "Spare Parts for Heavy Equipment & Industrial Machinery",
};

function CategoryGrid({ items }: { items: Category[] }) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
      {items.map((cat, i) => (
        <AnimatedSection key={i}>
          <div className="group relative overflow-hidden rounded-3xl h-96 cursor-pointer shadow-xl">
            <Image
              src={cat.img}
              alt={cat.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 p-10 text-white z-10">
              <h3 className="text-3xl font-bold mb-3 drop-shadow-2xl">
                {cat.title}
              </h3>
              <p className="text-xl opacity-95 drop-shadow-lg">{cat.brands}</p>
            </div>
            <div className="absolute inset-0 bg-linear-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 -rotate-45 translate-x-96 group-hover:translate-x-0" />
          </div>
        </AnimatedSection>
      ))}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <>
      {/* HERO — BOLD SKY BLUE */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-sky-700 via-sky-600 to-blue-700" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative container mx-auto px-6 text-center z-10">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-2xl">
            Spare Parts for Heavy Equipment &amp; Industrial Machinery
          </h1>
          <p className="text-xl md:text-2xl text-white/95 max-w-4xl mx-auto drop-shadow-lg">
            We offer spare parts and components within the scope of our trading
            licence. Availability and applicable regulatory requirements are
            confirmed individually.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <CategoryGrid items={sparePartsCategories} />
        </div>
      </section>

      {/* INDUSTRIAL EQUIPMENT BROKERAGE */}
      <section className="py-24 bg-sky-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-sky-700 mb-6">
              Industrial Equipment Brokerage
            </h2>
            <p className="text-xl text-slate-700 leading-relaxed">
              Where permitted under our licence, we facilitate transactions
              between independent buyers and suppliers of complete industrial
              equipment. The contractual role is confirmed for each transaction.
            </p>
          </div>
          <CategoryGrid items={brokerageCategories} />
        </div>
      </section>

      <section className="pt-12 bg-white">
        <div className="container mx-auto px-6">
          <p className="text-sm text-slate-500 text-center max-w-3xl mx-auto">
            Manufacturer names and trademarks are used for identification only.
            No affiliation, authorisation or distributorship is implied unless
            expressly confirmed.
          </p>
        </div>
      </section>
    </>
  );
}
