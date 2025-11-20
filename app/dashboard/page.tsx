export default function DashboardPage() {
  return (
    <div className="min-h-screen flex bg-gray-100">

      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md p-6">
        <h2 className="text-2xl font-bold text-blue-600 mb-6">
          Dashboard
        </h2>

        <nav className="flex flex-col gap-3">
          <a href="/dashboard" className="text-gray-700 hover:text-blue-600">
            Home
          </a>
          <a href="/dashboard/courses" className="text-gray-700 hover:text-blue-600">
            Courses
          </a>
          <a href="/dashboard/assignments" className="text-gray-700 hover:text-blue-600">
            Assignments
          </a>
          <a href="/dashboard/profile" className="text-gray-700 hover:text-blue-600">
            Profile
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10">
        <h1 className="text-3xl font-bold text-gray-800">
          Welcome to your Dashboard 👋
        </h1>

        <p className="mt-4 text-gray-600">
          Here you will find your learning tools, assignments, and AI assistance.
        </p>
      </main>

    </div>
  );
}
