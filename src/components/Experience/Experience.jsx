import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import ExperienceCard from "./ExperienceCard";

import {
  FaBrain,
  FaMobileAlt,
  FaCode,
  FaLaptopHouse,
  FaBuilding,
} from "react-icons/fa";
import { FaMoneyBillTrendUp } from "react-icons/fa6";

function Experience() {
  const experiences = [
    {
      icon: FaMoneyBillTrendUp,

      role: "SDE Intern",

      company: "Incred Money",

      duration: "Sept 2026 - Present",

      mode: {
  type: "On-site",
  icon: FaBuilding,
},

      highlights: [
        "Contributing to the development of financial technology platforms across broking, mutual funds, and internal partner management systems.",
        "Developed and integrated a Forgot Password module to enhance authentication and account recovery workflows.",
        "Worked on Vulnerability Assessment and Penetration Testing (VAPT) tasks to identify and address potential application security vulnerabilities.",
        "Building and maintaining backend services using Node.js, NestJS, and the MERN stack.",
        "Gained hands-on experience with Golang for backend development and service-oriented architectures"
      ],
    },

    {
      icon: FaBrain,

      role: "NLP Project Trainee",

      company: "Demos Foundation for Research in Humanities",

      duration: "Jul 2025 – Jun 2026",

      mode: {
  type: "Hybrid",
  icon: FaLaptopHouse,
},

      highlights: [
        "Developed an intelligent news article analysis platform using modern NLP techniques.",
        "Implemented Named Entity Recognition (NER) and entity relationship extraction.",
        "Built a modular pipeline integrating NER, normalization, and summarization.",
        "Improved extraction accuracy using hybrid rule-based and ML approaches.",
      ],
    },

    {
      icon: FaMobileAlt,

      role: "Android Application Development Intern",

      company: "Remote Data Exchange",

      duration: "Feb 2025 – May 2025",

      mode: {
  type: "Hybrid",
  icon: FaLaptopHouse,
},

      highlights: [
        "Developed an Android application for real-time employee tracking.",
        "Implemented secure authentication using WhatsApp OTP and face recognition.",
        "Improved employee tracking reliability and authentication workflow.",
      ],
    },

    {
      icon: FaCode,

      role: "Java WAD Intern",

      company: "Krios Info Solutions Pvt. Ltd.",

      duration: "Dec 2024 – Jan 2025",

      mode: {
  type: "On-site",
  icon: FaBuilding,
},

      highlights: [
        "Developed backend services for M-Krishi, a web platform for an Assam-based NGO.",
        "Led backend development using Java and Spring Boot.",
        "Integrated REST APIs with frontend components in a four-member team.",
      ],
    },
  ];

  return (
    <Section id="experience">
      <SectionHeading
        subtitle="Where I've Worked"
        title="Experience"
      />

      <div className="space-y-8">
        {experiences.map((experience) => (
          <ExperienceCard
            key={`${experience.company}-${experience.role}`}
            {...experience}
          />
        ))}
      </div>
    </Section>
  );
}

export default Experience;
