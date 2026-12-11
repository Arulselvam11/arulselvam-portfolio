
export type Certification = {
  name: string;
  issuer: string;
  issued: string;
  credentialUrl?: string;
  certificateFile?: string;
};

export const certifications: Certification[] = [
  {
    name: "SQL (Advanced)",
    issuer: "HackerRank",
    issued: "August 2026",
    credentialUrl:
      "https://www.hackerrank.com/certificates/a4252a48aa2f",
  },
  {
    name: "Python Essentials 1",
    issuer: "Cisco Networking Academy with OpenEDG Python Institute",
    issued: "June 2025",
    certificateFile:
    "/certificates/python_essestial_one.pdf",
  },
  {
    name: "Introduction to Front End Development",
    issuer: "Simplilearn",
    issued: "June 2025",
    certificateFile:
    "/certificates/introduction-to-front-end-development.pdf",

  },
];

