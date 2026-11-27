"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Plane,
  Truck,
  Ship,
  Globe,
  Package,
  Warehouse,
} from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const services = [
  {
    icon: Package,
    title: "Spare Parts Trading",
    desc: "Supply of eligible heavy equipment and machinery spare parts and components",
  },
  {
    icon: Globe,
    title: "Commercial Brokerage",
    desc: "Facilitating transactions between independent buyers and suppliers",
  },
  {
    icon: Plane,
    title: "Air Freight Coordination",
    desc: "Arranged through independent licensed air freight providers",
  },
  {
    icon: Truck,
    title: "Heavy Cargo Coordination",
    desc: "Performed by authorised heavy cargo providers",
  },
  {
    icon: Ship,
    title: "Sea & Intermodal Coordination",
    desc: "Arranged through independent freight providers",
  },
  {
    icon: Warehouse,
    title: "Customs & Storage Coordination",
    desc: "Customs clearance and storage performed by authorised third parties",
  },
];

export default function ServicesGrid() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Spare Parts Trading &amp; Commercial Brokerage
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
            Where relevant to a licensed transaction, we coordinate with
            independent and appropriately authorised providers. Transportation,
            customs clearance and storage are performed by the respective
            providers.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <AnimatedSection key={i}>
              <Card className="h-full border border-sky-100 bg-white hover:shadow-2xl hover:border-sky-300 transition-all duration-500">
                <CardHeader>
                  <div className="w-14 h-14 rounded-full bg-linear-to-br from-sky-500 to-blue-600 flex items-center justify-center mb-4">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl text-sky-700">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 text-lg">{service.desc}</p>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
