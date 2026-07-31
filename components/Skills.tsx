const skills = [
  { name: "Power BI", level: 95 },
  { name: "SQL", level: 90 },
  { name: "Python", level: 85 },
  { name: "Excel", level: 90 },
  { name: "Tableau", level: 80 },
  { name: "MySQL", level: 90 },
  { name: "React", level: 75 },
  { name: "Next.js", level: 70 },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-[#0B1120] text-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-14">
          Technical Skills
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {skills.map((skill) => (
            <div
              key={skill.name}
              className="bg-[#1F2937] rounded-xl p-6 shadow-lg"
            >

              <div className="flex justify-between mb-3">
                <span className="font-semibold text-lg">
                  {skill.name}
                </span>

                <span className="text-blue-400 font-semibold">
                  {skill.level}%
                </span>
              </div>

              <div className="w-full bg-gray-700 rounded-full h-3">

                <div
                  className="bg-blue-500 h-3 rounded-full transition-all duration-700"
                  style={{ width: `${skill.level}%` }}
                />

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}