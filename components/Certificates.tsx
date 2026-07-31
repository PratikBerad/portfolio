export default function Certificates() {
    const certificates = [
      {
        title: "J.P. Morgan Quantitative Research Job Simulation",
        platform: "Forage",
        description:
          "Completed quantitative research simulation involving financial data analysis, probability of default estimation, and FICO score categorization.",
      },
      {
        title: "Power BI Dashboard Projects",
        platform: "Personal Projects",
        description:
          "Developed interactive dashboards including HR Analytics, Sales Analytics, and Customer Analytics using Power BI.",
      },
      {
        title: "SQL for Data Analytics",
        platform: "Self Learning",
        description:
          "Practiced SQL queries including Joins, CTEs, Window Functions, Aggregate Functions, and Subqueries for business analysis.",
      },
    ];
  
    return (
      <section id="certificates" className="bg-[#111827] text-white py-24">
        <div className="max-w-7xl mx-auto px-6">
  
          <h2 className="text-4xl font-bold text-center mb-14">
            Certifications
          </h2>
  
          <div className="grid md:grid-cols-3 gap-8">
  
            {certificates.map((certificate, index) => (
              <div
                key={index}
                className="bg-[#1F2937] rounded-xl p-6 shadow-lg hover:shadow-blue-500/20 hover:-translate-y-2 transition-all duration-300"
              >
                <div className="text-5xl mb-4">🏆</div>
  
                <h3 className="text-xl font-bold">
                  {certificate.title}
                </h3>
  
                <p className="text-blue-400 mt-2">
                  {certificate.platform}
                </p>
  
                <p className="text-gray-400 mt-4 leading-7">
                  {certificate.description}
                </p>
              </div>
            ))}
  
          </div>
  
        </div>
      </section>
    );
  }