import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";
import { WorkflowDemo } from "@/components/demos/WorkflowDemo";

export function DemoSection() {
  return (
    <section id="demo" aria-labelledby="demo-title" className="section relative scroll-mt-20 overflow-hidden bg-ink-950">
      <div aria-hidden="true" className="blueprint absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="container-x relative">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow index="03">How it works</Eyebrow>
            <h2 id="demo-title" className="t-display-l mt-6">
              From inbox to system, <span className="serif-accent text-signal-300">step by step.</span>
            </h2>
          </div>
          <p className="t-lead self-end text-fg-muted lg:col-span-4 lg:col-start-9">
            Pick a sample message and run it. Each stage shows what the system knows, where it found it, and when it hands over to a person.
          </p>
        </div>
        <Reveal className="mt-14">
          <WorkflowDemo />
        </Reveal>
      </div>
    </section>
  );
}
