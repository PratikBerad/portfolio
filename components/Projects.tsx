import Image from "next/image";

const projects = [
  {
    title: "HR Analytics Dashboard",
    image: "/images/projects/hr-dashboard.png",
    tech: "Power BI • SQL • Excel",
    description:
      "Interactive HR dashboard analyzing employee attrition, workforce trends, salary insights and department performance.",
    github:
      "https://github.com/PratikBerad/HR-ANALYST-DASHBOARD",
  },
  {
    title: "Madhav E-Commerce Sales Dashboard",
    image: "/images/projects/sales-dashboard.png",
    tech: "Power BI • Data Visualization",
    description:
      "Sales analytics dashboard providing insights on revenue, customer behavior, product performance and business growth.",
    github:
      "https://github.com/PratikBerad/Power-BI-Dashboard-MADHAV-ECOMMERCE-DASHBOARD",
  },
  {
    title: "Customer Behavior Analysis",
    image: "/images/projects/customer-dashboard.png",
    tech: "Python • SQL • Power BI",
    description:
      "Data analysis project focused on customer patterns, purchasing trends and actionable business insights.",
    github:
      "https://github.com/PratikBerad",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20">

      <h2 className="text-4xl font-bold text-center mb-12">
        My Projects
      </h2>


      <div className="grid md:grid-cols-3 gap-8">

        {projects.map((project, index) => (

          <div
            key={index}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition"
          >

            <Image
              src={project.image}
              alt={project.title}
              width={500}
              height={300}
              className="w-full h-52 object-cover"
            />


            <div className="p-6">

              <h3 className="text-xl font-bold mb-2">
                {project.title}
              </h3>


              <p className="text-sm text-blue-600 mb-3">
                {project.tech}
              </p>


              <p className="text-gray-600 mb-5">
                {project.description}
              </p>


              <a
                href={project.github}
                target="_blank"
                className="inline-block bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800"
              >
                View GitHub
              </a>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}