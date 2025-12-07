// app/page.tsx

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f3f3f3] text-black">
      {/* Global wrapper */}
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 pb-16 pt-6 md:px-8 lg:px-10">
        {/* Top bar (logo + menu) */}
        <header className="mb-12 flex items-center justify-between">
          {/* Logo pill */}
          <a
            href="#hero"
            className="inline-flex items-center rounded-full bg-white px-5 py-2 text-sm font-medium shadow-sm"
          >
            Bayzah
          </a>

          {/* Desktop nav */}
          <nav className="hidden gap-6 text-xs font-medium text-gray-600 md:flex">
            <a href="#work" className="hover:text-black">
              Work
            </a>
            <a href="#projects" className="hover:text-black">
              Case Studies
            </a>
            <a href="#process" className="hover:text-black">
              Process
            </a>
            <a href="#faq" className="hover:text-black">
              FAQ
            </a>
            <a href="#about" className="hover:text-black">
              About
            </a>
            <a href="#team" className="hover:text-black">
              Team
            </a>
            <a href="#contact" className="hover:text-black">
              Contact
            </a>
          </nav>

          {/* Mobile menu icon (no functionality yet) */}
          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm md:hidden">
            <span className="sr-only">Open menu</span>
            <div className="space-y-1">
              <span className="block h-[2px] w-4 rounded-full bg-gray-900" />
              <span className="block h-[2px] w-3 rounded-full bg-gray-900" />
            </div>
          </button>
        </header>

        {/* HERO -------------------------------------------------------------- */}
        <section
          id="hero"
          className="relative flex min-h-[70vh] flex-1 items-center justify-center"
        >
          {/* Subtle streak background */}
          <div className="pointer-events-none absolute inset-0 -z-10 opacity-70">
            <div className="h-full w-full bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.7),_transparent_60%),repeating-linear-gradient(135deg,_rgba(255,255,255,0.35)_0,_rgba(255,255,255,0.35)_1px,transparent_1px,transparent_22px)]" />
          </div>

          <div className="flex flex-col items-center gap-10 text-center">
            {/* Booking pill */}
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs shadow-lg">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              <span className="font-medium">
                Bookings open —{" "}
                <span className="font-semibold">team@bayzah.in</span>
              </span>
            </div>

            {/* Main heading */}
            <div className="space-y-3">
              {/* Line 1 */}
              <div className="text-[clamp(2.8rem,5vw,4.2rem)] font-semibold leading-tight">
                <span className="inline-block align-middle">Unlimited</span>

                {/* GIF 1 placeholder */}
                <span
                  className="
                    mx-3 inline-flex h-16 w-32
                    items-center justify-center
                    rounded-3xl bg-black/90
                    text-xs text-white shadow-lg
                    align-middle
                  "
                >
                  GIF 1
                </span>

                <span className="inline-block align-middle text-gray-600">
                  Design
                </span>
              </div>

              {/* Line 2 */}
              <div className="text-[clamp(2.4rem,4.5vw,3.6rem)] font-semibold leading-tight">
                <span className="inline-block align-middle text-gray-500">
                  for
                </span>

                {/* GIF 2 placeholder */}
                <span
                  className="
                    mx-3 inline-flex h-16 w-32
                    items-center justify-center
                    rounded-3xl bg-black/90
                    text-xs text-white shadow-lg
                    align-middle
                  "
                >
                  GIF 2
                </span>

                <span className="inline-block align-middle">
                  Solid Startups
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="max-w-xl text-center text-sm text-gray-600">
              We help startups and brands create beautiful, functional products —
              fast and hassle-free.
            </p>

            {/* CTA + trust row */}
            <div className="mt-4 flex flex-col items-center gap-4">
              <a
                href="#contact"
                className="
                  relative inline-flex items-center gap-3
                  rounded-full bg-black px-8 py-4
                  text-sm font-medium text-white
                  shadow-[0_18px_40px_rgba(0,0,0,0.35)]
                "
              >
                <span>Choose your plan</span>
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/10">
                  →
                </span>
              </a>

              <div className="flex items-center gap-3 text-xs text-gray-500">
                <div className="flex -space-x-2">
                  <div className="h-8 w-8 rounded-full border border-white bg-gray-400" />
                  <div className="h-8 w-8 rounded-full border border-white bg-gray-500" />
                  <div className="h-8 w-8 rounded-full border border-white bg-gray-600" />
                  <div className="h-8 w-8 rounded-full border border-white bg-gray-700" />
                </div>
                <span>Trusted by founders</span>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES / HELLO -------------------------------------------------- */}
        <section
          id="services"
          className="mt-32 rounded-[2.5rem] bg-[#f1f1f1] px-6 py-16 sm:px-10 lg:px-16"
        >
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>Hello!</Eyebrow>
            <h2 className="text-[clamp(1.9rem,3vw,2.2rem)] font-semibold leading-snug">
              We help startups and enterprises establish an emotional connection
              between their products{" "}
              <span className="text-gray-500">and happy, engaged customers.</span>
            </h2>
          </div>

          {/* Pills */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-xs">
            <ServicePill label="Design systems" />
            <ServicePill label="UI/UX" />
            <ServicePill label="Research" />
            <ServicePill label="Animation" />
            <ServicePill label="Prototyping" />
            <ServicePill label="Strategy" />
          </div>
        </section>

        {/* RECENT WORK GRID (dark) ------------------------------------------ */}
        <section id="work" className="mt-32">
          <div className="relative rounded-[2.5rem] bg-[#151515] px-4 py-10 sm:px-8 sm:py-16">
            <div className="grid gap-6 md:grid-cols-2">
              <WorkCard />
              <WorkCard />
              <WorkCard />
              <WorkCard />
            </div>

            {/* Center floating “See recent work” circle */}
            <a
              href="#projects"
              className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 flex-col items-center md:flex"
            >
              <div className="mb-3 inline-flex items-center rounded-full bg-black px-4 py-1 text-xs text-white shadow-lg">
                See recent work
              </div>
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-white shadow-2xl">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-black text-xl text-white">
                  🗂
                </div>
              </div>
            </a>
          </div>
        </section>

        {/* CASE STUDIES / OUR PROJECTS -------------------------------------- */}
        <section id="projects" className="mt-32 rounded-[2.5rem] bg-[#e5e5e5] px-6 py-16 sm:px-10 lg:px-16">
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>Our Projects</Eyebrow>
            <h2 className="text-[clamp(2rem,3vw,2.5rem)] font-semibold leading-tight">
              Recent Case Studies
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <CaseStudyCard
              title="Strida"
              subtitle="A bold portfolio experience with dynamic sidebar navigation."
              tags={["portfolio", "sidebar"]}
            />
            <CaseStudyCard
              title="Bravo"
              subtitle="Ultimate design partner site for winning startups & brands."
              tags={["UI/UX", "App"]}
            />
            <CaseStudyCard
              title="Nitro"
              subtitle="High-contrast landing page focused on crisp, punchy visuals."
              tags={["Design System", "Web"]}
            />
            <CaseStudyCard
              title="Fargo"
              subtitle="AI-powered integration suite with a cinematic dashboard."
              tags={["SaaS", "Web"]}
            />
          </div>
        </section>

        {/* PROCESS + TESTIMONIALS ------------------------------------------- */}
        <section
          id="process"
          className="mt-32 rounded-[2.5rem] bg-[#e5e5e5] px-4 py-16 sm:px-10 lg:px-16"
        >
          {/* Title */}
          <div className="mx-auto max-w-xl text-center">
            <h2 className="text-[clamp(2rem,3vw,2.5rem)] font-semibold leading-tight">
              Here&apos;s how it works
            </h2>
          </div>

          {/* Steps row */}
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            <ProcessStepCard
              step="1"
              title="Subscribe"
              description="Choose a plan and request as many designs as you need."
              offset="left"
            />
            <ProcessStepCard
              step="2"
              title="Request"
              description="Share your product ideas, flows, and priorities in your queue."
              offset="center"
            />
            <ProcessStepCard
              step="3"
              title="Get your designs"
              description="Receive polished designs, revisions, and assets ready to ship."
              offset="right"
            />
          </div>

          {/* Divider spacing */}
          <div className="mt-16 border-t border-gray-300/70 pt-16">
            {/* Testimonials like Hanzo (2 columns) */}
            <div className="grid gap-12 md:grid-cols-2">
              <Testimonial
                quote="Working with Bayzah was a game-changer. They instantly understood our vision and translated it into a sleek, intuitive product. The process felt effortless, and the results exceeded our expectations."
                name="Sophie Lemaire"
                role="Product Lead at Loomi"
              />
              <Testimonial
                quote="Bayzah brings clarity to chaos. Their design work is not only beautiful but deeply strategic. They helped us rebrand from the ground up, and our audience response has been incredible."
                name="Milan Bakker"
                role="Founder of Drifted Studio"
              />
            </div>
          </div>
        </section>

        {/* FAQ SECTION ------------------------------------------------------- */}
        <section
          id="faq"
          className="mt-32 rounded-[2.5rem] bg-[#e5e5e5] px-4 py-16 sm:px-10 lg:px-16"
        >
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="text-[clamp(2rem,3vw,2.5rem)] font-semibold leading-tight">
              Your Questions, Answered
            </h2>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            {/* Left discovery card */}
            <div className="flex flex-col justify-between rounded-[2rem] bg-[#f7f7f7] px-6 py-8 shadow-[0_18px_40px_rgba(0,0,0,0.12)]">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-400" />
              </div>
              <p className="mt-6 text-sm leading-relaxed text-gray-800">
                Have more questions? Book a free discovery call and we&apos;ll
                walk you through how Bayzah can plug into your product team.
              </p>

              <div className="mt-8">
                <a
                  href="mailto:team@bayzah.in?subject=Discovery%20call"
                  className="flex items-center justify-center rounded-full bg-black px-8 py-3 text-sm font-medium text-white shadow-[0_18px_40px_rgba(0,0,0,0.25)]"
                >
                  Book a Discovery Call&nbsp; →
                </a>
                <p className="mt-4 text-xs text-gray-500">
                  Or, email us at{" "}
                  <a
                    href="mailto:team@bayzah.in"
                    className="font-medium text-[#ff4b2b]"
                  >
                    team@bayzah.in
                  </a>
                </p>
              </div>
            </div>

            {/* Right FAQ list (simple, no accordion yet) */}
            <div className="space-y-6 text-sm">
              <FAQItem question="What’s the difference between a subscription and a custom project?" />
              <FAQItem question="How fast is the turnaround?" />
              <FAQItem question="How many requests can I make?" />
              <FAQItem question="What types of design do you handle?" />
              <FAQItem question="What tools do you use?" />
              <FAQItem question="Can I pause the subscription?" />
            </div>
          </div>
        </section>

        {/* ABOUT ------------------------------------------------------------- */}
        <section
          id="about"
          className="mt-32 rounded-[2.5rem] bg-[#e5e5e5] px-6 py-16 sm:px-10 lg:px-16"
        >
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.1fr)]">
            {/* Image placeholder */}
            <div className="relative overflow-hidden rounded-[2rem] bg-black">
              <div className="h-full min-h-[260px] w-full bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.15),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(255,255,255,0.15),transparent_55%)]" />
              <div className="pointer-events-none absolute inset-4 rounded-[1.5rem] border border-white/10" />
            </div>

            {/* Text + “experience” list */}
            <div className="space-y-6">
              <Eyebrow>Our Studio</Eyebrow>
              <h2 className="text-[clamp(2rem,3vw,2.4rem)] font-semibold leading-snug">
                Pushing boundaries{" "}
                <span className="text-gray-500">since 2021</span>
              </h2>
              <p className="text-sm leading-relaxed text-gray-700">
                Bayzah is a product design studio helping startups build clean,
                expressive digital products. We blend function with emotion,
                crafting design systems, interfaces and brands that actually
                ship — not just live in Figma.
              </p>

              <div className="mt-6 space-y-3 text-xs text-gray-700">
                <ExperienceRow
                  label="Bayzah Studio"
                  role="Freelance Practice"
                  years="2021 → Now"
                />
                <ExperienceRow
                  label="Fintech Startup"
                  role="Design Lead"
                  years="2023 → Now"
                />
                <ExperienceRow
                  label="Product Companies"
                  role="Senior Designer"
                  years="2019 → 2023"
                />
              </div>
            </div>
          </div>
        </section>

        {/* TEAM -------------------------------------------------------------- */}
        <section
          id="team"
          className="mt-32 rounded-[2.5rem] bg-[#e5e5e5] px-6 py-16 sm:px-10 lg:px-16"
        >
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>Team</Eyebrow>
            <h2 className="text-[clamp(2rem,3vw,2.4rem)] font-semibold leading-tight">
              Meet the people behind Bayzah
            </h2>
            <p className="mt-3 text-sm text-gray-600">
              A small, focused team combining product thinking, UX, and
              high-polish visual design.
            </p>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            <TeamMemberCard
              name="Khalid Quadri"
              role="Product Designer"
            />
            <TeamMemberCard
              name="Aisha Khan"
              role="UX Researcher"
            />
            <TeamMemberCard
              name="Rohan Desai"
              role="Design Engineer"
            />
          </div>
        </section>

        {/* CONTACT / LET'S CONNECT ------------------------------------------ */}
        <section
          id="contact"
          className="mt-32 rounded-[2.5rem] bg-[#050505] px-6 py-16 text-center text-white sm:px-10 lg:px-16"
        >
          <div className="mx-auto max-w-2xl">
            <div className="mb-4 text-sm text-gray-400">
              <span className="mx-4 inline-block h-[1px] w-10 bg-gray-500 align-middle" />
              <span className="align-middle italic">2 spots available</span>
              <span className="mx-4 inline-block h-[1px] w-10 bg-gray-500 align-middle" />
            </div>
            <h2 className="text-[clamp(2.2rem,4vw,2.8rem)] font-semibold leading-tight">
              Let&apos;s <span className="text-gray-300">Connect</span>
            </h2>
            <p className="mt-4 text-sm text-gray-400">
              Feel free to contact us if you have any questions. We&apos;re
              available for new projects — or just for chatting.
            </p>

            <div className="mt-8 flex justify-center">
              <a
                href="mailto:team@bayzah.in?subject=Project%20inquiry"
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3 text-sm font-medium text-black shadow-xl"
              >
                Book a free intro call
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-black/5">
                  →
                </span>
              </a>
            </div>

            {/* Simple socials row */}
            <div className="mt-10 flex justify-center gap-5 text-xs text-gray-400">
              <a href="#" className="hover:text-white">
                Email
              </a>
              <a href="#" className="hover:text-white">
                X
              </a>
              <a href="#" className="hover:text-white">
                LinkedIn
              </a>
              <a href="#" className="hover:text-white">
                Dribbble
              </a>
            </div>

            <p className="mt-10 text-[10px] text-gray-500">
              © Bayzah Studio, 2025
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

/* ----------------- SMALL REUSABLE COMPONENTS ----------------- */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 text-sm text-gray-400">
      <span className="mx-4 inline-block h-[1px] w-10 bg-gray-300 align-middle" />
      <span className="align-middle italic">{children}</span>
      <span className="mx-4 inline-block h-[1px] w-10 bg-gray-300 align-middle" />
    </div>
  );
}

function ServicePill({ label }: { label: string }) {
  return (
    <div className="inline-flex items-center rounded-full bg-white px-4 py-2 text-[11px] shadow-md">
      <span className="mr-2 inline-block h-5 w-5 rounded-full bg-gray-900" />
      <span>{label}</span>
    </div>
  );
}

function WorkCard() {
  return (
    <div className="overflow-hidden rounded-[2rem] bg-[#222]">
      <div className="h-52 w-full bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.14),transparent_55%)]" />
    </div>
  );
}

function CaseStudyCard({
  title,
  subtitle,
  tags,
}: {
  title: string;
  subtitle: string;
  tags: string[];
}) {
  return (
    <article className="flex flex-col overflow-hidden rounded-[2.5rem] bg-[#f3f3f3]">
      <div className="relative h-80 overflow-hidden">
        <div className="h-full w-full bg-[radial-gradient(circle_at_top,_rgba(0,0,0,0.65),transparent_60%),radial-gradient(circle_at_bottom,_rgba(0,0,0,0.35),transparent_55%)]" />
      </div>
      <div className="flex flex-1 flex-col justify-between px-6 py-5">
        <div>
          <h3 className="text-sm font-semibold">{title}</h3>
          <p className="mt-2 text-xs text-gray-600">{subtitle}</p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center rounded-full bg-white px-3 py-1 text-[10px] text-gray-700"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

function ProcessStepCard({
  step,
  title,
  description,
  offset,
}: {
  step: string;
  title: string;
  description: string;
  offset: "left" | "center" | "right";
}) {
  const offsets: Record<typeof offset, string> = {
    left: "md:-mt-4",
    center: "md:-mt-10",
    right: "md:-mt-4",
  };

  return (
    <div
      className={`rounded-[1.5rem] bg-[#f7f7f7] px-6 py-8 shadow-[0_16px_40px_rgba(0,0,0,0.16)] ${offsets[offset]}`}
    >
      <div className="text-3xl font-semibold">{step}</div>
      <h3 className="mt-6 text-sm font-semibold">{title}</h3>
      <p className="mt-2 text-xs leading-relaxed text-gray-600">
        {description}
      </p>
    </div>
  );
}

function Testimonial({
  quote,
  name,
  role,
}: {
  quote: string;
  name: string;
  role: string;
}) {
  return (
    <div className="flex flex-col justify-between gap-8">
      <p className="text-sm leading-relaxed text-gray-800">{quote}</p>
      <div className="flex items-center gap-4">
        <div className="h-12 w-12 rounded-full bg-gray-400" />
        <div className="text-xs text-gray-700">
          <div className="font-medium">{name}</div>
          <div className="text-gray-500">{role}</div>
        </div>
      </div>
    </div>
  );
}

function FAQItem({ question }: { question: string }) {
  return (
    <div className="border-t border-gray-300/80 pt-4 first:border-t-0 first:pt-0">
      <button
        type="button"
        className="flex w-full items-center justify-between py-3 text-left"
      >
        <span className="text-sm text-gray-800">{question}</span>
        <span className="text-xl leading-none text-[#ff4b2b]">+</span>
      </button>
    </div>
  );
}

function ExperienceRow({
  role,
  label,
  years,
}: {
  role: string;
  label: string;
  years: string;
}) {
  return (
    <div className="flex items-center justify-between border-t border-gray-300/70 pt-3">
      <div className="flex flex-col">
        <span className="text-[11px] font-medium text-gray-900">{role}</span>
        <span className="text-[11px] text-gray-500">{label}</span>
      </div>
      <span className="text-[11px] text-gray-500">{years}</span>
    </div>
  );
}

function TeamMemberCard({
  name,
  role,
}: {
  name: string;
  role: string;
}) {
  return (
    <div className="flex flex-col items-center rounded-[1.8rem] bg-[#f7f7f7] px-6 py-8 shadow-[0_14px_30px_rgba(0,0,0,0.12)]">
      <div className="h-20 w-20 rounded-full bg-gray-400" />
      <div className="mt-4 text-sm font-medium">{name}</div>
      <div className="mt-1 text-xs text-gray-500">{role}</div>
    </div>
  );
}
