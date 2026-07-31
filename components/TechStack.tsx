export default function TechStack() {
    const technologies = [
      "Power BI",
      "SQL",
      "Python",
      "Excel",
      "Tableau",
      "MySQL",
      "React",
      "Next.js",
      "Git",
      "GitHub",
      "HTML",
      "CSS",
    ];
  
    return (
      <section id="tech-stack" className="py-24 bg-[#0B1120] text-white">
        <div className="max-w-7xl mx-auto px-6">
  
          <h2 className="text-4xl font-bold text-center mb-14">
            Tech Stack
          </h2>
  
          <div className="flex flex-wrap justify-center gap-5">
  
            {technologies.map((tech) => (
              <div
                key={tech}
                className="bg-[#1F2937] px-8 py-4 rounded-xl hover:bg-blue-600 transition-all duration-300 hover:scale-105 shadow-lg"
              >
                <p className="font-semibold text-lg">
                  {tech}
                </p>
              </div>
            ))}
  
          </div>
  
        </div>
      </section>
    );
  }