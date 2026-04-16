import { Button } from "@/components/ui/button"

export default function Page() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-10 lg:px-8">
      <header className="space-y-6 rounded-3xl border border-border/70 bg-card/80 p-8 shadow-lg shadow-black/5 backdrop-blur-xl">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.35em] text-muted-foreground">
              Ernesto Martinez Jr
            </p>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
              Third-year Software Engineering student at the University of Arizona.
            </h1>
            <p className="max-w-3xl text-base leading-8 text-foreground/90 sm:text-lg">
              I build embedded systems firmware and software tools with C, C++,
              Python, and modern web technologies. I enjoy solving real problems with
              clean code, strong collaboration, and thoughtful engineering.
            </p>
          </div>

          <div className="grid gap-2 rounded-3xl border border-border/50 bg-background/90 p-5 text-sm text-foreground/90">
            <p>Tucson, AZ</p>
            <a href="https://linkedin.com/in/ernesto-martinez-jr" className="text-primary hover:underline">
              linkedin.com/in/ernesto-martinez-jr
            </a>
            <p>(520) 328-6266</p>
            <a href="mailto:ernestomartinez@arizona.edu" className="text-primary hover:underline">
              ernestomartinez@arizona.edu
            </a>
            <a href="https://github.com/ernesto-martinez1" className="text-primary hover:underline">
              github.com/ernesto-martinez1
            </a>
          </div>
        </div>
      </header>

      <div className="grid gap-10 lg:grid-cols-[1.5fr_0.95fr]">
        <section className="space-y-8">
          <div className="rounded-3xl border border-border/70 bg-card/80 p-8 shadow-lg shadow-black/5 backdrop-blur-xl">
            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span>University of Arizona</span>
              <span className="h-1 w-1 rounded-full bg-muted" />
              <span>Software Engineering, B.S.</span>
              <span className="h-1 w-1 rounded-full bg-muted" />
              <span>Expected Spring 2027</span>
            </div>
            <div className="mt-6 grid gap-3 text-sm leading-7 text-foreground/90">
              <p>3.1 GPA</p>
              <p>
                Courses covering embedded systems, data structures, algorithms,
                and programming languages including Java, C, C++, Assembly,
                Verilog, and Python.
              </p>
            </div>
          </div>

          <div className="space-y-6 rounded-3xl border border-border/70 bg-card/80 p-8 shadow-lg shadow-black/5 backdrop-blur-xl">
            <div>
              <h2 className="text-2xl font-semibold">Work experience</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Embedded and research roles focused on firmware, hardware, and
                applied systems research.
              </p>
            </div>

            <div className="grid gap-4">
              <article className="rounded-3xl border border-border/50 bg-background/90 p-6">
                <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                  <span>Honeywell</span>
                  <span className="h-1 w-1 rounded-full bg-muted" />
                  <span>Northford, CT</span>
                </div>
                <h3 className="mt-3 text-xl font-medium">Embedded Engineer Intern</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-foreground/80">
                  <li>Debugged and resolved customer-reported defects across multiple repositories.</li>
                  <li>Enhanced embedded firmware in C++ for fire safety control panels.
                  </li>
                  <li>Supported sensor networks used across thousands of devices.</li>
                </ul>
                <p className="mt-3 text-xs text-muted-foreground">05/2025 – 08/2025</p>
              </article>

              <article className="rounded-3xl border border-border/50 bg-background/90 p-6">
                <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                  <span>University of Arizona – Prism Labs</span>
                  <span className="h-1 w-1 rounded-full bg-muted" />
                  <span>Tucson, AZ</span>
                </div>
                <h3 className="mt-3 text-xl font-medium">Research Assistant</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-foreground/80">
                  <li>Created 3D-printed logic gates for middle-school semiconductor workshops.</li>
                  <li>Built a custom keycap fidget toy with programmable macros for a 100-person event.</li>
                  <li>Developed workshops teaching AI, PCB design, and semiconductor basics.</li>
                </ul>
                <p className="mt-3 text-xs text-muted-foreground">09/2024 – 08/2025</p>
              </article>

              <article className="rounded-3xl border border-border/50 bg-background/90 p-6">
                <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                  <span>University of Arizona</span>
                  <span className="h-1 w-1 rounded-full bg-muted" />
                  <span>Tucson, AZ</span>
                </div>
                <h3 className="mt-3 text-xl font-medium">Research Assistant</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-foreground/80">
                  <li>Assisted development of a retentive network for hyperspectral image classification.</li>
                  <li>Reviewed literature and drafted the final abstract for a conference poster.</li>
                </ul>
                <p className="mt-3 text-xs text-muted-foreground">10/2023 – 03/2024</p>
              </article>
            </div>
          </div>

          <div className="rounded-3xl border border-border/70 bg-card/80 p-8 shadow-lg shadow-black/5 backdrop-blur-xl">
            <div className="flex flex-col gap-4">
              <div>
                <h2 className="text-2xl font-semibold">Projects</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Selected projects showcasing practical problem-solving and systems design.
                </p>
              </div>
              <div className="rounded-3xl border border-border/50 bg-background/90 p-6">
                <h3 className="text-xl font-medium">UAccess Chatbot</h3>
                <p className="mt-3 text-sm leading-7 text-foreground/80">
                  Built a student scheduling advisor with AWS Bedrock, S3, CloudFront,
                  and Lambda during Hack Arizona. Completed in 24 hours and won Third Place.
                </p>
                <p className="mt-3 text-xs text-muted-foreground">03/2025</p>
              </div>
            </div>
          </div>
        </section>

        <aside className="space-y-8">
          <div className="rounded-3xl border border-border/70 bg-card/80 p-8 shadow-lg shadow-black/5 backdrop-blur-xl">
            <h2 className="text-2xl font-semibold">Skills</h2>
            <p className="mt-3 text-sm leading-7 text-foreground/90">
              Proficient in C, C++, Python, HTML, CSS, Git, Linux, and GitHub.
              Experienced with Agile and Scrum workflows.
            </p>
          </div>

          <div className="rounded-3xl border border-border/70 bg-card/80 p-8 shadow-lg shadow-black/5 backdrop-blur-xl">
            <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
              <span>Publication</span>
              <span className="h-1 w-1 rounded-full bg-muted" />
              <span>SPIE Pattern Recognition and Tracking XXXV</span>
            </div>
            <p className="mt-4 text-sm leading-7 text-foreground/90">
              Martinez Jr, E. et al. (2024). Hyperspectral image classification with a retentive network.
            </p>
          </div>

          <div className="rounded-3xl border border-border/70 bg-card/80 p-8 shadow-lg shadow-black/5 backdrop-blur-xl">
            <h2 className="text-2xl font-semibold">Extracurriculars</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-foreground/90">
              <li>Executive Vice President & Chair of Socials, Society of Hispanic Professional Engineers.</li>
              <li>Led outreach and workshops for 140+ high school students.</li>
              <li>Organized a STEM workshop for 150 middle schoolers on the science behind Oobleck.</li>
            </ul>
            <p className="mt-3 text-xs text-muted-foreground">04/2025 – Present</p>
          </div>

          <div id="contact" className="rounded-3xl border border-border/70 bg-card/80 p-8 shadow-lg shadow-black/5 backdrop-blur-xl">
            <h2 className="text-2xl font-semibold">Let&apos;s connect</h2>
            <p className="mt-3 text-sm leading-7 text-foreground/90">
              I&apos;m open to internships, research collaborations, and software engineering opportunities.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild>
                <a href="mailto:ernestomartinez@arizona.edu">Email me</a>
              </Button>
              <Button variant="secondary" asChild>
                <a href="https://github.com/ernesto-martinez1">GitHub</a>
              </Button>
            </div>
          </div>
        </aside>
      </div>

      <footer className="mt-12 border-t border-border/70 pt-6 text-sm text-muted-foreground">
        <p>Press <kbd>d</kbd> to toggle dark mode.</p>
      </footer>
    </main>
  )
}
