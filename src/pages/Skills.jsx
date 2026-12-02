
import React, { useEffect, useRef } from "react";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaAws,
  FaPython,
} from "react-icons/fa";

import {
  SiMongodb,
  SiExpress,
  SiMysql,
  SiGraphql,
  SiPostman,
  SiTailwindcss,
  SiDjango,
  SiBootstrap,
  SiMui,
  SiSupabase,
  SiFigma,
} from "react-icons/si";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const skillGroups = [
  {
    title: "Frontend Development",
    description: "Building responsive and interactive user interfaces",
    skills: [
      { icon: <FaHtml5 />, name: "HTML5", color: "#e34c26" },
      { icon: <FaCss3Alt />, name: "CSS3", color: "#264de4" },
      { icon: <FaJs />, name: "JavaScript", color: "#f0db4f" },
      { icon: <FaReact />, name: "React.js", color: "#61DBFB" },
      { icon: <SiTailwindcss />, name: "Tailwind CSS", color: "#38BDF8" },
      { icon: <SiBootstrap />, name: "Bootstrap", color: "#7952B3" },
      { icon: <SiMui />, name: "Material UI", color: "#007FFF" },
    ],
  },

  {
    title: "Backend Development",
    description: "Developing APIs and server-side applications",
    skills: [
      { icon: <FaNodeJs />, name: "Node.js", color: "#68a063" },
      { icon: <SiExpress />, name: "Express.js", color: "#ffffff" },
      { icon: <SiGraphql />, name: "GraphQL", color: "#E535AB" },
    ],
  },

  {
    title: "Database & Backend Services",
    description: "Working with databases and backend services",
    skills: [
      { icon: <SiMongodb />, name: "MongoDB", color: "#4DB33D" },
      { icon: <SiMysql />, name: "MySQL", color: "#00758F" },
      { icon: <SiSupabase />, name: "Supabase", color: "#3ECF8E" },
    ],
  },

  {
    title: "Tools, Design & Cloud",
    description: "Development tools, UI design and cloud technologies",
    skills: [
      { icon: <FaGitAlt />, name: "Git", color: "#f34f29" },
      { icon: <FaGithub />, name: "GitHub", color: "#ffffff" },
      { icon: <SiPostman />, name: "Postman", color: "#FF6C37" },
      { icon: <FaAws />, name: "AWS", color: "#FF9900" },
      { icon: <SiFigma />, name: "Figma", color: "#F24E1E" },
    ],
  },

  {
    title: "Familiar Technologies",
    description: "Technologies explored during academic learning",
    skills: [
      { icon: <FaPython />, name: "Python", color: "#3776AB" },
      { icon: <SiDjango />, name: "Django", color: "#44B78B" },
    ],
  },
];

function Skills() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".skill-category",
        {
          y: 35,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );

      gsap.fromTo(
        ".skill-card",
        {
          scale: 0.9,
          opacity: 0,
        },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          stagger: 0.06,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <style>{`
        .skills-section {
          background: var(--navy);
          padding: 100px 0;
        }

        .skills-subtitle {
          color: var(--text-muted, #9ca9bd);
          font-size: 0.95rem;
          text-align: center;
          margin: -15px auto 55px;
          max-width: 550px;
          line-height: 1.7;
        }

        .skill-category {
          margin-bottom: 38px;
        }

        .skill-category-header {
          margin-bottom: 20px;
        }

        .skill-category-title {
          font-family: var(--syne);
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text);
          margin-bottom: 6px;
        }

        .skill-category-description {
          color: var(--text-muted, #9ca9bd);
          font-size: 0.82rem;
          margin: 0;
        }

        .skill-grid {
          display: grid;
          grid-template-columns: repeat(
            auto-fill,
            minmax(145px, 1fr)
          );
          gap: 15px;
        }

        .skill-card {
          min-height: 125px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 13px;
          padding: 20px 12px;
          background: rgba(255,255,255,0.035);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px;
          transition: all 0.3s ease;
          cursor: default;
        }

        .skill-card:hover {
          transform: translateY(-7px);
          background: rgba(255,255,255,0.07);
          border-color: var(--skill-color);
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }

        .skill-icon {
          font-size: 2.3rem;
          color: var(--skill-color);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.3s ease;
        }

        .skill-card:hover .skill-icon {
          transform: scale(1.15);
        }

        .skill-card-name {
          font-family: var(--syne);
          font-size: 0.82rem;
          font-weight: 700;
          color: var(--text);
          text-align: center;
          letter-spacing: 0.02em;
        }

        @media (max-width: 576px) {
          .skills-section {
            padding: 75px 0;
          }

          .skill-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
          }

          .skill-card {
            min-height: 110px;
            padding: 15px 8px;
          }

          .skill-icon {
            font-size: 2rem;
          }

          .skill-category {
            margin-bottom: 30px;
          }
        }
      `}</style>

      <section
        id="skills"
        className="skills-section panel"
        ref={sectionRef}
      >
        <div className="container">

          <h2 className="section-heading">
            Tech <span>Stack</span>
          </h2>

          <p className="skills-subtitle">
            Technologies and tools I use to build modern,
            responsive and scalable web applications.
          </p>

          {skillGroups.map((group) => (
            <div className="skill-category" key={group.title}>

              <div className="skill-category-header">
                <h3 className="skill-category-title">
                  {group.title}
                </h3>

                <p className="skill-category-description">
                  {group.description}
                </p>
              </div>

              <div className="skill-grid">
                {group.skills.map((skill) => (
                  <div
                    className="skill-card"
                    key={skill.name}
                    style={{
                      "--skill-color": skill.color,
                    }}
                  >
                    <span className="skill-icon">
                      {skill.icon}
                    </span>

                    <span className="skill-card-name">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>

            </div>
          ))}

        </div>
      </section>
    </>
  );
}

export default Skills;
