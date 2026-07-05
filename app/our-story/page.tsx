export default function OurStoryPage() {
  return (
    <main className="min-h-screen bg-white text-neutral-950">
      <div className="mx-auto max-w-7xl px-5 py-10 md:px-8">
        <div className="mb-10 inline-flex items-center gap-3 rounded-3xl bg-neutral-100 px-5 py-3 text-sm font-semibold text-neutral-700 shadow-sm shadow-black/5">
          <span className="rounded-full bg-orange-500 px-3 py-1 text-white">Our Story</span>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <h1 className="text-5xl font-black uppercase tracking-[-0.03em] text-neutral-950 sm:text-6xl">
              Our Story
            </h1>
            <div className="mt-8 space-y-6 text-base leading-8 text-neutral-700 sm:text-lg">
              <p>
                Hello we are “So Saap” our goal is to bring quality authentic food just like you would home cooked. We offer variety of Laos and Thai food just like the street vendors.
              </p>
              <p>
                We use nothing but fresh ingredients and herbs you can taste. We have wide range of gluten free and vegan options to cater your dietary restrictions needs. We offer takeout and delivery.
              </p>
              <p>
                Come by So Saap at 4134 University Avenue, San Diego, CA 92105, and enjoy our delicious Lao and Thai dishes.
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-neutral-200 bg-neutral-100 shadow-xl shadow-black/10">
            <img
              src="https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1200&q=80"
              alt="Our Story Lao and Thai street food"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
