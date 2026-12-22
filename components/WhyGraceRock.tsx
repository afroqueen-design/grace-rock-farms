type Reason = {
  title: string;
  text: string;
  icon: "sprout" | "shield" | "support" | "heart";
};

const reasons: Reason[] = [
  {
    title: "Quality Seedlings",
    text: "Healthy starts, raised with care.",
    icon: "sprout",
  },
  {
    title: "Certified Seed Potatoes",
    text: "Dependable planting material.",
    icon: "shield",
  },
  {
    title: "Farmer Support",
    text: "Practical guidance beyond planting.",
    icon: "support",
  },
  {
    title: "Trusted by Farmers",
    text: "Growing together across Kenya.",
    icon: "heart",
  },
];

function ReasonIcon({ icon }: { icon: Reason["icon"] }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (icon) {
    case "sprout":
      return <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true" {...common}><path d="M12 21v-9" /><path d="M12 14C5 14 4 9 4 5c5 0 8 2 8 7" /><path d="M12 12c0-5 3-7 8-7 0 4-1 9-8 9" /></svg>;
    case "shield":
      return <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true" {...common}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></svg>;
    case "support":
      return <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true" {...common}><path d="M4 18V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 3v-3Z" /><path d="M8 9h8M8 13h5" /></svg>;
    case "heart":
      return <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true" {...common}><path d="M20.8 8.5c0 4.6-8.8 10.8-8.8 10.8S3.2 13.1 3.2 8.5a4.6 4.6 0 0 1 8.8-1.7 4.6 4.6 0 0 1 8.8 1.7Z" /></svg>;
  }
}

export default function WhyGraceRock() {
  return (
    <section className="bg-white py-16 md:py-20" aria-labelledby="why-grace-rock-title">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-9 text-center">
          <h2 id="why-grace-rock-title" className="text-3xl font-bold text-[#1E1E1E] md:text-4xl">
            Why Farmers Choose Grace Rock
          </h2>
          <p className="mt-3 text-sm text-gray-600 md:text-base">
            Quality planting materials, backed by practical experience.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {reasons.map((reason) => (
            <article
              key={reason.title}
              className="flex min-h-44 flex-col items-center rounded-2xl border border-gray-200 bg-[#FBFCFA] px-3 py-6 text-center shadow-sm transition-shadow hover:shadow-md md:px-5"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF7EC] text-[#248C36]">
                <ReasonIcon icon={reason.icon} />
              </div>
              <h3 className="text-base font-bold leading-snug text-[#1E1E1E] md:text-lg">
                {reason.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-gray-600 md:text-sm">
                {reason.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
