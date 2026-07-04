import React from 'react';
import ReactTypingEffect from 'react-typing-effect';
import Tilt from 'react-parallax-tilt';
import profileImage from '../../assets/profile2.png';

const About = () => {
  return (
    <section
      id="about"
      className="py-4 px-[7vw] md:px-[7vw] lg:px-[20vw] font-sans mt-16 md:mt-24 lg:mt-32"
    >
      <div className="flex flex-col-reverse md:flex-row justify-between items-center">
        {/* Left Side */}
        <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">
          {/* Greeting */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 leading-tight">
            Hi, I am
          </h1>
          {/* Name */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Baddam Pranav Kumar Reddy
          </h2>
          {/* Skills Heading with Typing Effect */}
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-[#8245ec] leading-tight">
  <span className="text-white">I am a </span>

  <ReactTypingEffect
    text={[
      "Full Stack Developer",
      "MERN Stack Developer",
      "Next.js Developer",
      "Java Developer",
      "Salesforce Developer",
      "Software Engineer",
    ]}
    speed={100}
    eraseSpeed={50}
    typingDelay={500}
    eraseDelay={2000}
    cursorRenderer={(cursor) => (
      <span className="text-[#8245ec]">{cursor}</span>
    )}
  />
</h3>

{/* About Me */}

<p className="text-base sm:text-lg md:text-lg text-gray-400 mb-10 mt-8 leading-relaxed">
  I am a passionate <span className="text-white font-semibold">Full Stack Developer</span> and
  final-year B.Tech Computer Science student with a strong interest in building
  modern, scalable, and user-centric web applications. I specialize in the
  <span className="text-white font-semibold"> MERN Stack</span>,
  <span className="text-white font-semibold"> Next.js</span>,
  <span className="text-white font-semibold"> TypeScript</span>, and
  <span className="text-white font-semibold"> Java</span>, while continuously
  expanding my expertise in
  <span className="text-white font-semibold"> Spring Boot</span>,
  <span className="text-white font-semibold"> Salesforce</span>, and
  <span className="text-white font-semibold"> AI-powered applications</span>.
  I enjoy solving real-world problems through clean code, responsive user
  interfaces, and high-performance software solutions.
</p>

{/* Resume Button */}

<a
  href="/resume/Baddam-Pranav-Kumar-Reddy.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-block text-white py-3 px-8 rounded-full mt-5 text-lg font-bold transition duration-300 transform hover:scale-105"
  style={{
    background: "linear-gradient(90deg, #8245ec, #a855f7)",
    boxShadow:
      "0 0 5px #8245ec, 0 0 25px rgba(130,69,236,0.6), 0 0 45px rgba(130,69,236,0.4)",
  }}
>
  Download Resume
</a>
          
        </div>
        {/* Right Side */}
        <div className="md:w-1/2 flex justify-center md:justify-end">
          <Tilt
            className="w-48 h-48 sm:w-64 sm:h-64 md:w-[30rem] md:h-[30rem] border-4 border-purple-700 rounded-full"
            tiltMaxAngleX={20}
            tiltMaxAngleY={20}
            perspective={1000}
            scale={1.05}
            transitionSpeed={1000}
            gyroscope={true}
          >
            <img
              src={profileImage}
              alt="Pranav Reddy"
              className="w-full h-full rounded-full object-cover drop-shadow-[0_10px_20px_rgba(130,69,236,0.5)]"
            />
          </Tilt>
        </div>
      </div>
    </section>
  );
};

export default About;
