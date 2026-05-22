import { Mail, MailCheck, Send } from "lucide-react";

const HomeNewsletter = () => {
  return (
    <section className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 my-12 bg-white rounded-2xl flex flex-col items-center gap-12 border border-app-border shadow-sm text-center">
      <div className="absolute left-6 top-8 inline-flex items-center gap-x-2 rounded-full bg-app-orange/10 px-3 py-1 text-sm font-medium text-app-orange sm:left-8 lg:left-12">
        <MailCheck className="size-4" />
        Fresh updates
      </div>

      <div className="max-w-2xl">
        <h3 className="mt-12 text-3xl font-semibold text-app-text">
          Subscribe to our Newsletter
        </h3>
        <p className="mt-3 text-app-text-light w-4/5 mx-auto">
          Get weekly updates on fresh produce, seasonal offers, and exclusive
          discounts delivered to your inbox with automated workflows powered by
          Inngest and Resend.
        </p>
      </div>

      <form className="w-full max-w-3xl">
        <div className="flex flex-col gap-6 p-2 sm:flex-row sm:items-center">
          <div className="group flex flex-1 items-center gap-x-3 rounded-full bg-white px-4 py-3 ring-2 ring-app-orange/20 focus-within:ring-4 focus-within:ring-app-orange/40 transition ">
            <Mail className="size-5 shrink-0 text-app-text-light group-focus-within:text-app-orange/40" />
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-transparent text-app-text placeholder:text-app-text-light group-focus-within:placeholder:text-app-orange/40"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-x-2 rounded-4xl bg-app-green px-6 py-3 font-semibold text-white hover:bg-app-green-light"
          >
            Subscribe
            <Send className="size-4" />
          </button>
        </div>
      </form>
    </section>
  );
};

export default HomeNewsletter;
