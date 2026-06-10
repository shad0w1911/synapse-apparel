import Container from "./Container";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 mt-24">
      <Container className="py-12 flex flex-col md:flex-row justify-between gap-8">
        <div className="space-y-2">
          <p className="font-bold tracking-tight">SYNAPSE</p>
          <p className="text-sm text-zinc-500 max-w-sm">
            Smart uniform systems for student safety, automation, and real-time
            intelligence.
          </p>
        </div>

        <div className="text-sm text-zinc-500 space-y-1">
          <p>Pakistan</p>
          <p>Education Technology Systems</p>
          <p>© {new Date().getFullYear()} All rights reserved</p>
        </div>
      </Container>
    </footer>
  );
}
