export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-4xl px-6 py-20">
      <h2 className="text-3xl font-bold">Contact</h2>

      <p className="mt-4 max-w-2xl text-gray-700">
        I’m interested in internships, new graduate software engineering roles,
        and project opportunities. Feel free to reach out.
      </p>

      <form className="mt-8 max-w-xl space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Your name"
          className="w-full rounded-lg border border-gray-300 p-3"
        />

        <input
          type="email"
          name="email"
          placeholder="Your email"
          className="w-full rounded-lg border border-gray-300 p-3"
        />

        <textarea
          name="message"
          placeholder="Your message"
          className="h-32 w-full rounded-lg border border-gray-300 p-3"
        />

        <button
          type="submit"
          className="rounded-lg bg-black px-5 py-3 text-white"
        >
          Send Message
        </button>
      </form>

      <p className="mt-4 text-sm text-gray-500">
        The form layout is ready, but it will need a form service before it can
        actually send messages.
      </p>
    </section>
  );
}