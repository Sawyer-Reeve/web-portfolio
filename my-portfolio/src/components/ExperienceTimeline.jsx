import { experience } from "../data/experience";

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="mx-auto max-w-4xl px-6 py-20">
      <h2 className="text-3xl font-bold">Work Experience</h2>

      <div className="mt-10 space-y-10 border-l border-gray-300 pl-6">
        {experience.map((item, index) => (
          <article key={index} className="relative">
            <div className="absolute -left-[33px] top-1 h-4 w-4 rounded-full bg-black" />

            <p className="text-sm font-medium text-gray-500">{item.dates}</p>
            <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
            <p className="text-gray-700">{item.organization}</p>

            <ul className="mt-4 list-disc space-y-2 pl-5 text-gray-700">
              {item.bullets.map((bullet, bulletIndex) => (
                <li key={bulletIndex}>{bullet}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}