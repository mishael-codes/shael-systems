import {
  ArrowRight,
  CalendarDays,
  Code2,
  LayoutTemplate,
  ShoppingCart,
} from "lucide-react";
import { Link } from "react-router-dom";
import { SITE_TAGLINE } from "../site";

const services = [
  {
    icon: LayoutTemplate,
    title: "Landing pages",
    description:
      "Focused pages that make your offer clear and turn attention into enquiries.",
  },
  {
    icon: CalendarDays,
    title: "Booking and appointment sites",
    description:
      "Simple customer journeys that make discovering your services and booking easier.",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce websites",
    description:
      "Credible storefronts that help customers browse, trust, and complete their orders.",
  },
  {
    icon: Code2,
    title: "Custom web development",
    description:
      "Dashboards, portals, and web applications built around the way your business works.",
  },
];

export function About() {
  return (
    <article className="bg-white">
      <section className="border-b border-blue-100 bg-slate-50 px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
            About Shael Systems
          </p>
          <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-6xl">
            Digital products with a job to do.
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-600">
            {SITE_TAGLINE} We combine thoughtful strategy, clear design, and
            dependable development to help ambitious businesses move forward
            with confidence.
          </p>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              Why we exist
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Your website should make growth easier.
            </h2>
          </div>
          <div className="space-y-6 text-lg leading-8 text-slate-600">
            <p>
              Shael Systems helps service businesses and growing teams turn
              their ideas into useful digital experiences. We focus on the
              details that matter: a clear message, a confident customer
              journey, and technology that supports the next stage of growth.
            </p>
            <p>
              From a focused landing page to a custom web application, every
              project is shaped around your goals, your customers, and the
              actions your business needs people to take.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-blue-50 px-6 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          <div className="border border-blue-100 bg-white p-8 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              Our mission
            </p>
            <h2 className="mt-4 text-2xl font-semibold text-slate-950 sm:text-3xl">
              Make better digital experiences accessible to growing businesses.
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              We do this by combining practical strategy, conversion-focused
              design, and reliable technology into digital products that create
              real momentum.
            </p>
          </div>
          <div className="border border-blue-100 bg-white p-8 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              Our vision
            </p>
            <h2 className="mt-4 text-2xl font-semibold text-slate-950 sm:text-3xl">
              A web where every ambitious business can show up with clarity.
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              We envision a future where useful, trustworthy digital
              experiences help more businesses earn attention, serve customers,
              and grow sustainably.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              What we build
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              The right digital foundation for your next move.
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {services.map(({ icon: Icon, title, description }) => (
              <div key={title} className="border border-slate-200 p-7">
                <Icon className="h-8 w-8 text-blue-600" />
                <h3 className="mt-6 text-xl font-semibold text-slate-950">
                  {title}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">{description}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              to="/#contact"
              className="inline-flex items-center gap-2 font-semibold text-blue-700 hover:text-blue-900"
            >
              Start a conversation <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
