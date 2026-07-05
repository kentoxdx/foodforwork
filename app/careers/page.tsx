const jobs = [
  "Line Cook",
  "Prep Cook",
  "Cashier",
  "Server",
  "Dishwasher",
  "Catering Assistant",
];

export default function CareersPage() {
  return (
    <main className="bg-white text-neutral-950">
      <section className="bg-[#f8f4ef] px-5 py-16 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.25em] text-[#f15a24]">
              We&apos;re Hiring
            </p>
            <h1 className="mt-3 text-5xl font-black tracking-tight md:text-6xl">
              Join the So Saap team.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-neutral-700">
              Work with a fast, friendly kitchen serving Lao and Thai comfort
              food for dine-in, pickup, delivery, and catering.
            </p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=85"
            alt="Restaurant kitchen team preparing food"
            className="rounded-[2rem] object-cover shadow-xl"
          />
        </div>
      </section>

      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <h2 className="text-3xl font-black tracking-tight">
              Open roles
            </h2>
            <div className="mt-6 grid gap-3">
              {jobs.map((job) => (
                <div
                  key={job}
                  className="rounded-2xl border border-neutral-200 bg-white p-5 font-bold shadow-sm"
                >
                  {job}
                </div>
              ))}
            </div>
          </div>

          <form className="rounded-[2rem] border border-neutral-200 bg-white p-6 shadow-sm md:p-8">
            <h2 className="text-3xl font-black tracking-tight">
              Apply today
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <input
                placeholder="Name"
                className="rounded-xl border border-neutral-300 px-4 py-3 outline-none focus:border-[#f15a24]"
              />
              <input
                placeholder="Email"
                type="email"
                className="rounded-xl border border-neutral-300 px-4 py-3 outline-none focus:border-[#f15a24]"
              />
              <input
                placeholder="Phone"
                className="rounded-xl border border-neutral-300 px-4 py-3 outline-none focus:border-[#f15a24]"
              />
              <select className="rounded-xl border border-neutral-300 px-4 py-3 outline-none focus:border-[#f15a24]">
                {jobs.map((job) => (
                  <option key={job}>{job}</option>
                ))}
              </select>
            </div>
            <textarea
              rows={5}
              placeholder="Tell us about your experience"
              className="mt-5 w-full rounded-xl border border-neutral-300 px-4 py-3 outline-none focus:border-[#f15a24]"
            />
            <button
              type="submit"
              className="mt-5 rounded-xl bg-[#f15a24] px-7 py-4 text-sm font-black uppercase tracking-[0.12em] text-white hover:bg-[#d94d1d]"
            >
              Send application
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
