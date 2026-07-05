const amounts = ["$25", "$50", "$75", "$100"];

export default function GiftCardsPage() {
  return (
    <main className="bg-white text-neutral-950">
      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-[#f8f4ef] lg:grid-cols-2">
          <div className="p-8 md:p-12">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-[#f15a24]">
              Gift Cards
            </p>
            <h1 className="mt-3 text-5xl font-black tracking-tight md:text-6xl">
              Give the gift of good food.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-neutral-700">
              Treat friends, family, or your team to Lao and Thai favorites,
              crispy snacks, noodles, curries, and sweet bites.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {amounts.map((amount) => (
                <button
                  key={amount}
                  className="rounded-2xl border border-neutral-300 bg-white px-5 py-5 text-xl font-black shadow-sm transition hover:border-[#f15a24] hover:text-[#f15a24]"
                >
                  {amount}
                </button>
              ))}
            </div>

            <button className="mt-8 rounded-xl bg-[#f15a24] px-7 py-4 text-sm font-black uppercase tracking-[0.12em] text-white transition hover:bg-[#d94d1d]">
              Buy gift card
            </button>
          </div>

          <img
            src="https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=1200&q=85"
            alt="Gift card meal spread"
            className="h-full min-h-96 w-full object-cover"
          />
        </div>
      </section>
    </main>
  );
}
