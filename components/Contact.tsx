export default function Contact() {
  return (
    <section id="contact" className="bg-[#111827] text-white py-24">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          Contact Me
        </h2>

        <div className="grid md:grid-cols-2 gap-12">

          {/* Left Side */}
          <div>

            <h3 className="text-2xl font-semibold mb-6 text-blue-400">
              Let's Connect
            </h3>

            <p className="text-gray-300 leading-8 mb-8">
              I'm actively looking for opportunities in Data Analytics,
              Business Intelligence, and Software Development.
              Feel free to contact me for internships,
              full-time roles, or collaborations.
            </p>

            <div className="space-y-6">

              <div>
                <h4 className="font-semibold text-blue-400">📧 Email</h4>
                <p className="text-gray-300">
                  pratikberad84@gmail.com
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-blue-400">💼 LinkedIn</h4>

                <a
                  href="https://www.linkedin.com/in/pratik-berad-256a85258/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-blue-400"
                >
                  linkedin.com/in/pratik-berad-256a85258
                </a>
              </div>

              <div>
                <h4 className="font-semibold text-blue-400">💻 GitHub</h4>

                <a
                  href="https://github.com/PratikBerad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-blue-400"
                >
                  github.com/PratikBerad
                </a>
              </div>

            </div>

          </div>

          {/* Right Side */}

          <form
            action="mailto:pratikberad84@gmail.com"
            method="POST"
            encType="text/plain"
            className="space-y-6"
          >

            <input
              type="text"
              name="Name"
              placeholder="Your Name"
              required
              className="w-full bg-[#1F2937] p-4 rounded-lg outline-none"
            />

            <input
              type="email"
              name="Email"
              placeholder="Your Email"
              required
              className="w-full bg-[#1F2937] p-4 rounded-lg outline-none"
            />

            <textarea
              name="Message"
              rows={6}
              placeholder="Your Message"
              required
              className="w-full bg-[#1F2937] p-4 rounded-lg outline-none"
            ></textarea>

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold transition"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}