// Portfolio Data

const portfolioData = {

  name: "Hi, I'm Dinesh",

  tagline: "Web Developer | Designer | Learner",

  profilePic: "https://i.ibb.co/hRqzCj7C/profile.jpg", // your image link

  about: "I am a passionate web developer who enjoys creating clean, modern, and user-friendly websites. I love learning new technologies and improving my skills every day.",

  projects: [

    "Portfolio Website – A personal portfolio to showcase my work.",

    "Blog Website – A simple blogging platform with articles.",

    "E-commerce Demo – A small online store demo project."

  ],

  skills: ["HTML", "CSS", "JavaScript", "Responsive Design"],

  contact: {

    email: "dinesh@example.com",

    linkedin: "https://linkedin.com/in/dinesh",

    github: "https://github.com/dinesh"

  }

};

// Insert Header

document.getElementById("name").textContent = portfolioData.name;

document.getElementById("tagline").textContent = portfolioData.tagline;

document.getElementById("profile-pic").src = portfolioData.profilePic;

// Generate Portfolio Sections

const portfolio = document.getElementById("portfolio");

function createSection(title, content) {

  const section = document.createElement("section");

  const heading = document.createElement("h2");

  heading.textContent = title;

  section.appendChild(heading);

  section.appendChild(content);

  portfolio.appendChild(section);

}

// About Section

const aboutPara = document.createElement("p");

aboutPara.textContent = portfolioData.about;

createSection("About Me", aboutPara);

// Projects Section

const projectList = document.createElement("ul");

portfolioData.projects.forEach(proj => {

  const li = document.createElement("li");

  li.textContent = proj;

  projectList.appendChild(li);

});

createSection("Projects", projectList);

// Skills Section

const skillsList = document.createElement("ul");

portfolioData.skills.forEach(skill => {

  const li = document.createElement("li");

  li.textContent = skill;

  skillsList.appendChild(li);

});

createSection("Skills", skillsList);

// Contact Section

const contactDiv = document.createElement("div");

contactDiv.innerHTML = `

  <p>Email: <a href="mailto:${portfolioData.contact.email}">${portfolioData.contact.email}</a></p>

  <p>LinkedIn: <a href="${portfolioData.contact.linkedin}" target="_blank">${portfolioData.contact.linkedin}</a></p>

  <p>GitHub: <a href="${portfolioData.contact.github}" target="_blank">${portfolioData.contact.github}</a></p>

`;

createSection("Contact Me", contactDiv);