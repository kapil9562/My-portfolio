import { useState } from 'react'
import { m } from "framer-motion";
import projects from '/src/data/data.js';
import { FaRocket } from "react-icons/fa";
import { FaRotate } from "react-icons/fa6";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { container, fadeIn, springUp } from '../../animation';

function Projects() {

  const [rotate, setRotate] = useState({});
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [showDescription, setShowDescription] = useState({});

  const openProject = (link) => {
    window.open(link, "_blank", "noopener,noreferrer");
  };

  const toggleRotate = (idx) => {
    setRotate((prev) => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  const toggleShowMore = (idx) => {
    setShowDescription((prev) => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  return (
    <section
      id="projects"
      aria-label="My Projects"
      className="flex flex-col py-15 px-5 lg:px-20 xl:px-40 scroll-mt-21"
    >

      {/* Heading Section */}
      <div className='justify-self-center items-center flex flex-col space-y-4'>

        <m.span
          variants={springUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-base tracking-wider uppercase bg-linear-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent font-bricolage"
        >
          my projects
        </m.span>
        <m.h2
          className="md:text-6xl sm:text-4xl text-3xl w-full flex justify-center items-center font-bold bg-linear-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent pb-2 underline-offset-4 decoration-2 font-bricolage relative gap-2 mt-2"
          variants={springUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <span className="text-[#f1f1f5]">Things I've</span> Built
          <div className="absolute top-full bg-linear-to-r from-pink-500 to-orange-500 h-1 w-15 rounded-r-full rounded-l-full" />
        </m.h2>

        <m.p
          className='xl:px-60 text-sm sm:text-[18px] text-center text-[#b3b3b3] font-medium sm:px-10 font-instrumentSans tracking-wide'
          variants={fadeIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          I design and build modern, responsive web applications that blend creativity with functionality. My goal is to craft seamless user experiences that are fast, intuitive, and visually engaging across all devices.
        </m.p>

      </div>

      {/* Projects Grid */}
      <m.div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 mt-10 gap-6 md:gap-8 justify-items-center perspective-1000">

        {projects?.slice(0, showAllProjects ? undefined : 3)?.map((project, idx) => {

          return (
            <m.div
              key={project?.id || idx}
              className="w-full h-fit perspective-distant cursor-pointer bg-transparent group"
              title={project?.title}

              initial="hidden"
              whileInView="show"
              viewport={{
                once: true,
                amount: 0.4,
              }}
              variants={{
                hidden: { opacity: 0, filter: "blur(8px)" },
                show: {
                  opacity: 1,
                  filter: "blur(0px)",
                  transition: {
                    duration: 0.6,
                    delay: Math.min(idx * 0.08, 0.4),
                    ease: [0.22, 1, 0.36, 1],
                  },
                },
              }}
            >
              {/* 3D wrapper */}
              <div
                className={`relative grid h-full w-full transition-transform duration-700 ease-in-out transform-3d ${rotate[idx] ? "transform-[rotateY(180deg)]" : "transform-[rotateY(0deg)]"
                  }`}
              >

                {/* BACK */}
                <div
                  className={`relative [grid-area:1/1] top-0 left-0 z-10 bg-black cursor-pointer h-full w-full flex flex-col justify-between rounded-2xl transition-all duration-300 backface-hidden transform-[rotateY(180deg)] ${rotate[idx] ? "opacity-100" : "opacity-0"
                    }`}
                  onClick={() => openProject(project?.live)}
                >
                  {/* rotating border */}
                  <div className="card__border"></div>

                  <div className='bg-black p-4 h-full w-full rounded-2xl flex flex-col justify-between'>
                    <div className="space-y-5">
                      <div className="w-full flex flex-row justify-between items-start">
                        <FaRocket className="text-orange-700 md:text-4xl text-2xl" />

                        <button
                          type="button"
                          aria-label={`Flip ${project.title} card`}
                          title={`Flip ${project.title} card`}
                          className="text-gray-100 hover:text-orange-400 xl:group-hover:pointer-events-auto xl:pointer-events-none xl:group-hover:opacity-100 xl:opacity-0 transition-opacity duration-200 p-1 rounded-lg font-medium cursor-pointer absolute top-3 right-3 z-50"
                          onClick={(e) => {
                            e.stopPropagation();
                            e.preventDefault();
                            toggleRotate(idx);
                            setShowDescription({});
                          }}
                        >
                          <FaRotate className="text-lg hover:text-orange-400 transition-transform duration-500 active:rotate-180 " />
                        </button>
                      </div>

                      <div className="card_title__container space-y-4">
                        <h3 className="lg:text-3xl md:text-2xl sm:text-xl text-2xl font-bold bg-linear-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent font-bricolage">
                          {project.title}
                        </h3>

                        <div className="relative text-gray-100 text-sm">
                          <div className="text-[#FFFFFF80] font-medium text-sm font-instrumentSans tracking-wide mb-2">
                            <div className="text-[#FFFFFF80] font-medium text-sm font-instrumentSans tracking-wide mb-2">
                              <p
                                className={`${showDescription[idx] ? "" : "line-clamp-2"
                                  }`}
                              >
                                {project.description}
                              </p>

                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  e.preventDefault();
                                  toggleShowMore(idx);
                                }}
                                className="text-gray-300 font-semibold"
                              >
                                {showDescription[idx] ? "less" : "more"}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-row flex-wrap gap-x-4 gap-y-1 text-sm">
                      {project.tools.map((tool, i) => (
                        <span
                          className="text-orange-600 font-instrumentSans tracking-wide"
                          key={i}
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    <div className="absolute right-0 bottom-0 p-4 pointer-events-none">
                      <span className="text-[#FFFFFF15] font-semibold text-8xl font-bricolage">
                        {project.year}
                      </span>
                    </div>
                  </div>
                </div>

                {/* FRONT */}
                <div
                  className="[grid-area:1/1] card relative p-0! backface-hidden"
                  onClick={() => openProject(project.live)}
                >

                  {/* rotating border */}
                  <div className="card__border"></div>

                  {/* Flip button */}
                  <button
                    type="button"
                    aria-label={`Flip ${project.title} card`}
                    title={`Flip ${project.title} card`}
                    className="text-gray-100 hover:text-orange-400 bg-gray-800/60 xl:group-hover:pointer-events-auto xl:pointer-events-none xl:group-hover:opacity-100 xl:opacity-0 transition-opacity duration-200 p-1 rounded-lg font-medium cursor-pointer absolute top-3 right-3 z-50"
                    onClick={(e) => {
                      e.stopPropagation();
                      e.preventDefault();
                      toggleRotate(idx);
                      setShowDescription({});
                    }}
                  >
                    <FaRotate className="text-lg active:rotate-180 transition-transform duration-500" />
                  </button>

                  {/* image */}
                  <div className="w-full overflow-hidden rounded-t-2xl">
                    <img
                      loading="lazy"
                      fetchPriority='auto'
                      decoding="async"
                      src={project.image}
                      width="748"
                      height="374"
                      alt={`${project.title} project preview`}
                      className="h-auto w-full object-cover align-top group-hover:scale-110 transition-transform duration-2000"
                    />
                  </div>

                  {/* content */}
                  <div className="flex flex-col gap-4 p-4">
                    <div className="card_title__container space-y-4">
                      <h3 className="md:text-2xl text-xl font-bold text-gray-100 font-bricolage line-clamp-1">
                        {project.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      aria-label={`Explore ${project.title}`}
                      title={`Explore ${project.title}`}
                      className="button border-2 border-pink-400 rounded-l-full rounded-r-full font-semibold flex flex-row justify-center items-center gap-4 font-instrumentSans"
                      onClick={(e) => {
                        e.stopPropagation();
                        openProject(project.live);
                      }}
                    >
                      <FaArrowUpRightFromSquare className='pointer-events-none' />
                      <span className='pointer-events-none'>Explore</span>
                    </button>
                  </div>
                </div>
              </div>
            </m.div>
          );
        })}

      </m.div>

      <button
        onClick={() => setShowAllProjects(!showAllProjects)}
        className='font-bold hover:underline font-instrumentSans bg-linear-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent mt-5 self-start'
      >
        {showAllProjects ? "Show Less" : "Show All"}
      </button>

    </section>
  )
}

export default Projects