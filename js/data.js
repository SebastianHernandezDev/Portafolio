/* Edita aquí tus textos. Ambos idiomas tienen las mismas claves.
   lv: 0 = experiencia práctica, 1 = menos profundidad, 2 = en aprendizaje. */
const GH="https://github.com/SebastianHernandezDev/";
const D={
es:{
 title:"Sebastián Hernández | Software Developer, Backend y IA aplicada",
 desc:"Software Developer junior en Buenos Aires. Backend con Java y Spring Boot, y orientación hacia IA aplicada con Python.",
 nav:["Qué aporto","Stack","Formación","Proyectos","Sobre mí","Contacto"],
 badge:"Disponible en Buenos Aires, remoto o presencial",
 roles:["Software Developer | Backend & Applied AI","APIs REST con Java y Spring Boot","Aprendiendo Python y modelos de lenguaje"],
 lead:"Desarrollador de software enfocado en backend y soluciones con inteligencia artificial. Construyo APIs REST con Java y Spring Boot, con autenticación, bases de datos y Docker. Ahora amplío mis conocimientos en Python, automatización e integración de modelos de lenguaje para desarrollar soluciones prácticas y escalables.",
 hero:["Java","Spring Boot","JWT","PostgreSQL","Docker","JUnit"],learn:"Aprendiendo: Python e IA aplicada",
 cv:"ver_cv.pdf",talk:"contactar()",
 lv:["Experiencia práctica","Menos profundidad","En aprendizaje"],
 svcT:"Qué aporto",
 svc:[["APIs y servicios backend","Diseño y construyo APIs REST con Java y Spring Boot: capas, validación, persistencia con JPA y pruebas con JUnit y Mockito.",0],["Autenticación y bases de datos","Implemento login con JWT y Spring Security, y modelo datos en MySQL y PostgreSQL.",0],["Integración de servicios","Conecto el backend con un frontend y con servicios externos, y lo empaqueto con Docker.",0],["Automatización con Python","Estoy explorando scripts en Python para automatizar tareas repetitivas.",1],["Modelos de lenguaje en aplicaciones","Estoy aprendiendo a llamar APIs de LLM desde un servicio con FastAPI. Todavía no tengo un proyecto terminado.",1]],
 stackT:"Stack",
 stack:[{lv:0,t:"Backend",a:["Java","Spring Boot","Spring Security","JWT","JPA / Hibernate","Spring WebFlux","APIs REST"]},{lv:0,t:"Datos y herramientas",a:["MySQL","PostgreSQL","Docker","Git y GitHub","Postman","JUnit","Mockito"]},{lv:0,t:"Frontend",a:["HTML","CSS","JavaScript","Bootstrap","Diseño responsive"]},{lv:1,t:"Menos profundidad",a:["MongoDB (proyectos de práctica)","Trello","Jira"]},{lv:2,t:"Aprendiendo ahora",a:["Python","FastAPI","APIs de LLM","Prompt engineering","Agentes de IA","Automatización","Procesamiento de datos"]}],
 eduT:"Formación",
 edu:[["Ingreso a Ingeniería Informática (CBC)","Universidad de Buenos Aires (UBA)"],["Bootcamp Full Stack Java","Generation"],["Técnico en Sistemas","Formación vinculada al SENA"],["Fundamentos de programación","Ministerio TIC de Colombia"]],
 projT:"Proyectos",projS:"Cuatro proyectos con código en GitHub. En cada uno explico el problema, la solución y mi parte.",
 pbl:"Problema",rl:"Mi parte",ghb:"Código",demo:"Demo",
 projects:[
  {hl:1,n:"La Cafetalera",tag:"E-commerce full stack en equipo",pb:"Los caficultores venden su café a través de intermediarios y les cuesta construir su propia marca.",d:"Tienda de café colombiano de origen: catálogo, carrito, compra transaccional con control de stock, facturas y panel de administrador. API REST con login JWT y roles, pruebas de integración, Docker y CI con GitHub Actions. Desplegada en Render y Vercel, con cuentas demo para simular una compra completa.",me:"Proyecto de un equipo de cinco personas con metodología Scrum: sprints, tablero de tareas y revisiones. Fui quien más aportó al frontend y después reestructuré el backend (seguridad JWT con roles, compra transaccional y pruebas) y desplegué el proyecto.",s:["Spring Boot","Spring Security","JWT","JPA","Docker","JavaScript","Bootstrap","Scrum"],links:[["Demo","https://lacafetalera.vercel.app/"],["API (Swagger)","https://lacafetalera-api.onrender.com/swagger-ui.html"],["Código backend","LaCafetaleraBackend"],["Código frontend","LaCafetalera"]]},
  {hl:1,n:"Verdeo API",tag:"Backend de e-commerce",d:"Backend de comercio electrónico con autenticación JWT, carrito de compras, gestión de productos y seguridad con Spring Security.",s:["Spring Boot","PostgreSQL","Docker"],gh:"verdeo-api"},
  {n:"Sistema de franquicias",tag:"API reactiva",d:"API para gestionar franquicias con programación reactiva usando Spring WebFlux. Incluye persistencia de datos y despliegue con Docker.",s:["WebFlux","Docker","SQL"],gh:"franchise-java-api"},
  {n:"GravityQ",tag:"Hackathon en equipo",d:"E-commerce de deportes acuáticos creado durante un hackathon.",me:"Diseñé el esquema del CRUD y trabajé en equipo bajo presión de tiempo.",s:["JavaScript","Bootstrap","Responsive"],gh:"Hackato-Room10"}
 ],
 planT:"Próximo proyecto",
 plan:{n:"AI Workflow Automation",tag:"Proyecto planificado",st:"Todavía no tiene código, repositorio ni demo.",d:"Una aplicación que recibe documentos o mensajes y extrae información estructurada con un modelo de lenguaje.",steps:["Recibir documentos o mensajes","Procesar la información con Python","Llamar a una API de LLM","Extraer datos estructurados","Validar los resultados","Guardar en PostgreSQL","Exponer los resultados con FastAPI"],s:["Python","FastAPI","PostgreSQL","API de LLM","Docker"]},
 about:"Sobre mí",
 aboutTxt:["Soy desarrollador de software junior. Estudié Técnico en Sistemas (vinculado al SENA) y el bootcamp Full Stack Java de Generation. Ahora estoy en el proceso de ingreso a Ingeniería Informática en la UBA.","Construí cuatro proyectos de backend y full stack: APIs con JWT, bases de datos SQL, programación reactiva con WebFlux y pruebas con JUnit y Mockito. En el hackathon de GravityQ diseñé el esquema del CRUD dentro de un equipo.","Estoy orientando mi carrera hacia la IA aplicada. Aprendo Python, FastAPI y APIs de modelos de lenguaje, y voy a documentar el proceso en un proyecto público. Mi nivel de inglés es A2 y lo estoy mejorando."],
 softT:"Metodología y herramientas",
 soft:["Scrum","Trello","Jira","Git y GitHub"],
 ctaT:"¿Hablamos?",ctaS:"Busco mi primera oportunidad como desarrollador de software junior, con foco en backend e IA aplicada, en Buenos Aires, remoto o presencial.",
 t:{boot:["> system.boot()","> cargando módulos: backend, apis, bases_de_datos...","[████████████████] 100%","> formación: ingreso a Ingeniería Informática (CBC) @ UBA","> base: [java, spring_boot, docker]","> aprendiendo: [python, fastapi, llm_apis]","> estado: online"],help:"Comandos: whoami, skills, projects, contact, lang, clear",who:"Sebastián Hernández. Software Developer, backend y IA aplicada, en Buenos Aires.",contact:"ssshernandezperez@gmail.com",lang:"Idioma cambiado a English.",nf:"comando no encontrado: {c}. Escribe help"}
},
en:{
 title:"Sebastián Hernández | Software Developer, Backend and Applied AI",
 desc:"Junior software developer in Buenos Aires. Backend with Java and Spring Boot, moving toward applied AI with Python.",
 nav:["What I offer","Stack","Education","Projects","About","Contact"],
 badge:"Available in Buenos Aires, remote or on-site",
 roles:["Software Developer | Backend & Applied AI","REST APIs with Java and Spring Boot","Learning Python and language models"],
 lead:"Software developer focused on backend and AI solutions. I build REST APIs with Java and Spring Boot, with authentication, databases and Docker. Now I am learning Python, automation and language model integration to build practical and scalable solutions.",
 hero:["Java","Spring Boot","JWT","PostgreSQL","Docker","JUnit"],learn:"Learning: Python and applied AI",
 cv:"view_cv.pdf",talk:"init_contact()",
 lv:["Hands-on experience","Less depth","Learning now"],
 svcT:"What I offer",
 svc:[["Backend APIs and services","I design and build REST APIs with Java and Spring Boot: layers, validation, JPA persistence and tests with JUnit and Mockito.",0],["Authentication and databases","I implement login with JWT and Spring Security, and I model data in MySQL and PostgreSQL.",0],["Service integration","I connect the backend to a frontend and to external services, and I package it with Docker.",0],["Automation with Python","I am exploring Python scripts to automate repetitive tasks.",1],["Language models in applications","I am learning to call LLM APIs from a FastAPI service. I do not have a finished project yet.",1]],
 stackT:"Stack",
 stack:[{lv:0,t:"Backend",a:["Java","Spring Boot","Spring Security","JWT","JPA / Hibernate","Spring WebFlux","REST APIs"]},{lv:0,t:"Data and tools",a:["MySQL","PostgreSQL","Docker","Git and GitHub","Postman","JUnit","Mockito"]},{lv:0,t:"Frontend",a:["HTML","CSS","JavaScript","Bootstrap","Responsive design"]},{lv:1,t:"Less depth",a:["MongoDB (practice projects)","Trello","Jira"]},{lv:2,t:"Learning now",a:["Python","FastAPI","LLM APIs","Prompt engineering","AI agents","Automation","Data processing"]}],
 eduT:"Education",
 edu:[["Admission to Computer Engineering (CBC)","University of Buenos Aires (UBA)"],["Full Stack Java bootcamp","Generation"],["Systems Technician","Training linked to SENA"],["Programming fundamentals","Ministry of ICT, Colombia"]],
 projT:"Projects",projS:"Four projects with code on GitHub. For each one I explain the problem, the solution and my part.",
 pbl:"Problem",rl:"My part",ghb:"Code",demo:"Demo",
 projects:[
  {hl:1,n:"La Cafetalera",tag:"Full stack e-commerce, team project",pb:"Coffee growers sell through intermediaries and find it hard to build their own brand.",d:"Colombian origin coffee store: catalog, cart, transactional checkout with stock control, invoices and an admin panel. REST API with JWT login and roles, integration tests, Docker and CI on GitHub Actions. Deployed on Render and Vercel, with demo accounts to simulate a full purchase.",me:"Built by a team of five using Scrum: sprints, task board and reviews. I was the main contributor to the frontend, and later I restructured the backend (JWT security with roles, transactional checkout and tests) and deployed the project.",s:["Spring Boot","Spring Security","JWT","JPA","Docker","JavaScript","Bootstrap","Scrum"],links:[["Demo","https://lacafetalera.vercel.app/"],["API (Swagger)","https://lacafetalera-api.onrender.com/swagger-ui.html"],["Backend code","LaCafetaleraBackend"],["Frontend code","LaCafetalera"]]},
  {hl:1,n:"Verdeo API",tag:"E-commerce backend",d:"E-commerce backend with JWT authentication, shopping cart, product management and Spring Security.",s:["Spring Boot","PostgreSQL","Docker"],gh:"verdeo-api"},
  {n:"Franchise system",tag:"Reactive API",d:"API to manage franchises with reactive programming using Spring WebFlux. It includes data persistence and Docker deployment.",s:["WebFlux","Docker","SQL"],gh:"franchise-java-api"},
  {n:"GravityQ",tag:"Team hackathon",d:"Water sports e-commerce built during a hackathon.",me:"I designed the CRUD schema and worked in a team under time pressure.",s:["JavaScript","Bootstrap","Responsive"],gh:"Hackato-Room10"}
 ],
 planT:"Next project",
 plan:{n:"AI Workflow Automation",tag:"Planned project",st:"It has no code, repository or demo yet.",d:"An application that receives documents or messages and extracts structured information with a language model.",steps:["Receive documents or messages","Process the information with Python","Call an LLM API","Extract structured data","Validate the results","Save to PostgreSQL","Expose the results with FastAPI"],s:["Python","FastAPI","PostgreSQL","LLM API","Docker"]},
 about:"About me",
 aboutTxt:["I am a junior software developer. I studied Systems Technician (linked to SENA) and the Full Stack Java bootcamp at Generation. Now I am in the admission process for Computer Engineering at UBA.","I built four backend and full stack projects: APIs with JWT, SQL databases, reactive programming with WebFlux and tests with JUnit and Mockito. In the GravityQ hackathon I designed the CRUD schema inside a team.","I am moving my career toward applied AI. I study Python, FastAPI and language model APIs, and I will document the process in a public project. My English level is A2 and I am improving it."],
 softT:"Methods and tools",
 soft:["Scrum","Trello","Jira","Git and GitHub"],
 ctaT:"Let us talk",ctaS:"I am looking for my first junior software developer role, focused on backend and applied AI, in Buenos Aires, remote or on-site.",
 t:{boot:["> system.boot()","> loading modules: backend, apis, databases...","[████████████████] 100%","> education: admission to Computer Engineering (CBC) @ UBA","> base: [java, spring_boot, docker]","> learning: [python, fastapi, llm_apis]","> status: online"],help:"Commands: whoami, skills, projects, contact, lang, clear",who:"Sebastián Hernández. Software Developer, backend and applied AI, in Buenos Aires.",contact:"ssshernandezperez@gmail.com",lang:"Idioma cambiado a Español.",nf:"command not found: {c}. Type help"}
}};