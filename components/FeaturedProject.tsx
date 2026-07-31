import Image from "next/image";

export default function FeaturedProject() {
  return (
    <section className="bg-[#0B1120] text-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        <p className="text-blue-400 font-semibold text-center">
          FEATURED PROJECT
        </p>

        <h2 className="text-4xl font-bold text-center mt-2 mb-16">
          HR Analytics Dashboard
        </h2>

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <div>
            <Image
              src="/images/projects/hr-dashboard.png"
              alt="HR Dashboard"
              width={900}
              height={600}
              className="rounded-xl shadow-2xl"
            />
          </div>

          <div>

            <h3 className="text-3xl font-bold">
              HR Analytics Dashboard
            </h3>

            <p className="text-gray-400 mt-6 leading-8">
              Built an interactive Power BI dashboard to analyze employee
              attrition, workforce demographics, salary trends, and job
              satisfaction. The dashboard helps HR teams identify key
              insights for better workforce planning.
            </p>

            <div className="flex flex-wrap gap-3 mt-8">

              <span className="bg-blue-600 px-4 py-2 rounded-full">
                Power BI
              </span>

              <span className="bg-green-600 px-4 py-2 rounded-full">
                SQL
              </span>

              <span className="bg-purple-600 px-4 py-2 rounded-full">
                Excel
              </span>

            </div>

            <a
              href="https://github.com/PratikBerad/HR-ANALYST-DASHBOARD"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-10 bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold transition"
            >
              View Project →
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}