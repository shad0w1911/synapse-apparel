import ImagePlaceholder from "../components/ImagePlaceholder";
import rfidImg from "../assets/rfid.png";
import gpsImg from "../assets/gps.png";
import healthImg from "../assets/biometric.png";
import sosImg from "../assets/sos.png";
import flowchart from "../assets/flowchart.png";
import tech from "../assets/tech.png";

export default function ServicesView() {
  const services = [
    {
      title: "RFID Attendance Systems",
      description:
        "Automated identity detection and attendance logging using embedded RFID chips.",
      image: rfidImg,
    },
    {
      title: "GPS Tracking Infrastructure",
      description:
        "Real-time geolocation monitoring system for student transport and safety assurance.",
      image: gpsImg,
    },
    {
      title: "Biometric Health Monitoring",
      description:
        "Continuous temperature and physiological monitoring for early risk detection.",
      image: healthImg,
    },
    {
      title: "Emergency Response Network",
      description:
        "Instant SOS alert system connected to school and parent dashboards.",
      image: sosImg,
    },
  ];

  return (
    <>
      <div className="space-y-24 max-w-7xl mx-auto px-6 py-24">
        {/* HEADER */}
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-widest text-zinc-500">
            System Modules
          </p>
          <h1 className="text-4xl font-bold">Core Infrastructure Components</h1>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 gap-10">
          {services.map((s) => (
            <div
              key={s.title}
              className="border border-zinc-200 p-6 space-y-5 hover:border-zinc-400 transition"
            >
              {/* TITLE */}
              <h3 className="font-semibold text-lg">{s.title}</h3>

              {/* DESCRIPTION */}
              <p className="text-sm text-zinc-600 leading-relaxed">
                {s.description}
              </p>

              {/* IMAGE BLOCK (SMART FALLBACK) */}
              {s.image ? (
                <img
                  src={s.image}
                  alt={s.title}
                  className="w-full h-52 object-cover border border-zinc-200"
                />
              ) : (
                <ImagePlaceholder label={`${s.title} Visual Placeholder`} />
              )}
            </div>
          ))}
        </div>
      </div>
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
