// src/app/services/page.tsx
import {
  Truck,
  Plane,
  Ship,
  PackageSearch,
  FileCheck,
  Globe,
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

export const metadata = { title: "Our Licensed Business Activities" };

const services = [
  {
    icon: Plane,
    title: "Coordination with Independent Air Freight Providers",
    desc: "Arranged through independent licensed carriers",
  },
  {
    icon: Truck,
    title: "Coordination with Authorised Heavy Cargo Providers",
    desc: "Performed by authorised heavy cargo providers",
  },
  {
    icon: Ship,
    title: "Third-Party Sea and Intermodal Freight Coordination",
    desc: "Arranged through independent freight providers",
  },
  {
    icon: PackageSearch,
    title: "Supplier Sourcing and Commercial Brokerage",
    desc: "Identifying suppliers and facilitating transactions",
  },
  {
    icon: FileCheck,
    title: "Coordination with Authorised Customs Brokers",
    desc: "Customs clearance performed by authorised brokers",
  },
  { icon: Globe, title: "Third-Party Project Logistics Coordination", desc: "Coordination with independent logistics providers" },
];

export default function ServicesPage() {
  return (
    <>
      {/* HERO — BOLD SKY BLUE */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-sky-600 via-sky-500 to-blue-600" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative container mx-auto px-6 text-center z-10">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-10 drop-shadow-2xl">
            Our Licensed Business Activities
          </h1>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto text-left">
            <div className="rounded-2xl bg-white/10 backdrop-blur border border-white/20 p-6 text-white/95 drop-shadow-lg">
              <p className="text-xl font-semibold mb-2">
                Heavy Equipment &amp; Machinery Spare Parts Trading
              </p>
              <p className="text-lg">
                Supply of eligible spare parts and components.
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 backdrop-blur border border-white/20 p-6 text-white/95 drop-shadow-lg">
              <p className="text-xl font-semibold mb-2">Commercial Brokerage</p>
              <p className="text-lg">
                Facilitation of commercial transactions between buyers and
                suppliers within the scope of our licence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES GRID — SKY BLUE CARDS */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {services.map((s, i) => (
              <AnimatedSection key={i}>
                <div className="group relative h-full">
                  <div className="absolute -inset-1 bg-linear-to-r from-sky-500/30 via-sky-400/30 to-sky-600/30 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-700 blur-xl" />
                  <div className="relative h-full bg-white border-2 border-sky-100 rounded-3xl p-10 shadow-lg hover:shadow-2xl hover:border-sky-400 transition-all duration-500 hover:-translate-y-3">
                    <div className="w-20 h-20 rounded-2xl bg-linear-to-br from-sky-600 to-blue-600 p-5 mb-8 shadow-xl">
                      <s.icon className="w-full h-full text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-sky-700 mb-4">
                      {s.title}
                    </h3>
                    <p className="text-slate-700 text-lg leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <p className="mt-16 text-lg text-slate-600 text-center max-w-4xl mx-auto leading-relaxed">
            Where relevant to a licensed transaction, we may coordinate with
            independent and appropriately authorised providers. Transportation,
            customs clearance, storage, installation and maintenance are
            performed by the respective providers, subject to applicable law and
            agreed contractual terms.
          </p>
        </div>
      </section>
    </>
  );
}
