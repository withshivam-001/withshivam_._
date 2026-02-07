"use client";

export default function RightSidebarLayout() {
  const sections = [
    { id: "home", label: "Home" },
    { id: "services", label: "Services" },
    { id: "projects", label: "Projects" },
    { id: "testimonials", label: "Testimonials" },
    { id: "about", label: "About Me" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* MAIN CONTENT */}
      <main className="w-full pr-64 overflow-y-auto">
        {/* HERO */}
        <section id="home" className="px-12 py-20">
          <h1 className="text-4xl font-bold mb-2">
            Hey there, I’m Omar
          </h1>
          <h2 className="text-2xl text-gray-600 mb-4">
            UX Researcher & Product Designer
          </h2>
          <p className="max-w-xl text-gray-500">
            I design user-centered digital experiences that are simple,
            functional, and meaningful.
          </p>
        </section>

        {/* SERVICES */}
        <section id="services" className="px-12 py-20">
          <h2 className="text-2xl font-semibold mb-8">Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "Product Design & UI/UX",
              "Strategy & Direction",
              "Motion Graphics & Animation",
              "Wireframes & Prototypes",
            ].map((item) => (
              <div
                key={item}
                className="rounded-xl bg-gray-200 p-6 text-gray-700"
              >
                {item}
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="px-12 py-20">
          <h2 className="text-2xl font-semibold mb-8">
            Projects & Work
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-40 rounded-xl bg-white border flex items-center justify-center text-gray-400"
              >
                Project {i + 1}
              </div>
            ))}
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section id="testimonials" className="px-12 py-20">
          <h2 className="text-2xl font-semibold mb-8">
            Testimonials
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="rounded-xl bg-gray-200 p-6 text-gray-600"
              >
                “Great designer, very professional and easy to work with.”
              </div>
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="px-12 py-20">
          <h2 className="text-2xl font-semibold mb-4">
            About Me
          </h2>
          <p className="max-w-xl text-gray-500">
            UX Researcher & Product Designer from Manhattan, New York.
            I focus on clarity, usability, and meaningful experiences.
          </p>
        </section>

        {/* CONTACT */}
        <section id="contact" className="px-12 py-20">
          <h2 className="text-2xl font-semibold mb-4">
            Let’s Talk
          </h2>
          <p className="text-gray-500">hello@example.com</p>
        </section>
      </main>

      {/* FIXED RIGHT SIDEBAR */}
      <aside className="fixed right-0 top-0 h-screen w-56 bg-white border-l flex items-center">
        <nav className="flex flex-col gap-6 px-6">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="text-gray-500 hover:text-black transition"
            >
              {section.label}
            </a>
          ))}
        </nav>
      </aside>
    </div>
  );
}
