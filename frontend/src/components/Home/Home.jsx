import { ReactTyped } from "react-typed";
import { m } from "framer-motion";
import {
  Container
} from "/src/animation";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { fadeUp } from "../../animation";
import { FiDownload } from "react-icons/fi";

function Home() {

  const icons = [
    { icon: <FaGithub size={28} />, link: "https://github.com/kapil9562" },
    { icon: <FaInstagram size={28} />, link: "https://www.instagram.com/the_nameiskapil" },
    { icon: <FaLinkedin size={28} />, link: "https://www.linkedin.com/in/kapil-adhikari9562" }
  ];

  const handleClick = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <section id="home" className="flex flex-col md:flex-row pb-5 min-h-[calc(100dvh-84px)]">
        {/* IMAGE */}
        <m.div
          className="flex items-center justify-center w-full md:w-[50%] p-2 transform-gpu"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          <m.img
            src="/pfp.webp"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            alt="Kapil Adhikari Full Stack Developer"
            className="object-contain w-90 md:w-110 lg:w-[70%] transform-gpu"
            animate={{ y: [0, -15, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </m.div>

        {/* TEXT */}
        <m.div
          className="w-full md:w-[50%] p-2 flex flex-col items-center md:items-start justify-center space-y-4 text-center md:text-start md:pb-0 pb-10"
          variants={Container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}>

          <h1 className="sr-only">
            Kapil Adhikari - Full Stack Developer
          </h1>
          <m.h2
            className="md:text-5xl text-4xl font-bold text-white transform-gpu font-bricolage"
            variants={fadeUp}
            viewport={{ once: true }}
          >
            Hey, I'm{" "}
            <span className="md:text-6xl text-5xl font-bold bg-linear-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">
              Kapil
            </span>
          </m.h2>

          <m.h2
            className="text-2xl font-bold text-white transform-gpu font-bricolage"
            variants={fadeUp}
            viewport={{ once: true }}
          >
            I'm{" "}
            <span className="bg-linear-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent font-bold transform-gpu">
              <ReactTyped
                strings={["a Full Stack Developer", "an App Developer"]}
                typeSpeed={150}
                backSpeed={100}
                loop
              />
              <span className="sr-only">
                Full Stack Developer and App Developer
              </span>
            </span>
          </m.h2>

          <div className="text-lg text-gray-400 leading-relaxed w-[90%] xl:w-[75%] font-instrumentSans">
            <m.article
              variants={fadeUp}
              viewport={{ once: true }}
              className="inline transform-gpu"
            >
              Passionate about creating modern, responsive, and user-friendly applications.{" "}
            </m.article>

            <m.article
              variants={fadeUp}
              viewport={{ once: true }}
              className="inline transform-gpu"
            >
              I specialize in building scalable web apps, elegant front-end designs, and efficient mobile experiences.
            </m.article>
          </div>

          {/* SOCIAL ICONS */}
          <m.div
            variants={fadeUp}
            viewport={{ once: true }}
            className="flex space-x-4 transform-gpu"
          >
            {icons.map((item, idx) => (
              <div
                key={idx}
                onClick={() => handleClick(item.link)}
                className="transform-gpu"
              >
                <div
                  className="h-12 w-12 rounded-full border-2 border-[#FC5464]
                  flex items-center justify-center text-[#FC5464]
                  hover:bg-[#FC5464] hover:text-white hover:-translate-y-1
                  transition-all duration-300 ease-in-out cursor-pointer
                  active:text-white active:scale-95 active:bg-[#FC5464]"
                >
                  {item?.icon}
                </div>
              </div>
            ))}
          </m.div>

          {/* DOWNLOAD BUTTON */}
          <m.a
            href="/Kapil_Adhikari_Resume.pdf" download
            aria-label="Get Kapil Adhikari Resume"
            title="Get Kapil Adhikari Resume"
            className="transform-gpu px-4 py-2 bg-linear-to-r from-pink-500 to-orange-500 text-white rounded-lg flex items-center gap-2 cursor-pointer transition-[scale] duration-300 active:scale-95 will-change-transform
            border-2 border-[#F83C90] shadow-xl shadow-[#6D4300]/50"
            variants={fadeUp}
            viewport={{ once: true }}
          >
            <FiDownload />

            <span className="font-instrumentSans">
              Download Resume
            </span>
          </m.a>

        </m.div>

      </section>
    </>
  );
}

export default Home;