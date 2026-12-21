import { LuArrowLeft, LuClapperboard, LuPlay } from "react-icons/lu";
import { Link } from "react-router";

const NotFoundPage = () => {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-(--bg) px-5 py-12 text-(--foreground)">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 size-[min(90vw,48rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--primary)/10 blur-3xl"
      />

      <section className="relative z-10 flex w-full max-w-3xl flex-col items-center text-center">
        <div className="relative mb-9 flex h-56 w-full max-w-md items-center justify-center sm:h-64">
          <div
            aria-hidden="true"
            className="absolute inset-x-8 top-1/2 h-px -translate-y-1/2 bg-linear-to-r from-transparent via-(--primary)/60 to-transparent"
          />
          <div className="relative flex aspect-video w-[min(75vw,22rem)] items-center justify-center rounded-3xl border border-white/15 bg-(--surface) shadow-2xl shadow-black/50 ring-1 ring-white/5">
            <div className="absolute inset-2 rounded-2xl border border-white/5" />
            <div className="absolute -top-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-(--bg) px-4 py-2 text-(--muted) shadow-lg">
              <LuClapperboard aria-hidden="true" size={18} />
              <span className="whitespace-nowrap text-xs font-semibold uppercase tracking-[0.2em]">
                Out of frame
              </span>
            </div>
            <span className="select-none text-7xl font-black tracking-tighter text-white/10 sm:text-8xl">
              404
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute flex size-14 items-center justify-center rounded-full bg-(--primary) text-white shadow-lg shadow-(--primary)/30"
            >
              <LuPlay className="ml-1" size={25} fill="currentColor" />
            </span>
            <span className="absolute -bottom-3 right-6 rounded-full border border-white/10 bg-(--bg) px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-(--muted)">
              No signal
            </span>
          </div>
          <span
            aria-hidden="true"
            className="absolute left-2 top-8 size-2 rounded-full bg-(--primary) shadow-[0_0_18px_var(--primary)]"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-8 right-4 size-1.5 rounded-full bg-white/40"
          />
        </div>

        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-(--primary)">
          404 · Scene missing
        </p>
        <h1 className="text-2xl leading-tight font-bold tracking-tight sm:text-5xl">
          This title isn’t streaming.
        </h1>
        <p className="mt-4 max-w-md text-sm leading-6 text-(--muted) sm:text-base">
          Looks like this page got cut from the final edit. Let’s get you back to
          something worth watching.
        </p>

        <Link
          to="/home"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-(--primary) px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-(--primary)/20 transition hover:-translate-y-0.5 hover:bg-(--primary-hover) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--primary)"
        >
          <LuArrowLeft aria-hidden="true" size={17} />
          Back to Watchly
        </Link>
        <p className="mt-5 text-xs text-(--muted)">
          <span className="mr-1" aria-hidden="true">▶</span>
          Your next watch is just one click away
        </p>
      </section>
    </main>
  );
};

export default NotFoundPage;
