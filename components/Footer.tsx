export default function Footer() {
  return (
    <footer className="bg-[#0B1120] border-t border-gray-800 text-white py-10">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-blue-400">
              Pratik Berad
            </h2>

            <p className="text-gray-400 mt-2">
              Data Analyst | Power BI Developer | SQL | Python
            </p>
          </div>

          <div className="flex gap-6">

            <a
              href="https://github.com/PratikBerad"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/pratik-berad-256a85258/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition"
            >
              LinkedIn
            </a>

            <a
              href="#contact"
              className="hover:text-blue-400 transition"
            >
              Contact
            </a>

          </div>

        </div>

        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-500">

          © 2026 Pratik Berad. All Rights Reserved.

        </div>

      </div>
    </footer>
  );
}