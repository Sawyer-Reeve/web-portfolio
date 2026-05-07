export default function Hero() {
  return (
    <section className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center px-6 py-20">
      <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
        Computer Science Student
      </p>

      <h1 className="mt-4 text-5xl font-bold tracking-tight">
        Hi, I’m Your Name.
      </h1>

      <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-700">
        I’m a computer science student interested in software engineering,
        full-stack development, and building useful tools that solve real
        problems.
      </p>

      <div className="mt-8 flex flex-wrap gap-4">
        <a
          href="#projects"
          className="rounded-lg bg-black px-5 py-3 text-white"
        >
          View Projects
        </a>

        <a
          href="#contact"
          className="rounded-lg border border-gray-300 px-5 py-3"
        >
          Contact Me
        </a>

        <a
          href="https://github.com/your-username"
          target="_blank"
          rel="noreferrer"
          className="rounded-lg border border-gray-300 px-5 py-3"
        >
          GitHub
        </a>
      </div>
    </section>
  );
}