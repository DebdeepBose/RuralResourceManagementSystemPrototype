// src/components/CTA.jsx
export default function CTA() {
  return (
    <section className="bg-green-600 py-20">
      <div className="max-w-5xl mx-auto px-6 text-center text-white">
        <h2 className="text-3xl md:text-4xl font-bold">
          Ready to Get Started?
        </h2>
        <p className="mt-4 text-lg text-green-100 max-w-2xl mx-auto">
          Access resources, track progress, and manage community programs — all
          from one simple dashboard.
        </p>

        <div className="mt-8">
          <a
            href="#dashboard"
            className="inline-block bg-white text-green-700 px-8 py-3 rounded-lg shadow hover:bg-green-100 font-medium transition"
          >
            Go to Dashboard
          </a>
        </div>
      </div>
    </section>
  );
}
