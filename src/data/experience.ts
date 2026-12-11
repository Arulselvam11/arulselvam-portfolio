
export type ExperienceItem = {
  role: string;
  company: string;
  employmentType: string;
  period: string;
  location: string;
  description: string[];
};

export const experiences: ExperienceItem[] = [
  {
    role: "Software Engineer Intern",
    company: "ASTEP India",
    employmentType: "Full-time",
    period: "March 2025 – August 2025",
    location: "Bengaluru, Karnataka",
    description: [
      "Developed responsive web application features using Python, HTML, CSS and JavaScript.",
      "Assisted with Generative AI API and REST API integrations.",
      "Worked with Git, Agile development practices, debugging and technical documentation.",
    ],
  },
  {
    role: "Business Development Executive",
    company: "Shriram General Insurance Co. Ltd.",
    employmentType: "Part-time",
    period: "December 2023 – June 2024",
    location: "Nellore, Andhra Pradesh",
    description: [
      "Identified and pursued new business opportunities.",
      "Developed sales plans to support revenue targets.",
      "Built and maintained relationships with existing and potential clients.",
    ],
  },
];
