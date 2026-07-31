export default function Experience() {
    const timeline = [
      {
        year: "2026",
        title: "Bachelor of Engineering",
        subtitle: "Computer Engineering",
        description:
          "Graduated with a strong foundation in programming, databases, data analytics, and software development.",
      },
      {
        year: "2026",
        title: "Data Analytics Projects",
        subtitle: "Power BI • SQL • Python",
        description:
          "Developed interactive dashboards including HR Analytics, Sales Dashboard, and Customer Analytics using Power BI and SQL.",
      },
      {
        year: "2026",
        title: "J.P. Morgan Forage",
        subtitle: "Quantitative Research Job Simulation",
        description:
          "Completed a virtual job simulation focused on quantitative research, data analysis, and financial modeling.",
      },
    ];
  
    return (
      <section id="experience" className="bg-[#0B1120] text-white py-24">
        <div className="max-w-5xl mx-auto px-6">
  
          <h2 className="text-4xl font-bold text-center mb-16">
            Education & Experience
          </h2>
  
          <div className="space-y-10">
  
            {timeline.map((item, index) => (
              <div
                key={index}
                className="border-l-4 border-blue-500 pl-6 relative"
              >
                <div className="absolute -left-3 top-1 w-5 h-5 rounded-full bg-blue-500"></div>
  
                <p className="text-blue-400 font-semibold">
                  {item.year}
                </p>
  
                <h3 className="text-2xl font-bold mt-2">
                  {item.title}
                </h3>
  
                <h4 className="text-gray-300 mt-1">
                  {item.subtitle}
                </h4>
  
                <p className="text-gray-400 mt-4 leading-7">
                  {item.description}
                </p>
  
              </div>
            ))}
  
          </div>
  
        </div>
      </section>
    );
  }