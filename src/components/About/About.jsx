import React from "react";
import ReactTypingEffect from "react-typing-effect";
import { FaGithub, FaLinkedin, FaDownload, FaUser } from "react-icons/fa";
import profileImage from "../../assets/profile2.png";

const About = () => {
  return (
    <section
      id="about"
      className="py-4 px-6 sm:px-7 md:px-10 lg:px-20 font-sans mt-16 md:mt-24 lg:mt-32 max-w-screen-xl mx-auto"
    >
      {/* CENTERED PROFILE BLOCK */}
      <div className="flex flex-col items-center text-center">
        <div className="mb-4">
          <div className="w-40 h-40 sm:w-52 sm:h-52 md:w-56 md:h-56 border-4 border-purple-700 rounded-full overflow-hidden flex items-center justify-center mx-auto">
            <img
              src={profileImage}
              alt="Sutej Reddy"
              className="object-contain object-center w-full h-full rounded-full drop-shadow-[0_10px_10px_rgba(120,50,200,0.5)]"
            />
          </div>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 leading-tight">
          Hi, I am
        </h1>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
          P. Sutej Reddy
        </h2>
        <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-[#8245ec] leading-tight">
          <span className="text-white">A </span>
          <ReactTypingEffect
            text={["Fullstack Developer"]}
            speed={100}
            eraseSpeed={50}
            typingDelay={500}
            eraseDelay={2000}
            cursorRenderer={(cursor) => (
              <span className="text-[#8245ec]">{cursor}</span>
            )}
          />
        </h3>
        {/* Social Icons */}
        <div className="flex justify-center space-x-8 text-3xl mb-6 text-pink-400">
          <a
            href="https://github.com/SutejReddyPudiparthi"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-white transition"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/pudiparthisutejreddy/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-white transition"
          >
            <FaLinkedin />
          </a>
        </div>
        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center sm:space-x-6 mb-8 space-y-4 sm:space-y-0 w-full max-w-md">
          <a
            href="#contact"
            className="px-8 py-3 border-2 border-[#8245ec] rounded-full text-white font-bold text-lg transition hover:bg-[#8245ec]/80 flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            <FaUser />
            CONTACT ME
          </a>
          <a
            href="https://drive.google.com/file/d/1NpX3J7iGzFqcN9tPEVPgjxsM59CGkQs2/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 rounded-full text-lg font-bold text-white transition bg-gradient-to-r from-[#8245ec] to-pink-400 hover:from-pink-400 hover:to-[#8245ec] flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            GET RESUME
            <FaDownload />
          </a>
        </div>
      </div>
      {/* WHO I AM full-width row */}
      <div className="w-full mt-12 px-4 sm:px-0">
        <h3 className="text-xl font-bold text-blue-300 mb-3">WHO I AM?</h3>
        <p className="w-full text-gray-300 text-base sm:text-lg md:text-lg leading-relaxed text-justify">
          A dynamic software developer with strong foundation in full stack
          development, specializing in Java and React frameprojects. Equipped
          with a B.Tech degree in Artificial Intelligence and Data Science,
          proficient in building scalable web applications, and integrating
          backend solutions with responsive, user-friendly UIs. Experienced in
          database management, API security with JWT, and cloud deployment using
          Docker and AWS. Demonstrated ability through projects that showcase
          both frontend technologies and backend systems. Adept at delivering
          robust software solutions, and continuously improving technical and
          problem-solving skills for impactful digital transformation.
        </p>
      </div>
    </section>
  );
};

export default About;
