const skillCategories = {
  languages: [
    ["Python","python"], ["Java","openjdk"], ["JavaScript","javascript"], ["TypeScript","typescript"],
    ["Go","go"], ["C++","cplusplus"], ["SQL","mysql"], ["HTML","html5"], ["CSS","css"],
    ["Node.js","nodedotjs"], ["Next.js","nextdotjs"], ["React","react"], ["Angular","angular"],
    ["Spring Boot","springboot"], ["Django","django"], ["FastAPI","fastapi"], ["Flask","flask"],
    ["REST APIs","openapiinitiative"], ["Microservices","kubernetes"]
  ],
  cloud: [
    ["AWS","amazonwebservices"], ["Azure","microsoftazure"], ["GCP","googlecloud"], ["Docker","docker"],
    ["GitHub Actions","githubactions"], ["Azure DevOps","azuredevops"], ["Git","git"], ["Linux","linux"],
    ["Datadog","datadog"], ["CloudWatch","amazoncloudwatch"], ["CI/CD","cicd"]
  ],
  data: [
    ["PostgreSQL","postgresql"], ["MongoDB","mongodb"], ["DynamoDB","amazondynamodb"], ["Redis","redis"],
    ["FAISS","meta"], ["Tableau","tableau"], ["JIRA","jira"], ["Pytest","pytest"], ["JUnit","junit5"],
    ["Postman","postman"], ["Snyk","snyk"]
  ],
  ai: [
    ["Claude API","anthropic"], ["Claude Code","anthropic"], ["OpenAI API","openai"], ["LangChain","langchain"],
    ["Ollama","ollama"], ["vLLM","vllm"], ["Cursor","cursor"], ["GitHub Copilot","githubcopilot"],
    ["Machine Learning","machinelearning"], ["Prompt Engineering","promptengineering"]
  ]
};

const deviconMap = {
  python: "python/python-original.svg",
  openjdk: "java/java-original.svg",
  javascript: "javascript/javascript-original.svg",
  typescript: "typescript/typescript-original.svg",
  go: "go/go-original.svg",
  cplusplus: "cplusplus/cplusplus-original.svg",
  mysql: "mysql/mysql-original.svg",
  html5: "html5/html5-original.svg",
  css: "css3/css3-original.svg",
  nodedotjs: "nodejs/nodejs-original.svg",
  nextdotjs: "nextjs/nextjs-original.svg",
  react: "react/react-original.svg",
  angular: "angularjs/angularjs-original.svg",
  springboot: "spring/spring-original.svg",
  django: "django/django-plain.svg",
  fastapi: "fastapi/fastapi-original.svg",
  flask: "flask/flask-original.svg",
  postgresql: "postgresql/postgresql-original.svg",
  mongodb: "mongodb/mongodb-original.svg",
  redis: "redis/redis-original.svg",
  docker: "docker/docker-original.svg",
  kubernetes: "kubernetes/kubernetes-original.svg",
  linux: "linux/linux-original.svg",
  git: "git/git-original.svg",
  githubactions: "githubactions/githubactions-original.svg",
  amazonwebservices: "amazonwebservices/amazonwebservices-original.svg",
  googlecloud: "googlecloud/googlecloud-original.svg",
  microsoftazure: "azure/azure-original.svg",
  terraform: "terraform/terraform-original.svg",
  pytest: "pytest/pytest-original.svg",
  junit5: "junit/junit-original.svg"
};

const skillLogoUrl = slug => {
  if (slug === "amazondynamodb") return "https://cdn.jsdelivr.net/npm/simple-icons@v14/icons/amazondynamodb.svg";
  if (slug === "amazoncloudwatch") return "https://cdn.jsdelivr.net/npm/simple-icons@v14/icons/amazoncloudwatch.svg";
  if (slug === "azuredevops") return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuredevops/azuredevops-original.svg";
  if (slug === "servicenow") return "https://www.google.com/s2/favicons?domain=servicenow.com&sz=128";
  if (slug === "palantir") return "https://cdn.simpleicons.org/palantir";
  if (["cicd", "promptengineering", "agenticsystems", "machinelearning"].includes(slug)) {
    return `assets/skill-${slug}.svg`;
  }
  if (slug === "tableau") return "https://www.google.com/s2/favicons?domain=tableau.com&sz=128";
  if (slug === "openai") return "https://www.google.com/s2/favicons?domain=openai.com&sz=128";
  if (deviconMap[slug]) return `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${deviconMap[slug]}`;
  return `https://cdn.simpleicons.org/${slug}`;
};

const skillList = document.getElementById("skill-list");
const skillTabs = [...document.querySelectorAll(".skill-tab")];

function renderSkills(category) {
  skillList.innerHTML = skillCategories[category].map(([name, slug]) =>
    `<div class="skill"><img class="skill-logo" src="${skillLogoUrl(slug)}" alt="${name}" /><span>${name}</span></div>`
  ).join("");
  skillList.setAttribute("aria-labelledby", `tab-${category}`);
}

skillTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    skillTabs.forEach(item => {
      const selected = item === tab;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    renderSkills(tab.dataset.category);
  });
});

renderSkills("languages");

const experience = [
  ["Software Developer","CBRE Digital & Technology","https://www.google.com/s2/favicons?domain=cbre.com&sz=128","Feb 2024 – Jul 2026",
    ["Architected CBRE Smart Search, an LLM-powered natural-language-to-SQL assistant using Claude and DynamoDB.",
     "Designed and operated 15+ Java and Spring Boot REST microservices, improving data retrieval time.",
     "Built GitHub Actions CI/CD pipelines and JUnit tests with 99% coverage."],
    ["Rising Star Award","Java","Spring Boot","Claude","DynamoDB","AWS","Datadog"]],
  ["Software Developer Intern","Evolvus Solutions","https://www.google.com/s2/favicons?domain=evolvus.com&sz=128","Oct 2023 – Feb 2024",
    ["Built a generative AI chatbot using LangChain, OpenAI, Docker, and Azure DevOps."],
    ["LangChain","OpenAI","Docker","Azure DevOps"]],
  ["Software Developer Intern","ServiceNow","https://www.google.com/s2/favicons?domain=servicenow.com&sz=128","May 2023 – Jul 2023",
    ["Won the ServiceNow Hackathon as part of a team of five by developing a <strong>Generative AI</strong>-powered <strong>natural language query (NLQ)</strong> filtering feature for presentational lists in configurable workspaces, replacing slow field-operator-value filtering for complex queries.",
     "Built the <strong>NLQ</strong> search bar as a custom <strong>UI Builder</strong> component on the <strong>Seismic</strong> framework, implementing action handlers, event handlers, and event mappings, and integrating it with the List component and condition builder so generated filters populate and apply to the list.",
     "Implemented <strong>Data Brokers</strong>, <strong>Client Scripts</strong>, and client states, plus a <strong>Scripted REST API</strong> and <strong>Script Includes</strong>, to send HTTP requests from the UI Builder page to the Gen AI service and return filter results to the UI.",
     "Cloned the <strong>CSM/FSM Workspaces</strong> page and sideloaded the NLQ demo page into it; resolved component-to-script integration issues and demoed the solution end to end to mentors and manager."],
    ["ServiceNow","JavaScript","Generative AI","Natural Language Query (NLQ)","UI Builder","Seismic","Data Brokers","Client Scripts","Scripted REST API","Script Includes","CSM/FSM Workspaces"]]
];

document.getElementById("experience-list").innerHTML = experience.map(([title,company,logo,date,bullets,tags]) => {
  return `<article class="experience-item">
    <div class="experience-heading">
      <div class="company-mark"><img src="${logo}" alt="${company}" /></div>
      <div>
        <div class="experience-title-line"><h3>${title}</h3><span class="experience-date">${date}</span></div>
        <p class="company">${company}</p>
      </div>
    </div>
    <ul>${bullets.map(bullet => `<li>${bullet}</li>`).join("")}</ul>
    <div class="tags">${tags.map(tag => `<span class="tag project-tech">${tag}</span>`).join("")}</div>
  </article>`;
}).join("");

const achievements = [
  ["Rising Star Award","CBRE Digital & Technology · 2025","https://www.google.com/s2/favicons?domain=cbre.com&sz=128",
    [["Java","openjdk"],["Spring Boot","springboot"],["Claude","anthropic"],["DynamoDB","amazondynamodb"],["AWS","amazonwebservices"]]],
  ["Winner, UTG Hackathon","ServiceNow · Team of 5","https://www.google.com/s2/favicons?domain=servicenow.com&sz=128",
    [["JavaScript","javascript"],["UI Builder","servicenow"],["REST APIs","openapiinitiative"],["Prompt Engineering","promptengineering"]]],
  ["Top 3 Finalist, CBRE Innovate","Property Guardian · 2026 · Selected from 160 teams","https://www.google.com/s2/favicons?domain=cbre.com&sz=128",
    [["Palantir AIP & Foundry","palantir"],["Angular","angular"],["Agentic AI","agenticsystems"]]],
  ["6th Prize","Snyk × AWS × Guild.ai Hackathon · AgentBreaker","https://cdn.simpleicons.org/snyk",
    [["Python","python"],["FastAPI","fastapi"],["pytest","pytest"],["Snyk","snyk"]],
    "https://github.com/shivanisam/Agentbreaker","https://agentbreaker-shivani.onrender.com/"]
];

document.getElementById("achievement-list").innerHTML = achievements.map(([title,detail,logo,technologies,githubUrl,demoUrl]) =>
  `<article>
    <div class="achievement-heading">
      <div class="achievement-mark"><img src="${logo}" alt="" /></div>
      <div><h3>${title}</h3><p>${detail}</p></div>
    </div>
    <div class="achievement-techs">
      <div class="achievement-tech-list">${technologies.map(([name,slug]) =>
        `<span class="achievement-tech project-tech">${name}</span>`
      ).join("")}</div>
      ${githubUrl || demoUrl ? `<div class="achievement-links">
        ${githubUrl ? `<a href="${githubUrl}" target="_blank" rel="noreferrer"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.07.07l2-2a5 5 0 0 0-7.07-7.07l-1.15 1.15M14 11a5 5 0 0 0-7.07-.07l-2 2A5 5 0 0 0 12 20l1.15-1.15"/></svg>GitHub</a>` : ""}
        ${demoUrl ? `<a href="${demoUrl}" target="_blank" rel="noreferrer"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.07.07l2-2a5 5 0 0 0-7.07-7.07l-1.15 1.15M14 11a5 5 0 0 0-7.07-.07l-2 2A5 5 0 0 0 12 20l1.15-1.15"/></svg>Website</a>` : ""}
      </div>` : ""}
    </div>
  </article>`
).join("");

const projects = [
  ["SupportForge: AI Support Investigator","assets/supportforge.svg","Illustration of the SupportForge local AI support console","Evidence-backed support agent for GPU systems. I contributed <strong>FastAPI</strong> authentication, sandboxing, secret redaction, and security auditing, with <strong>Ollama</strong> and <strong>NVIDIA</strong> supporting local investigation workflows in <strong>Docker</strong>.","Dell × NVIDIA Hackathon",
    [["Python","python"],["FastAPI","fastapi"],["Ollama","ollama"],["Docker","docker"],["NVIDIA","nvidia"]],
    "https://github.com/shivanisam/Supportforge","GitHub",null,null],
  ["StayEasy Vacation Rentals","assets/stayeasy.svg","Illustration of the StayEasy vacation rental booking app","Team vacation-rental app for discovering and managing vacation homes. I built host listing APIs and screens with <strong>React</strong>, <strong>Node.js</strong>, and <strong>Express</strong>, backed by <strong>MySQL</strong>, geocoding, availability, and a host analytics dashboard on <strong>AWS</strong>.","Host Listings · Availability · Analytics",
    [["React","react"],["Node.js","nodedotjs"],["Express","express"],["MySQL","mysql"],["AWS","amazonwebservices"]],
    "https://github.com/shivanisam/VaccationRentalApp","GitHub",null,null],
  ["AI-Powered Supply Chain Optimization","assets/supply-chain.svg","Illustration of the AI-powered supply-chain operations dashboard","Enterprise platform for demand forecasting, risk review, and inventory transfers across <strong>6,000</strong> product-store series. The active model produced <strong>28</strong>-day forecasts with <strong>14.6%</strong> weekly WAPE versus <strong>19.4%</strong> for the seasonal-naive baseline. I built the <strong>Java</strong> and <strong>Spring Boot</strong> API, <strong>Keycloak</strong> identity integration, approval and audit workflows, and risk and transfer logic, with a <strong>React</strong> dashboard and <strong>Terraform</strong>-managed infrastructure.","Demand Forecasting · Risk · Approvals",
    [["Java","openjdk"],["Spring Boot","springboot"],["Keycloak","keycloak"],["React","react"],["Terraform","terraform"]],
    "https://github.com/shivanisam/272-supply-chain-ai","GitHub",null,null],
  ["ServiceNow Navigation AI Search","assets/servicenow-search.svg","Illustration of AI-powered ServiceNow navigation search","Built robust <strong>Generative AI</strong> search across <strong>ServiceNow UI Builder</strong> navigation modules. I used <strong>JavaScript</strong>, <strong>REST APIs</strong>, and metadata-grounded <strong>Prompt Engineering</strong> to handle misspellings and find the closest module.","Winner · UTG Hackathon · ServiceNow",
    [["ServiceNow UI Builder","servicenow"],["JavaScript","javascript"],["REST APIs","openapiinitiative"],["Prompt Engineering","promptengineering"]],
    null,null,null,null],
  ["Property Guardian","assets/property-guardian.svg","An original visual of a property-risk monitoring dashboard","Agentic AI risk orchestrator for property monitoring, live alerts, and approve/dismiss workflows. The experience combines <strong>Palantir AIP &amp; Foundry</strong>, <strong>Angular</strong>, and <strong>Agentic AI</strong> to help teams investigate and act on emerging property risks.","CBRE Innovate 2026 · Top 3 finalist",
    [["Palantir AIP & Foundry","palantir"],["Angular","angular"],["Agentic AI","agenticsystems"]],
    null,null,null,null],
  ["AgentBreaker: AI Security Game","assets/agentbreaker.svg","An original visual of a game interface with a protected AI agent","Browser game that teaches AI security through interactive scenarios covering prompt injection, MCP tool poisoning, and command injection. Built with <strong>Python</strong> and <strong>FastAPI</strong>, tested with <strong>pytest</strong>, and informed by <strong>Snyk</strong> security practices.","6th Prize · Snyk × AWS × Guild.ai",
    [["Python","python"],["FastAPI","fastapi"],["pytest","pytest"],["Snyk","snyk"]],
    "https://github.com/shivanisam/Agentbreaker","GitHub",
    "https://agentbreaker-shivani.onrender.com/","Play live demo"]
];

document.getElementById("project-list").innerHTML = projects.map(([title,image,alt,desc,award,technologies,githubUrl,githubLabel,demoUrl,demoLabel]) =>
  `<article class="project">
    <div class="project-visual"><img class="project-image" src="${image}" alt="${alt}" /></div>
    <div class="project-body">
      <h3>${title}</h3>
      <p>${desc}</p>
      <div class="tags"><span class="tag">${award}</span></div>
      <div class="project-links">
        ${githubUrl ? `<a class="project-github" href="${githubUrl}" target="_blank" rel="noreferrer">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.07.07l2-2a5 5 0 0 0-7.07-7.07l-1.15 1.15M14 11a5 5 0 0 0-7.07-.07l-2 2A5 5 0 0 0 12 20l1.15-1.15"/></svg>${githubLabel}
        </a>` : ""}
        ${demoUrl ? `<a class="project-demo" href="${demoUrl}" target="_blank" rel="noreferrer">${demoLabel}</a>` : ""}
      </div>
      <div class="project-technologies">
        <div class="achievement-tech-list">${technologies.map(([name]) =>
          `<span class="project-tech">${name}</span>`
        ).join("")}</div>
      </div>
    </div>
  </article>`
).join("");

const navButtons = [...document.querySelectorAll(".nav-button")];
const panels = [...document.querySelectorAll(".panel")];

navButtons.forEach(button => {
  button.addEventListener("click", () => {
    const target = document.getElementById(button.dataset.section);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});


const observer = new IntersectionObserver(entries => {
  const visible = entries
    .filter(entry => entry.isIntersecting)
    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (!visible) return;
  navButtons.forEach(button =>
    button.classList.toggle("active", button.dataset.section === visible.target.id)
  );
}, { rootMargin: "-20% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] });

panels.forEach(panel => observer.observe(panel));

document.getElementById("theme").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

async function sendEmail(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.getElementById("email-status");
  const submitButton = form.querySelector('button[type="submit"]');
  const submitLabel = submitButton.querySelector("span");
  const originalLabel = submitLabel.textContent;
  const payload = Object.fromEntries(new FormData(form).entries());

  submitButton.disabled = true;
  submitLabel.textContent = "Sending...";
  status.dataset.state = "pending";
  status.textContent = "Sending your message...";
  status.hidden = false;

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const result = await response.json();

    if (!response.ok) {
      status.dataset.state = "error";
      status.textContent = result.message || "Your message could not be sent. Please email shivaninaikoti7@gmail.com.";
      return false;
    }

    status.dataset.state = "success";
    status.textContent = "Your message has been sent. Thank you for reaching out!";
    form.reset();
  } catch (error) {
    console.error("Contact form submission failed", error);
    status.dataset.state = "error";
    status.textContent = "Your message could not be sent. Please email shivaninaikoti7@gmail.com.";
  } finally {
    submitButton.disabled = false;
    submitLabel.textContent = originalLabel;
  }

  return false;
}
