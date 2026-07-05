export default function CateringPage() {
  return (
    <main className="bg-white text-neutral-950">
      <section className="relative overflow-hidden rounded-b-[3rem] bg-black/5">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1800&q=80"
          alt="Catering food spread"
          className="h-[520px] w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/40" />

        <div className="absolute left-1/2 top-1/2 w-[min(95%,1200px)] -translate-x-1/2 -translate-y-1/2 rounded-[2rem] border border-white/20 bg-white/90 p-8 shadow-2xl shadow-black/20 backdrop-blur-md md:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">
            Catering
          </p>
          <h1 className="mt-4 text-4xl font-black tracking-[-0.04em] text-neutral-950 sm:text-5xl">
            Let us cater your next party or gathering.
          </h1>
          <div className="mt-6 grid gap-4 rounded-3xl bg-neutral-950/5 p-6 text-neutral-700 shadow-sm shadow-black/5 sm:grid-cols-[1fr_1fr]">
            <div className="space-y-3 text-sm leading-7">
              <p>We offer same day party tray options given 2 hours in advance.</p>
              <p>24hr–48hr in advance for larger party trays.</p>
            </div>
            <div className="space-y-2 rounded-3xl bg-white/80 p-4 text-sm text-neutral-900 shadow-inner shadow-black/5">
              <p className="font-semibold">We have 4 tray sizes to fit any party size.</p>
              <p>Small</p>
              <p>1/2 large</p>
              <p>Large</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3 text-sm font-semibold uppercase tracking-[0.35em] text-neutral-500">
              <span>Party Trays Menu</span>
              <span className="rounded-full border border-neutral-200 bg-neutral-100 px-3 py-1 text-xs text-neutral-600">
                Same day available
              </span>
            </div>
            <p className="max-w-2xl text-base leading-7 text-neutral-600">
              Same day available (Subject to availability) 2 HOURS in advance notice. Please read below for more information on prices and contact.
            </p>
            <div className="overflow-hidden rounded-[2rem] border border-neutral-200 bg-neutral-50 shadow-xl shadow-black/5">
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80"
                alt="Party trays menu"
                className="w-full object-cover"
              />
            </div>
          </div>

          <div className="rounded-[2rem] border border-neutral-200 bg-neutral-50 p-6 shadow-xl shadow-black/5">
            <div className="flex items-center justify-between gap-4 border-b border-neutral-200 pb-4">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">Catering</p>
                <h2 className="mt-3 text-2xl font-black text-neutral-950">Send a catering request</h2>
              </div>
              <div className="rounded-3xl bg-red-600 px-4 py-2 text-sm font-semibold text-white">
                (619) 539-7635
              </div>
            </div>

            <form className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="space-y-2 text-sm font-semibold text-neutral-700">
                  Name
                  <input
                    type="text"
                    placeholder="Name"
                    className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
                  />
                </label>
                <label className="space-y-2 text-sm font-semibold text-neutral-700">
                  Email
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
                  />
                </label>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="space-y-2 text-sm font-semibold text-neutral-700">
                  Phone
                  <input
                    type="tel"
                    placeholder="Phone"
                    className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
                  />
                </label>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="space-y-2 text-sm font-semibold text-neutral-700">
                    Date
                    <input
                      type="date"
                      className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
                    />
                  </label>
                  <label className="space-y-2 text-sm font-semibold text-neutral-700">
                    Time
                    <input
                      type="time"
                      className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
                    />
                  </label>
                </div>
              </div>

              <label className="space-y-2 text-sm font-semibold text-neutral-700">
                Number of people you are catering for
                <select className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-200">
                  <option>1-9</option>
                  <option>10-19</option>
                  <option>20-29</option>
                  <option>30+</option>
                </select>
              </label>

              <label className="space-y-2 text-sm font-semibold text-neutral-700">
                Delivery or pickup?
                <select className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-200">
                  <option>Delivery</option>
                  <option>Pickup</option>
                </select>
              </label>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="space-y-2 text-sm font-semibold text-neutral-700">
                  Street Address
                  <input
                    type="text"
                    placeholder="Street Address"
                    className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
                  />
                </label>
                <label className="space-y-2 text-sm font-semibold text-neutral-700">
                  Unit (optional)
                  <input
                    type="text"
                    placeholder="Unit (optional)"
                    className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
                  />
                </label>
              </div>

              <div className="grid gap-5 sm:grid-cols-3">
                <label className="space-y-2 text-sm font-semibold text-neutral-700">
                  City
                  <input
                    type="text"
                    placeholder="City"
                    className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
                  />
                </label>
                <label className="space-y-2 text-sm font-semibold text-neutral-700">
                  State
                  <input
                    type="text"
                    placeholder="State"
                    className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
                  />
                </label>
                <label className="space-y-2 text-sm font-semibold text-neutral-700">
                  Zip Code
                  <input
                    type="text"
                    placeholder="Zip Code"
                    className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
                  />
                </label>
              </div>

              <label className="space-y-2 text-sm font-semibold text-neutral-700">
                What would you like to order?
                <textarea
                  rows={4}
                  placeholder="Enter your catering request"
                  className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
                />
              </label>

              <label className="space-y-2 text-sm font-semibold text-neutral-700">
                Dietary restrictions or allergies
                <textarea
                  rows={3}
                  placeholder="Dietary restrictions or allergies"
                  className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
                />
              </label>

              <label className="space-y-2 text-sm font-semibold text-neutral-700">
                Additional details or special instructions
                <textarea
                  rows={3}
                  placeholder="Additional details or special instructions"
                  className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
                />
              </label>

              <button
                type="submit"
                className="w-full rounded-2xl bg-red-600 px-6 py-4 text-sm font-black uppercase tracking-[0.2em] text-white transition hover:bg-red-500"
              >
                Send catering request
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
