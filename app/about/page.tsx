// src/app/about/page.tsx
import { Card } from "@/components/ui/card";
import {
  CheckCircle2,
  Globe,
  Truck,
  Users,
  Clock,
  ShieldCheck,
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

export const metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <>
      {/* HERO – STRONG & OBVIOUS blue linear */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-blue-950 via-black to-blue-950" />
        {/* <div className="absolute inset-0 bg-linear-to-tl from-blue-400/20 via-transparent to-blue-600/20" />
        <div className="absolute inset-0 bg-white/50" /> */}

        <div className="relative container mx-auto px-6 text-center z-10">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 drop-shadow-2xl">
            About Us
          </h1>
          <p className="text-xl md:text-2xl text-white/95 max-w-4xl mx-auto font-light leading-relaxed drop-shadow-lg">
            We support industrial customers through spare parts trading and
            commercial brokerage. Where relevant to an agreed transaction, we
            coordinate with independent authorised service providers.
          </p>
        </div>
      </section>

      {/* MAIN CONTENT – CLEAN WHITE + blue ACCENTS */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <AnimatedSection>
              <h2 className="text-4xl font-bold text-blue-700 mb-8">
                We Make Global Trade Seamless
              </h2>
              <div className="prose prose-lg text-slate-700 space-y-6">
                <p>
                  Each deal is handled by a dedicated team that ensures every
                  delivery is on time, every document correct, and every client
                  informed.
                </p>
              </div>

              {/* Stats – blue numbers */}
              <div className="grid sm:grid-cols-3 gap-6 mt-12">
                {[
                  "Over 15 years of combined industry experience",
                  "Industry experience and commercial expertise",
                  "Commitment to responsible trade and regulatory compliance",
                ].map((stat) => (
                  <div
                    key={stat}
                    className="text-center rounded-2xl border border-blue-100 bg-blue-50/50 p-5 text-lg font-semibold text-blue-700 leading-snug">
                    {stat}
                  </div>
                ))}
              </div>
            </AnimatedSection>

            {/* Feature Cards – blue linears */}
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: Globe, title: "Europe & Asia Focus" },
                { icon: Truck, title: "Full Logistics Chain" },
                { icon: Users, title: "Personal Project Manager" },
                { icon: ShieldCheck, title: "100% Compliance" },
              ].map((item, i) => (
                <AnimatedSection key={i}>
                  <Card className="p-8 text-center hover:scale-105 transition-transform duration-300 border border-blue-100 hover:border-blue-300 hover:shadow-xl">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-linear-to-br from-blue-600 to-blue-700 p-4 shadow-lg">
                      <item.icon className="w-full h-full text-white" />
                    </div>
                    <h3 className="font-semibold text-lg text-slate-900">
                      {item.title}
                    </h3>
                  </Card>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* OUR PROMISE – blue section */}
      <section className="py-20 bg-linear-to-br from-blue-50 to-white">
        <div className="container mx-auto px-6">
          <AnimatedSection>
            <div className="text-center max-w-4xl mx-auto">
              <h2 className="text-4xl font-bold text-blue-700 mb-10">
                Our Promise
              </h2>
              <div className="grid md:grid-cols-3 gap-10">
                {[
                  {
                    icon: CheckCircle2,
                    title: "Clear Terms",
                    desc: "No hidden fees or surprises",
                  },
                  {
                    icon: Clock,
                    title: "On-Time Delivery",
                    desc: "We respect your project deadlines",
                  },
                  {
                    icon: Users,
                    title: "One Contact Person",
                    desc: "From quote to delivery",
                  },
                ].map((promise) => (
                  <div
                    key={promise.title}
                    className="flex flex-col items-center bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow">
                    <promise.icon className="w-16 h-16 text-blue-600 mb-4" />
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">
                      {promise.title}
                    </h3>
                    <p className="text-slate-600">{promise.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
