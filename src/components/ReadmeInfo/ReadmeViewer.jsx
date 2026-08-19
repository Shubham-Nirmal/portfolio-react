import React, { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import ReadmeContent from "./Info.md?raw";

const CopyButton = ({ label, text }) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  return (
    <button
      onClick={copyToClipboard}
      className={`ml-4 px-3 py-1 text-sm font-medium rounded transition-all duration-200 ${
        copied
          ? "bg-green-600 text-white"
          : "bg-gray-700 text-white hover:bg-gray-600"
      }`}
    >
      {copied ? "Copied!" : `Copy ${label}`}
    </button>
  );
};

const ReadmeViewer = () => {
  const [markdown, setMarkdown] = useState("");

  useEffect(() => {
    setMarkdown(ReadmeContent);
  }, []);

  const info = {
    name: {
      label: "Name",
      text: "Shubham Nirmal",
      link: "https://www.linkedin.com/in/shubhamnirmal36/",
    },
    email: {
      label: "Email",
      text: "shubhamnirmal2612@gmail.com",
      link: "mailto:shubhamnirmal2612@gmail.com",
    },
    phone: {
      label: "Phone",
      text: "+91 7875573370",
    },
    location: {
      label: "Location",
      text: "Chhatrapati Sambhajinagar, Maharashtra, India",
    },
    links: [
      { label: "GitHub", url: "https://github.com/Shubham-Nirmal" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/shubhamnirmal36/" },
    ],
  };

  const education = [
    {
      schoolName: "Dr. Babasaheb Ambedkar Marathwada University, Chhatrapati Sambhajinagar",
      degree: "Bachelor of Computer Science (BCS)",
      year: "2022 – 2025",
      major: "Computer Science",
      percentage: "7.9 / 10 GPA",
    },
    {
      schoolName: "Maharashtra State Board",
      degree: "Higher Secondary Education",
      year: "2020 – 2022",
      major: "—",
      percentage: "77.40%",
    },
    {
      schoolName: "Maharashtra State Board",
      degree: "Secondary Education",
      year: "2019 – 2020",
      major: "—",
      percentage: "74.20%",
    },
  ];

  const experience = [
    {
      title: "Odoo Developer",
      company: "KalzTech Pvt. Ltd.",
      location: "",
      duration: "Oct 2025 – Present",
      achievements: [
        "Customized and developed modules in Odoo 18 and Odoo 19 using Python, XML, and Odoo ORM.",
        "Developed backend business logic, model extensions, computed fields, and automated workflows.",
        "Created and customized XML views, menus, actions, security groups, and access control rules.",
        "Designed and modified QWeb PDF reports, including HR and payroll reports.",
        "Worked with PostgreSQL for database management and data manipulation.",
        "Developed and customized portal functionality, controllers, and website features.",
        "Debugged server-side issues using logs and optimized module performance.",
        "Used Git, GitHub, and Linux for version control, deployment, and team collaboration.",
        "Worked closely with functional consultants to understand business requirements and deliver customized ERP solutions.",
      ],
      link: { label: "GitHub", url: "https://github.com/Shubham-Nirmal" },
    },
    {
      title: "Frontend Developer Intern",
      company: "WorldDoor Infotech Pvt. Ltd.",
      location: "",
      duration: "Jun 2025 – Sep 2025",
      achievements: [
        "Developed responsive web applications using React.js, JavaScript, HTML, and CSS.",
        "Built reusable UI components and improved website responsiveness across different devices.",
        "Converted UI designs into interactive and user-friendly web pages.",
        "Integrated frontend components with backend APIs.",
        "Improved website performance, fixed UI bugs, and enhanced user experience.",
        "Used Git and GitHub for version control and collaborated with the development team.",
        "Deployed web applications using Netlify.",
      ],
      link: { label: "GitHub", url: "https://github.com/Shubham-Nirmal" },
    },
  ];

  return (
    <div className="p-4 mt-12 bg-white dark:bg-black text-gray-900 dark:text-white min-h-screen transition-colors duration-500">
      <div className="flex flex-col gap-6 h-full">
        {/* Personal Information in Two Columns */}
        <div className="md:w-full bg-gray-100 dark:bg-gray-900 rounded p-6 max-h-full">
          <h2 className="text-3xl font-bold mb-4">Personal Information</h2>
          <div className="grid grid-cols-2 gap-3">
            {[info.name, info.email, info.phone, info.location].map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 p-4 rounded mb-3 transition"
              >
                {item.link ? (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 text-xl font-semibold"
                  >
                    {item.text}
                  </a>
                ) : (
                  <span className="text-xl font-semibold">{item.text}</span>
                )}
                <CopyButton label={item.label} text={item.text} />
              </div>
            ))}
          </div>
        </div>

        {/* Profile Links in Two Columns */}
        <div className="md:w-full bg-gray-100 dark:bg-gray-900 rounded p-6 max-h-full">
          <h3 className="text-2xl font-semibold mb-4">🔗 Profiles</h3>
          <div className="grid grid-cols-2 gap-3">
            {info.links.map((link) => (
              <div
                key={link.label}
                className="flex items-center justify-between bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 p-3 rounded transition"
              >
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 underline"
                >
                  {link.label}
                </a>
                <CopyButton label={link.label} text={link.url} />
              </div>
            ))}
          </div>
        </div>

        {/* Education Section */}
        <div className="md:w-full bg-gray-100 dark:bg-gray-900 rounded p-6 ">
          <h3 className="text-2xl font-semibold mb-4">🎓 Education</h3>
          {education.map((edu, index) => (
            <div
              key={index}
              className="bg-gray-200 dark:bg-gray-800 p-4 rounded mb-3 transition hover:bg-gray-300 dark:hover:bg-gray-700"
            >
              <h4 className="text-xl font-semibold">{edu.degree}</h4>
              <div className="flex items-center justify-between">
                <p className="text-gray-600 dark:text-gray-300">{edu.schoolName}</p>
                <CopyButton label={""} text={edu.schoolName} /> 
              </div>
              <p className="text-gray-500 dark:text-gray-400">{edu.year} | {edu.major}</p>
              <div className="flex items-center justify-between">
                <p className="text-gray-600 dark:text-gray-300">{edu.percentage}</p>
                <CopyButton label={""} text={edu.percentage} /> 
              </div>
            </div>
          ))}
        </div>

        {/* Experience Section */}
        <div className="md:w-full bg-gray-100 dark:bg-gray-900 rounded p-6 max-h-full">
          <h3 className="text-2xl font-semibold mb-4">💼 Experience</h3>
          {experience.map((exp, index) => (
            <div
              key={index}
              className="bg-gray-200 dark:bg-gray-800 p-4 rounded mb-3 transition hover:bg-gray-300 dark:hover:bg-gray-700"
            >
            
              <div className="flex items-center justify-between">
                <h4 className="text-xl font-semibold">{exp.title}</h4>
                <CopyButton label={""} text={exp.title} /> 
              </div>

              <div className="flex items-center justify-between">
                 {exp.company && <p className="text-gray-600 dark:text-gray-300">{exp.company}</p>}
                 {exp.company && <CopyButton label={""} text={exp.company} />}
              </div>
              {exp.location && <p className="text-gray-500 dark:text-gray-400">{exp.location}</p>}
              <p className="text-gray-500 dark:text-gray-400">{exp.duration}</p>
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 mt-2">
                {exp.achievements.map((achievement, i) => (
                  <div className="flex items-center justify-between">
                    <li key={i}>{achievement}</li>
                    <CopyButton label={""} text={achievement} />
                  </div>
                  
                ))}
              </ul>
              {exp.link && (
                <a
                  href={exp.link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 underline mt-2 inline-block"
                >
                  {exp.link.label}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReadmeViewer;