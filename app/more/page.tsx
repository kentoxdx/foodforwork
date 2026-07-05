import Link from "next/link";
import { ArrowRight, CalendarDays, Gift, Sparkles } from "lucide-react";

const cards = [
  {
    title: "Events",
    text: "Follow seasonal specials, pop-ups, and community gatherings.",
    icon: CalendarDays,
  },
  {
    title: "Rewards",
    text: "Earn points for pickup, delivery, and repeat orders.",
    icon: Gift,
  },
  {
    title: "Specials",
    text: "Check back for late-night deals and limited menu drops.",
    icon: Sparkles,
  },
];

export default function MorePage() {
  return (
    <main className="bg-white text-neutral-950">
      <section className="bg-[#f8f4ef] px-5 py-16 md:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-[#f15a24]">
            More
          </p>
          <h1 className="mt-3 max-w-3xl text-5xl font-black tracking-tight md:text-6xl">
            More ways to enjoy So Saap.
          </h1>
        </div>
      </section>

      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <article
                key={card.title}
                className="rounded-[2rem] border border-neutral-200 bg-white p-7 shadow-sm"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-orange-100 text-[#f15a24]">
                  <Icon size={22} />
                </span>
                <h2 className="mt-8 text-2xl font-black">{card.title}</h2>
                <p className="mt-3 leading-7 text-neutral-700">{card.text}</p>
              </article>
            );
          })}
        </div>

        <div className="mx-auto mt-10 max-w-7xl rounded-[2rem] bg-neutral-950 p-8 text-white md:p-10">
          <h2 className="text-3xl font-black">Ready to order?</h2>
          <Link
            href="/menu"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#f15a24] px-7 py-4 text-sm font-black uppercase tracking-[0.12em] text-white"
          >
            Open menu <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
