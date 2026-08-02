
"use client";
import { useLocale } from "@/lib/i18n";

interface MemberItem {
  name: string;
  role: string;
  bio: string;
}

export default function Team() {
  const { t } = useLocale();
  const members = t("team.members") as MemberItem[];

  return (
    <section id="team" className="bg-bg-light text-text-main py-24">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="max-w-3xl mb-16">
          <span className="text-accent text-xs font-mono tracking-widest uppercase block mb-3">
            {String(t("team.kicker"))}
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-none mb-6">
            {String(t("team.title"))}
          </h2>
        </div>

        {/* Dynamic Portrait Stack Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {members?.map((member, idx) => (
            <div
              key={idx}
              className="flex flex-col sm:flex-row items-stretch border border-text-main/5 bg-bg-medium/20 rounded-sm overflow-hidden"
            >
              {/* Seeded Portrait using keyword */}
              <div className="sm:w-2/5 min-h-[250px] relative">
                <img
                  src={`https://picsum.photos/seed/bakeryteam-member-${idx}/400/500`}
                  alt={member.name}
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    e.currentTarget.parentElement?.classList.add("img-fallback");
                  }}
                />
              </div>

              {/* Text metadata block */}
              <div className="p-6 sm:w-3/5 flex flex-col justify-between">
                <div>
                  <span className="text-accent font-mono text-xs block mb-1">
                    {member.role}
                  </span>
                  <h3 className="font-display text-2xl font-bold tracking-tight mb-4">
                    {member.name}
                  </h3>
                  <p className="text-text-muted text-sm font-body leading-relaxed">
                    {member.bio}
                  </p>
                </div>

                <div className="pt-6 border-t border-text-main/5 flex items-center justify-between text-[10px] font-mono text-text-muted">
                  <span>БІО ТЕХКАРТА // 0{idx + 1}</span>
                  <span>КОНТРОЛЬ СТАБІЛЬНОСТІ</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
