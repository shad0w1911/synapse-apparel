import ImagePlaceholder from "../components/ImagePlaceholder";
import Container from "../components/Container";
import SectionHeader from "../components/SectionHeader";
import CTA from "../components/CTA";

export default function AboutView() {
  return (
    <div className="space-y-32">
      {/* HERO / COMPANY IDENTITY */}
      <section className="pt-24">
        <Container className="space-y-6">
          <p className="text-xs uppercase tracking-widest text-zinc-500">
            Company Profile
          </p>

          <h1 className="text-5xl font-bold leading-tight max-w-4xl">
            Building intelligent wearable systems for next-generation
            educational infrastructure.
          </h1>

          <p className="text-zinc-600 max-w-2xl text-base leading-relaxed">
            Synapse Apparel is an educational technology company focused on
            integrating smart sensing, tracking, and automation systems into
            traditional school uniforms to improve safety, attendance, and
            communication.
          </p>
        </Container>
      </section>

      {/* VISION / MISSION */}
      <section>
        <Container className="grid md:grid-cols-2 gap-12">
          <div className="space-y-4">
            <SectionHeader
              eyebrow="Our Vision"
              title="A safer, connected, and intelligent education ecosystem."
              description="We aim to transform schools into data-aware environments where student safety and operational efficiency are seamlessly integrated."
            />
          </div>

          <div className="space-y-4">
            <SectionHeader
              eyebrow="Our Mission"
              title="Digitize physical education infrastructure."
              description="By embedding smart systems into uniforms, we eliminate manual inefficiencies and enable real-time decision-making for schools and parents."
            />
          </div>
        </Container>
      </section>

      {/* PROBLEM / SOLUTION */}
      <section>
        <Container className="grid md:grid-cols-2 gap-12">
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Problem Statement</h3>
            <p className="text-zinc-600 text-sm leading-relaxed">
              Traditional education systems rely on manual attendance, delayed
              communication, and fragmented safety mechanisms that fail to
              provide real-time visibility into student well-being.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Our Solution</h3>
            <p className="text-zinc-600 text-sm leading-relaxed">
              Smart Uniforms integrate RFID, GPS tracking, biometric sensing,
              and emergency alert systems into a unified wearable platform
              connected to cloud infrastructure.
            </p>
          </div>
        </Container>
      </section>

      {/* PRODUCT ECOSYSTEM */}
      <section>
        <Container className="space-y-10">
          <SectionHeader
            eyebrow="Product Ecosystem"
            title="A fully integrated smart infrastructure stack"
            description="Our system connects hardware, edge processing, and cloud intelligence into one unified platform."
          />

          <div className="grid md:grid-cols-3 gap-6">
            <div className="border p-6 space-y-3">
              <h4 className="font-semibold">Wearable Layer</h4>
              <p className="text-sm text-zinc-600">
                RFID chips, GPS modules, and biometric sensors embedded into
                uniforms.
              </p>
            </div>

            <div className="border p-6 space-y-3">
              <h4 className="font-semibold">Edge Layer</h4>
              <p className="text-sm text-zinc-600">
                School-level processing nodes for real-time attendance and
                alerts.
              </p>
            </div>

            <div className="border p-6 space-y-3">
              <h4 className="font-semibold">Cloud Layer</h4>
              <p className="text-sm text-zinc-600">
                Centralized analytics, dashboards, and parent communication
                systems.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* VALUES */}
      <section>
        <Container className="grid md:grid-cols-3 gap-8">
          {[
            ["Security First", "Student safety is the core design principle."],
            [
              "Data Integrity",
              "All telemetry is encrypted and access-controlled.",
            ],
            [
              "System Efficiency",
              "Automation replaces manual institutional overhead.",
            ],
          ].map(([title, desc]) => (
            <div key={title} className="border p-6 space-y-2">
              <h4 className="font-semibold">{title}</h4>
              <p className="text-sm text-zinc-600">{desc}</p>
            </div>
          ))}
        </Container>
      </section>

      {/* MARKET POSITION */}
      <section>
        <Container className="space-y-4">
          <SectionHeader
            eyebrow="Market Position"
            title="Designed for education systems undergoing digital transformation"
            description="Our primary market includes private schools, boarding institutions, and transport-linked education systems in emerging economies."
          />
        </Container>
      </section>

      {/* CTA */}
      <section>
        <Container>
          <CTA
            title="Deploy smart infrastructure in your institution"
            description="Partner with us to transform your school into a connected, safe, and intelligent ecosystem."
            buttonText="Contact Us"
            to="/contact"
          />
        </Container>
      </section>
    </div>
  );
}
