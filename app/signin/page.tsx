export default function SignInPage() {
  return (
    <main className="bg-[#f8f4ef] px-5 py-16 text-neutral-950 md:px-8">
      <section className="mx-auto grid min-h-[620px] max-w-6xl overflow-hidden rounded-[2rem] bg-white shadow-xl lg:grid-cols-[0.9fr_1.1fr]">
        <div className="p-8 md:p-12">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-[#f15a24]">
            Sign in
          </p>
          <h1 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
            Welcome back.
          </h1>
          <p className="mt-4 leading-7 text-neutral-700">
            Sign in to view orders, save favorites, and earn rewards.
          </p>

          <form className="mt-8 space-y-5">
            <label className="block text-sm font-bold">
              Email
              <input
                type="email"
                placeholder="you@example.com"
                className="mt-2 w-full rounded-xl border border-neutral-300 px-4 py-3 outline-none focus:border-[#f15a24]"
              />
            </label>
            <label className="block text-sm font-bold">
              Password
              <input
                type="password"
                placeholder="Password"
                className="mt-2 w-full rounded-xl border border-neutral-300 px-4 py-3 outline-none focus:border-[#f15a24]"
              />
            </label>
            <button
              type="submit"
              className="w-full rounded-xl bg-[#f15a24] px-7 py-4 text-sm font-black uppercase tracking-[0.12em] text-white hover:bg-[#d94d1d]"
            >
              Sign in
            </button>
          </form>
        </div>

        <div className="relative hidden bg-neutral-950 p-10 text-white lg:block">
          <img
            src="https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=1200&q=85"
            alt="Stir fry noodles"
            className="absolute inset-0 h-full w-full object-cover opacity-55"
          />
          <div className="relative z-10 flex h-full flex-col justify-end">
            <div className="rounded-[2rem] bg-white/95 p-7 text-neutral-950 backdrop-blur">
              <p className="text-sm font-black uppercase tracking-[0.25em] text-[#f15a24]">
                Rewards
              </p>
              <h2 className="mt-3 text-3xl font-black">
                Earn points for free food.
              </h2>
              <p className="mt-3 leading-7 text-neutral-700">
                Save time, collect points, and keep your favorite orders close.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
