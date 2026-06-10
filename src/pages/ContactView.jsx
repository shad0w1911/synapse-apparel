export default function ContactView() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-24 space-y-10">
      <h1 className="text-4xl font-bold">Contact</h1>

      <p className="text-zinc-600">
        Reach out for partnerships, school deployments, or pilot programs.
      </p>

      <div className="space-y-4">
        <input className="w-full border p-3" placeholder="Name" />
        <input className="w-full border p-3" placeholder="Email" />
        <input className="w-full border p-3" placeholder="Institution" />
        <textarea className="w-full border p-3 h-32" placeholder="Message" />

        <button className="bg-black text-white px-6 py-3">Send Message</button>
      </div>
    </div>
  );
}
