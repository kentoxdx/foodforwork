import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Clock,
  MapPin,
  Moon,
  Plus,
  Search,
} from "lucide-react";

const categories = [
  "Discounts",
  "Most ordered",
  "Appetizers",
  "Soup cup",
  "Salads",
  "Papaya and Platter",
  "Noodle soups",
  "Entree serve with jasmine rice",
  "Fried noodles & rice",
  "Grandma's specialty",
  "Laotian favorites",
  "Chef special",
  "Vegan Appetizer",
  "Vegan fried noodle / fried rice",
  "Vegan stir fry dishes",
  "Vegan curries",
];

const mostOrdered = [
  {
    name: "Pad Thai",
    price: "$15.00+",
    image:
      "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Drunken Noodle",
    price: "$15.00+",
    image:
      "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Pad See Ew",
    price: "$14.99+",
    image:
      "https://images.unsplash.com/photo-1569058242567-93de6f36f8eb?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Papaya Salad",
    price: "$14.88",
    image:
      "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Sweet Rice Mango",
    price: "$11.95",
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=700&q=80",
  },
];

const appetizers = [
  {
    name: "Crispy Spring Rolls",
    description: "Golden fried rolls with sweet chili dipping sauce.",
    price: "$9.95",
  },
  {
    name: "Chicken Satay",
    description: "Grilled marinated chicken skewers with peanut sauce.",
    price: "$12.50",
  },
  {
    name: "Lao Sausage",
    description: "House sausage with ginger, herbs, and fresh vegetables.",
    price: "$13.95",
  },
];

export default function MenuPage() {
  return (
    <section className="min-h-screen bg-white text-neutral-950">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-8 md:grid-cols-[260px_1fr] md:px-8">
        <aside className="hidden md:block">
          <div className="sticky top-28">
            <div className="relative mb-3">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500"
              />
              <input
                type="search"
                placeholder="Search menu"
                className="h-11 w-full rounded-lg border border-neutral-300 bg-white pl-11 pr-4 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
              />
            </div>

            <nav className="max-h-[calc(100vh-190px)] overflow-y-auto pr-2">
              {categories.map((category, index) => (
                <a
                  key={category}
                  href={index === 0 ? "#discounts" : "#most-ordered"}
                  className={`block rounded-lg px-3 py-3 text-sm font-medium transition ${
                    index === 0
                      ? "bg-neutral-950 text-white"
                      : "text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950"
                  }`}
                >
                  {category}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        <div>
          <div className="mb-7 flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
            <div>
              <h1 className="text-2xl font-black tracking-tight">
                Sizzle Street Food Menu
              </h1>

              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-neutral-700">
                <span className="inline-flex items-center gap-1">
                  <MapPin size={16} fill="currentColor" />
                  88 Neon Market Road, Bangkok
                </span>

                <span className="inline-flex items-center gap-1">
                  <Moon size={16} fill="currentColor" />
                  <span className="underline underline-offset-2">
                    Opens 10:30 AM
                  </span>
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <div className="inline-flex rounded-full bg-neutral-100 p-1">
                  <button className="rounded-full bg-white px-5 py-2 text-sm font-semibold shadow-sm">
                    Pickup
                  </button>
                  <button className="rounded-full px-5 py-2 text-sm font-semibold text-neutral-500">
                    Delivery
                  </button>
                </div>

                <button className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-semibold shadow-sm">
                  <Clock size={16} />
                  Pickup time...
                  <ChevronDown size={16} />
                </button>
              </div>
            </div>

            <div className="md:hidden">
              <div className="relative">
                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500"
                />
                <input
                  type="search"
                  placeholder="Search menu"
                  className="h-11 w-full rounded-lg border border-neutral-300 bg-white pl-11 pr-4 text-sm outline-none focus:border-orange-500"
                />
              </div>
            </div>
          </div>

          <section id="discounts" className="mb-9">
            <h2 className="text-xl font-black">Discounts</h2>

            <div className="mt-4 flex max-w-sm items-center justify-between rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
              <div>
                <h3 className="font-black">5OFFLATE</h3>
                <p className="mt-2 text-sm leading-6 text-neutral-700">
                  Take $5 off late night hours more room to eat 😋
                </p>
              </div>

              <button
                aria-label="Add discount"
                className="ml-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-neutral-300 bg-white shadow-sm transition hover:border-orange-500 hover:bg-orange-500 hover:text-white"
              >
                <Plus size={22} />
              </button>
            </div>
          </section>

          <section id="most-ordered" className="mb-12">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-black">Most ordered</h2>

              <div className="hidden gap-2 md:flex">
                <button
                  aria-label="Previous"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-neutral-100 text-neutral-600"
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  aria-label="Next"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-950"
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-2">
              {mostOrdered.map((item) => (
                <article key={item.name} className="w-52 shrink-0">
                  <div className="relative aspect-square overflow-hidden rounded-xl bg-neutral-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />

                    <button
                      aria-label={`Add ${item.name}`}
                      className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-neutral-950 shadow-lg transition hover:bg-orange-500 hover:text-white"
                    >
                      <Plus size={23} />
                    </button>
                  </div>

                  <h3 className="mt-4 font-bold">{item.name}</h3>
                  <p className="mt-1 font-semibold">{item.price}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-black">Appetizers</h2>

            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              {appetizers.map((item) => (
                <article
                  key={item.name}
                  className="flex items-center justify-between gap-5 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm"
                >
                  <div>
                    <h3 className="font-black">{item.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-neutral-600">
                      {item.description}
                    </p>
                    <p className="mt-3 font-bold">{item.price}</p>
                  </div>

                  <button
                    aria-label={`Add ${item.name}`}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-neutral-300 bg-white shadow-sm transition hover:border-orange-500 hover:bg-orange-500 hover:text-white"
                  >
                    <Plus size={22} />
                  </button>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}