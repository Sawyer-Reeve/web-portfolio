export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-4xl px-6 py-20">
      <h2 className="text-3xl font-bold">Education</h2>

      <div className="mt-8 space-y-6">
        <div className="rounded-2xl border border-gray-200 p-6 shadow-sm">
          <div className="flex flex-col justify-between gap-2 md:flex-row">
            <div>
              <h3 className="text-xl font-semibold">
                Bachelor of Science in Computer Science
              </h3>
              <p className="text-gray-700">University of Utah</p>
            </div>

            <p className="text-sm font-medium text-gray-500">
              Expected Graduation: May 2027
            </p>
          </div>

          <div className="mt-5">
            <h4 className="font-semibold">Relevant Coursework</h4>
            <p className="mt-2 text-gray-700">
              Data Structures, Algorithms, Software Engineering, Database Systems,
              Operating Systems, Computer Networks, Web Development, Machine
              Learning, Network Security
            </p>
          </div>

          <div className="mt-5">
            <h4 className="font-semibold">Highlights</h4>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-gray-700">
              <li>
                Focused on software engineering, full-stack development, machine
                learning, and network security.
              </li>
              <li>
                Built projects using Java, Python, C, C++, C#, React, MIPs ASM and SQL.
              </li>
            </ul>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 p-6 shadow-sm">
          <div className="flex flex-col justify-between gap-2 md:flex-row">
            <div>
              <h3 className="text-xl font-semibold">
                Associate of Science in Computer Science
              </h3>
              <p className="text-gray-700">Salt Lake Community College</p>
            </div>

            <p className="text-sm font-medium text-gray-500">
              Completed: 2024
            </p>
          </div>

          <div className="mt-5">
            <h4 className="font-semibold">Certificates</h4>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-gray-700">
              <li>CSIS Software Development Certificate of Proficiency</li>
              <li>CSIS Computer Science Fundamentals Certificate of Proficiency</li>
            </ul>
          </div>

          <div className="mt-5">
            <h4 className="font-semibold">Highlights</h4>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-gray-700">
              <li>
                Completed foundational computer science and software development
                coursework before transferring to the University of Utah.
              </li>
              <li>
                Maintained a strong academic record while preparing for upper-division
                computer science coursework.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}