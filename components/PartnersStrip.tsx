import Image from "next/image";

/**
 * Once partner logos are added under public/partners, list them here.
 * Example:
 * { name: "Partner Name", src: "/partners/partner-name.png" }
 * Logos are deliberately not shown until the actual artwork is supplied.
 */
const partners: { name: string; src: string }[] = [];

export default function PartnersStrip() {
  return (
    <section className="border-y border-gray-100 bg-white py-12" aria-labelledby="partners-heading">
      <div className="mx-auto max-w-7xl px-6">
        <h2 id="partners-heading" className="text-center text-2xl font-bold text-[#1E1E1E] md:text-3xl">
          Growing Together With Our Partners
        </h2>
        {partners.length > 0 ? (
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-12 gap-y-8 md:gap-x-16">
            {partners.map((partner) => (
              <div key={partner.name} className="relative h-16 w-36 sm:h-20 sm:w-44">
                <Image src={partner.src} alt={partner.name} fill sizes="(max-width: 640px) 144px, 176px" className="object-contain" />
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-4 text-center text-sm text-gray-500">
            Partner logos coming soon.
          </p>
        )}
      </div>
    </section>
  );
}
