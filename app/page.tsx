import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  Gift,
  MapPin,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  Utensils,
} from "lucide-react";

const featuredItems = [
  {
    name: "Pad Thai",
    price: "$15.00+",
    image:
      "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Papaya Salad",
    price: "$14.88",
    image:
      "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Pad See Ew",
    price: "$14.99+",
    image:
      "https://images.unsplash.com/photo-1569058242567-93de6f36f8eb?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Sweet Rice Mango",
    price: "$11.95",
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=80",
  },
];

const storyCards = [
  {
    title: "So Saap So Delicious",
    text: "Family-style Lao and Thai comfort food made with fresh herbs, bright sauces, and the kind of flavor that feels like home.",
    image:
      "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Authentic Flavors, Made Fresh",
    text: "From spicy noodles and savory curries to vegan-friendly plates, every order is built around bold seasoning and quick service.",
    image:
      "https://images.unsplash.com/photo-1569058242567-93de6f36f8eb?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Fresh Sugarcane and Street Drinks",
    text: "Round out your meal with refreshing drinks, sweet bites, and late-night favorites for pickup or delivery.",
    image:
      "https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&w=1200&q=80",
  },
];

const galleryImages = [
  {
    alt: "Pad thai with shrimp and lime",
    image:
      "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=900&q=80",
  },
  {
    alt: "Thai salad with herbs",
    image:
      "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=900&q=80",
  },
  {
    alt: "Fried fish platter",
    image:
      "https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=900&q=80",
  },
  {
    alt: "Thai fried rice",
    image:
      "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=80",
  },
  {
    alt: "Wide noodles with greens",
    image:
      "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=900&q=80",
  },
  {
    alt: "Crispy pork belly",
    image:
      "https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=900&q=80",
  },
];

const reviews = [
  {
    name: "Michael M.",
    quote:
      "The menu is full of Southeast Asian comfort food. The wings are fantastic and the flavors are bright.",
  },
  {
    name: "Monica S.",
    quote:
      "Tender noodles, crispy chicken, great papaya salad, and plenty of vegan options. This is the kind of place you come back to.",
  },
  {
    name: "Joshua C.",
    quote:
      "Welcoming service and seriously satisfying food. A great spot for sharing dinner with family or friends.",
  },
];

const features = [
  "Catering",
  "Gluten-Free Options",
  "Healthy Options",
  "Easy Parking",
  "Vegan Options",
  "Vegetarian Options",
];

const faqs = [
  {
    question: "What are you known for?",
    answer:
      "We are known for pad thai, papaya salad, pad see ew, curries, sticky rice, fried noodles, seafood, vegan Thai dishes, and crispy street food snacks.",
  },
  {
    question: "Do you offer delivery or takeout?",
    answer:
      "Yes. You can order online for pickup or delivery directly from the menu page.",
  },
  {
    question: "Do you offer catering?",
    answer:
      "Yes. Party trays and catering requests are available for gatherings, office lunches, and special events.",
  },
];

export default function HomePage() {
  return (
    <main className="bg-white text-neutral-950">
      <section className="relative overflow-hidden bg-[#f8f4ef]">
        <div className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-12 px-5 py-14 md:px-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative z-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-neutral-800 shadow-sm">
              <MapPin size={16} className="text-[#f15a24]" />
              4134 University Ave, San Diego, CA
            </div>

            <h1 className="max-w-3xl text-5xl font-black leading-[0.95] tracking-tight text-neutral-950 sm:text-6xl lg:text-7xl">
              Best Lao and Thai Street Food in San Diego
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-700">
              Enjoy home-style Lao and Thai meals made with love, freshness,
              and bold street-market flavor.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/menu"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#f15a24] px-7 py-4 text-sm font-black uppercase tracking-[0.12em] text-white shadow-lg shadow-orange-200 transition hover:bg-[#d94d1d]"
              >
                Order online <ShoppingBag size={18} />
              </Link>
              <Link
                href="#featured"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-300 bg-white px-7 py-4 text-sm font-black uppercase tracking-[0.12em] text-neutral-950 shadow-sm transition hover:border-neutral-950"
              >
                View featured <ArrowRight size={18} />
              </Link>
            </div>

            <div className="mt-9 grid max-w-xl grid-cols-3 gap-3">
              {[
                ["4.9", "Guest rating"],
                ["10:30", "Opens daily"],
                ["Fresh", "Made to order"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5"
                >
                  <p className="text-2xl font-black">{value}</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-neutral-500">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] bg-white p-3 shadow-2xl shadow-black/15">
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=85"
                alt="Table filled with Lao and Thai street food"
                className="aspect-[4/3] w-full rounded-[1.4rem] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-6 right-6 rounded-2xl bg-white p-5 shadow-xl ring-1 ring-black/5 sm:left-auto sm:w-80">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-orange-100 text-[#f15a24]">
                  <Clock size={20} />
                </span>
                <div>
                  <p className="font-black">Pickup and delivery</p>
                  <p className="text-sm text-neutral-600">
                    Fast ordering from the menu.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="featured" className="px-5 py-16 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.25em] text-[#f15a24]">
                Featured
              </p>
              <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
                Guest favorites
              </h2>
            </div>
            <Link
              href="/menu"
              className="inline-flex w-fit items-center gap-2 rounded-xl border border-neutral-300 bg-white px-5 py-3 text-sm font-bold shadow-sm transition hover:border-[#f15a24] hover:text-[#f15a24]"
            >
              View menu <ArrowRight size={17} />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredItems.map((item) => (
              <article key={item.name} className="group">
                <div className="overflow-hidden rounded-2xl bg-neutral-100 shadow-sm">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-black">{item.name}</h3>
                    <p className="mt-1 font-bold text-neutral-700">
                      {item.price}
                    </p>
                  </div>
                  <button
                    aria-label={`Add ${item.name}`}
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-neutral-300 bg-white shadow-sm transition hover:bg-[#f15a24] hover:text-white"
                  >
                    +
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-10 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-6">
          {storyCards.map((card, index) => (
            <article
              key={card.title}
              className="grid overflow-hidden rounded-[2rem] bg-[#f8f4ef] lg:grid-cols-2"
            >
              <div
                className={`min-h-80 ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center p-8 md:p-12">
                <p className="text-sm font-black uppercase tracking-[0.25em] text-[#f15a24]">
                  Our kitchen
                </p>
                <h2 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">
                  {card.title}
                </h2>
                <p className="mt-5 max-w-xl text-base leading-8 text-neutral-700">
                  {card.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-neutral-950 text-white lg:grid-cols-[0.9fr_1.1fr]">
          <div className="p-8 md:p-12">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-orange-300">
              Order from our website
            </p>
            <h2 className="mt-4 text-4xl font-black tracking-tight md:text-5xl">
              Pickup, delivery, rewards, and no extra fuss.
            </h2>
            <p className="mt-5 text-base leading-8 text-neutral-300">
              Order directly online, save time, earn rewards, and support the
              restaurant with every meal.
            </p>
            <Link
              href="/menu"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#f15a24] px-7 py-4 text-sm font-black uppercase tracking-[0.12em] text-white transition hover:bg-[#d94d1d]"
            >
              Order now <ArrowRight size={18} />
            </Link>
          </div>
          <img
            src="https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=1400&q=85"
            alt="Hot wok noodles"
            className="h-full min-h-80 w-full object-cover"
          />
        </div>
      </section>

      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-[#f15a24]">
              Gallery
            </p>
            <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
              Explore Lao and Thai cuisine
            </h2>
            <p className="mt-5 text-base leading-8 text-neutral-700">
              A quick look at the colorful dishes, crispy textures, and fresh
              herbs that make every order feel alive.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
            {galleryImages.map((image, index) => (
              <div
                key={image.alt}
                className={`overflow-hidden rounded-2xl bg-neutral-100 ${
                  index === 0 || index === 5 ? "md:row-span-2" : ""
                }`}
              >
                <img
                  src={image.image}
                  alt={image.alt}
                  className="h-full min-h-48 w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f8f4ef] px-5 py-16 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <img
            src="https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=85"
            alt="Catering trays for a party"
            className="rounded-[2rem] object-cover shadow-xl"
          />
          <div>
            <p className="text-sm font-black uppercase tracking-[0.25em] text-[#f15a24]">
              Catering
            </p>
            <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
              Let us cater your next party or gathering.
            </h2>
            <p className="mt-5 text-base leading-8 text-neutral-700">
              Party trays are available for office lunches, family gatherings,
              potlucks, and special events. Choose the tray size that fits your
              group and send a request online.
            </p>
            <Link
              href="/catering"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-neutral-950 px-7 py-4 text-sm font-black uppercase tracking-[0.12em] text-white transition hover:bg-[#f15a24]"
            >
              Plan catering <Truck size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.25em] text-[#f15a24]">
                Reviews
              </p>
              <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
                What our guests are saying
              </h2>
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {reviews.map((review) => (
              <article
                key={review.name}
                className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
              >
                <div className="flex gap-1 text-[#f15a24]">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} size={18} fill="currentColor" />
                  ))}
                </div>
                <p className="mt-5 leading-7 text-neutral-700">
                  &quot;{review.quote}&quot;
                </p>
                <p className="mt-5 font-black">{review.name}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature}
              className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-orange-100 text-[#f15a24]">
                <Check size={18} />
              </span>
              <p className="font-black">{feature}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-neutral-950 px-5 py-16 text-white md:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.25em] text-orange-300">
              Rewards
            </p>
            <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
              Earn points for free food.
            </h2>
            <p className="mt-5 text-base leading-8 text-neutral-300">
              Join rewards to collect points, get updates, and make your next
              order even better.
            </p>
            <Link
              href="/signin"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#f15a24] px-7 py-4 text-sm font-black uppercase tracking-[0.12em] text-white transition hover:bg-[#d94d1d]"
            >
              Join rewards <Gift size={18} />
            </Link>
          </div>
          <div className="rounded-[2rem] bg-white p-6 text-neutral-950 shadow-xl">
            <div className="rounded-[1.5rem] bg-[#f8f4ef] p-8">
              <Sparkles className="text-[#f15a24]" size={36} />
              <p className="mt-8 text-2xl font-black">
                Scan, order, earn, repeat.
              </p>
              <p className="mt-3 leading-7 text-neutral-700">
                A simple rewards experience for regulars, takeout nights, and
                catering orders.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-[#f15a24]">
            FAQ
          </p>
          <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
            Frequently asked questions
          </h2>

          <div className="mt-8 divide-y divide-neutral-200 rounded-2xl border border-neutral-200 bg-white">
            {faqs.map((faq) => (
              <details key={faq.question} className="group p-6" open>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-black">
                  {faq.question}
                  <ChevronDown
                    size={20}
                    className="shrink-0 transition group-open:rotate-180"
                  />
                </summary>
                <p className="mt-4 leading-7 text-neutral-700">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 md:px-8">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] border border-neutral-200 bg-white shadow-sm lg:grid-cols-[1fr_1fr]">
          <div className="p-8 md:p-12">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-[#f15a24]">
              Our location
            </p>
            <h2 className="mt-3 text-4xl font-black tracking-tight">
              Visit us or order online today.
            </h2>
            <div className="mt-6 space-y-4 text-neutral-700">
              <p className="flex gap-3">
                <MapPin className="mt-1 shrink-0 text-[#f15a24]" size={19} />
                <span>4134 University Ave, San Diego, CA 92105</span>
              </p>
              <p className="flex gap-3">
                <Clock className="mt-1 shrink-0 text-[#f15a24]" size={19} />
                <span>Open daily from 10:30 AM</span>
              </p>
              <p className="flex gap-3">
                <Utensils className="mt-1 shrink-0 text-[#f15a24]" size={19} />
                <span>Lao, Thai, vegan, gluten-free, and catering options.</span>
              </p>
            </div>
          </div>
          <div className="min-h-80 bg-neutral-100">
            <iframe
              title="So Saap map"
              src="https://www.google.com/maps?q=4134%20University%20Ave%20San%20Diego%20CA%2092105&output=embed"
              className="h-full min-h-80 w-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
