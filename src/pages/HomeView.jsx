import Container from "../components/Container";
import SectionHeader from "../components/SectionHeader";
import FeatureCard from "../components/FeatureCard";
import CTA from "../components/CTA";
import { Link } from "react-router-dom";
import smartHero from "../assets/smartHero.png";
import tech from "../assets/tech.png";

export default function HomeView() {
  return (
    <div className="space-y-32 pb-24">
      {/* HERO */}
      <section className="min-h-[85vh] flex items-center bg-gradient-to-b from-white to-zinc-50">
        <Container className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <span className="text-xs font-mono tracking-widest text-blue-600">
              NEXT-GEN EDUCATION INFRASTRUCTURE
            </span>

            <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.05]">
              Smart Uniforms for a Safer, Connected School Ecosystem.
            </h1>

            <p className="text-zinc-600 text-sm md:text-base leading-relaxed max-w-lg">
              Integrating RFID attendance, GPS tracking, biometric monitoring,
              and emergency response systems into a unified wearable platform
              for educational institutions.
            </p>

            <div className="flex gap-4 pt-2">
              <Link
                to="/architecture"
                className="bg-zinc-900 text-white px-6 py-3 text-xs font-bold uppercase tracking-widest"
              >
                Explore System
              </Link>

              <Link
                to="/about"
                className="border border-zinc-300 px-6 py-3 text-xs font-bold uppercase tracking-widest"
              >
                About Company
              </Link>
            </div>
          </div>

          {/* VISUAL PLACEHOLDER */}
          <div className="border border-zinc-200 bg-white h-[420px] overflow-hidden">
            <img
              src={smartHero}
              alt="Smart Uniform System Visualization"
              className="w-full h-full object-cover"
            />
          </div>
        </Container>
      </section>

      {/* PROBLEM / SOLUTION */}
      <section>
        <Container>
          <SectionHeader
            eyebrow="OPERATIONAL CONTEXT"
            title="Solving Critical Gaps in Student Safety & School Management"
            description="Traditional systems rely on manual processes, delayed communication, and fragmented infrastructure. Smart Uniforms unify these systems into one intelligent layer."
          />

          <div className="grid md:grid-cols-3 gap-6 mt-10">
            <FeatureCard
              title="Manual Attendance Overload"
              description="Teachers waste valuable time on manual attendance tracking."
            />
            <FeatureCard
              title="No Real-Time Tracking"
              description="Parents lack visibility into student movement and safety."
            />
            <FeatureCard
              title="Fragmented Communication"
              description="Schools and parents operate in disconnected systems."
            />
          </div>
        </Container>
      </section>

      {/* FEATURES */}
      <section className="bg-zinc-50 py-24">
        <Container>
          <SectionHeader
            eyebrow="CORE SYSTEM CAPABILITIES"
            title="Integrated Smart Infrastructure Modules"
          />

          <div className="grid md:grid-cols-4 gap-6 mt-10">
            <FeatureCard
              title="RFID Attendance"
              description="Automated check-in/out system using embedded chips."
            />
            <FeatureCard
              title="GPS Tracking"
              description="Real-time location monitoring for transport safety."
            />
            <FeatureCard
              title="Health Monitoring"
              description="Biometric sensors for temperature and stress tracking."
            />
            <FeatureCard
              title="Emergency SOS"
              description="Instant alert system for critical situations."
            />
          </div>
        </Container>
      </section>

      {/* ARCHITECTURE TEASER */}
      <section>
        <Container>
          <SectionHeader
            eyebrow="SYSTEM ARCHITECTURE"
            title="Cloud + Edge + Device Intelligence Layer"
          />

          <div className="border border-zinc-200 bg-white mt-10 overflow-hidden relative">
            <img
              src={tech}
              alt="Smart Uniform System Architecture"
              className="w-full h-full object-cover"
            />

            {/* overlay label */}
            <div className="absolute bottom-4 left-4 bg-white/80 backdrop-blur px-3 py-1 border border-zinc-200">
              <span className="text-[10px] font-mono tracking-widest text-zinc-600">
                CLOUD + EDGE + DEVICE ARCHITECTURE LAYER
              </span>
            </div>
          </div>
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
