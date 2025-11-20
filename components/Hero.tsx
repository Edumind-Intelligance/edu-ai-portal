export default function Hero() {
  return (
    <section className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-5xl font-bold text-blue-600">
        Welcome to the Edu-AI Portal
      </h1>

      <p className="mt-4 text-lg text-gray-600 max-w-2xl">
        Your centralized platform for learning, assignments, AI-powered tools,
        and student success.
      </p>

      {/* Dashboard Button */}
      <a
        href="/dashboard"
        className="mt-6 inline-block bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition"
      >
        Go to Dashboard
      </a>
    </section>
  );
}

