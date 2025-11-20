"use client"

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-blue-900 to-blue-600 py-20 text-center text-white">
      <h1 className="text-4xl font-bold mb-4">
        Welcome to Edumind Intelligence Future of AI Learning  
        <span className="block text-blue-200 text-2xl mt-2">
          Smart Learning for Every South African Learner
        </span>
      </h1>

      <p className="text-xl max-w-2xl mx-auto mb-8 text-blue-100">
        AI-powered tutoring, multilingual explanations, WhatsApp learning,
        and DBE-aligned tools built for South Africa’s primary & high schools.
      </p>

      <button className="bg-white text-blue-800 font-semibold py-3 px-8 rounded-xl shadow-md hover:bg-blue-50 transition">
        Get Started Free
      </button>
    </section>
  );
}
