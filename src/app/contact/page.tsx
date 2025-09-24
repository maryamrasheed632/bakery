export default function Contact() {
  return (
    <div className="max-w-xl py-12">
      <h1 className="text-2xl font-bold text-pink-700 mb-6">Contact Us</h1>
      <form className="space-y-4 bg-white p-6 rounded-xl shadow">
        <input type="text" placeholder="Your Name" className="w-full border rounded-lg p-3" />
        <input type="email" placeholder="Your Email" className="w-full border rounded-lg p-3" />
        <textarea placeholder="Your Message" rows={5} className="w-full border rounded-lg p-3"></textarea>
        <button className="px-6 py-3 rounded-xl bg-pink-600 text-white hover:bg-pink-700">
          Send Message
        </button>
      </form>
    </div>
  );
}
