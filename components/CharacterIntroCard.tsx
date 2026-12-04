import Image from "next/image";

export default function CharacterIntroCard() {
  const characters = [
    {
      name: "রাহাদ (Rahad)",
      role: "গোল চশমা ও নেভি ব্লু হুডি · প্রবলেম সলভার",
      bio: "ক্যাম্পাস প্রোজেক্টে ফ্রন্টএন্ড ডিজাইন আর নতুন টেকনোলজি খুঁজে বের করে সহজ উদাহরণে বোঝাতে ওস্তাদ।",
      image: "/images/git-github-series/char-rahad-portrait.webp",
      alt: "Rahad 3D character portrait wearing round glasses and navy blue hoodie",
    },
    {
      name: "সাইফুল (Saiful)",
      role: "টিল ওভারশার্ট · কৌতূহলী লার্নার",
      bio: "ব্যাকএন্ড ও নতুন টুলস নিয়ে এক্সপেরিমেন্ট করতে ভালোবাসে—আর সবার মনের প্রশ্নগুলো সরাসরি করে বসে!",
      image: "/images/git-github-series/char-saiful-portrait.webp",
      alt: "Saiful 3D character portrait wearing teal overshirt over white tee",
    },
  ];

  return (
    <section
      aria-label="গল্পের চরিত্র পরিচিতি"
      className="rounded-3xl border border-border bg-surface-soft/80 p-5 shadow-sm sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-heading text-base font-bold text-text-primary sm:text-lg">
          গল্পের চরিত্র পরিচিতি: রাহাদ ও সাইফুল
        </h3>
        <span className="rounded-full bg-accent-soft px-3 py-0.5 text-[11px] font-semibold text-accent">
          UIU Campus Story
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {characters.map((char) => (
          <div
            key={char.name}
            className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-3.5"
          >
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-border bg-slate-200 dark:bg-slate-800 sm:h-20 sm:w-20">
              <Image
                src={char.image}
                alt={char.alt}
                fill
                sizes="80px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0">
              <p className="font-heading text-sm font-bold text-text-primary sm:text-base">
                {char.name}
              </p>
              <p className="text-[11px] font-semibold text-accent">
                {char.role}
              </p>
              <p className="mt-1 text-xs leading-5 text-muted">{char.bio}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
