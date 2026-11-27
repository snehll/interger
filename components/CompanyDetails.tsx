// Shared company/legal details block (footer + contact page)
export default function CompanyDetails({ className = "" }: { className?: string }) {
  return (
    <div className={`space-y-2 leading-relaxed ${className}`}>
      <p className="font-semibold">
        Integer WW FZ-LLC | RAKEZ Commercial Licence No. 5031049
      </p>
      <p>
        VUNE0431, Compass Building – Al Hulaila, Al Hulaila Industrial Zone-FZ,
        Ras Al Khaimah, United Arab Emirates
      </p>
      <p>
        Licensed activities: Commercial Brokers; Heavy Equipment &amp;
        Machinery Spare Parts Trading.
      </p>
      <p>
        Email:{" "}
        <a href="mailto:mail@integer.ae" className="hover:text-sky-600 underline-offset-2 hover:underline">
          mail@integer.ae
        </a>
      </p>
    </div>
  );
}
