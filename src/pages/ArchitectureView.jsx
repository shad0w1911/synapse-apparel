import flowchart from "../assets/flowchart.png";
import tech from "../assets/tech.png";

export default function ArchitectureView() {
  return (
    <>
      <div className="space-y-24 max-w-7xl mx-auto px-6 py-24">
        <h1 className="text-4xl font-bold">System Architecture</h1>

        <img
          src={tech}
          className="w-full border border-zinc-200"
          label="Cloud + Edge + Device Architecture Diagram"
        />

        <div className="grid md:grid-cols-3 gap-8">
          {[
            ["Device Layer", "Wearable sensors and RFID modules"],
            ["Edge Layer", "School-level processing nodes"],
            ["Cloud Layer", "Analytics and data storage"],
          ].map((d) => (
            <div key={d[0]} className="border p-6">
              <h3 className="font-semibold">{d[0]}</h3>
              <p className="text-sm text-zinc-600">{d[1]}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="space-y-32">
        {/* HERO */}
        <section className="max-w-5xl mx-auto px-6 pt-24 space-y-6">
          <h1 className="text-4xl font-bold">
            Redefining educational safety through intelligent wearable systems.
          </h1>

          <p className="text-zinc-600">
            Smart Uniforms integrate digital infrastructure into physical
            garments to modernize attendance, safety, and communication systems.
          </p>
        </section>

        {/* IMAGE BLOCK */}
        <section className="max-w-7xl mx-auto px-6">
          <img
            src={flowchart}
            className="w-full border border-zinc-200"
            label="System Architecture Overview Diagram"
          />
        </section>

        {/* STORY GRID */}
        <section className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-xl font-semibold mb-3">Problem</h2>
            <p className="text-zinc-600">
              Manual attendance, delayed communication, and lack of real-time
              student tracking create systemic inefficiencies in education.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-3">Solution</h2>
            <p className="text-zinc-600">
              A unified wearable system combining RFID, GPS, and biometric
              sensors into a single educational infrastructure layer.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
