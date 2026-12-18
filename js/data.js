/* Edita aquí tus textos. Cada idioma tiene las mismas claves. */
const D={
es:{
 nav:["Qué hago","Stack","Formación","Proyectos","Sobre mí","Contacto"],
 hero:["Prompts","Agentes de IA","Python","Java","Spring Boot","Docker"],learn:"Ing. Informática CBC, UBA (en curso)",
 badge:"Buenos Aires, remoto o presencial",
 roles:["Desarrollador junior de productos con IA","Prompts y agentes a medida del cliente","Respaldado por Java y Spring Boot"],
 lead:"Creo productos digitales con IA siguiendo los requisitos del cliente: prompts, agentes y APIs. Mi base es el backend con Java y Spring Boot, actualmente estudiante de Ingeniería Informática CBC UBA.",
 cv:"Descargar CV",talk:"Hablemos",
 svcT:"Qué hago",
 svc:[["Productos digitales a medida","Parto de lo que pide el cliente, lo convierto en una especificación clara y lo construyo, pruebo y entrego por etapas."],["Prompts y agentes","Diseño prompts con rol, contexto, formato y ejemplos, los pruebo y los mejoro. Uso agentes de IA para automatizar tareas y trabajar más rápido."],["Aprendo rápido","Armo mi propia ruta de estudio para cada tecnología: pruebas pequeñas, fallar pronto, corregir y repetir. Así cierro la brecha de aprendizaje en menos tiempo."],["Backend como respaldo","Java, Spring Boot, JWT, SQL y Docker me permiten llevar una idea con IA a una API real, segura y probada."]],
 about:"Sobre mí",
 aboutTxt:["Soy desarrollador junior y estudio Ingeniería Informática en la UBA. Me formé en Generation (bootcamp Java Full Stack) y tengo bachiller técnico en sistemas con el SENA.","Mi enfoque es crear productos con IA siguiendo lo que pide el cliente, y respaldarlos con código sólido. He construido APIs con JWT, bases SQL, pruebas con JUnit y Mockito, y Docker.","Trabajo con Scrum, Trello y Jira. Mi nivel de inglés es A2 y lo practico cada semana."],
 softT:"Cómo trabajo",
 soft:["Trabajo bajo presión","Scrum","Trello y Jira","Trabajo en equipo","Recibo feedback","Ganas de aprender"],
 stackT:"Stack",
 stack:[["IA aplicada",["Prompts","Agentes de IA","Python","FastAPI","APIs de LLM"]],["Backend, mi base",["Java","Spring Boot","Spring Security","JWT","JPA / Hibernate","WebFlux"]],["Datos y despliegue",["MySQL","PostgreSQL","Docker","AWS Amplify"]],["Calidad y equipo",["JUnit","Mockito","Postman","Git y GitHub"]],["Frontend",["HTML","CSS","JavaScript","Diseño responsive"]]],
 projT:"Proyectos",projS:"Cinco proyectos con código en GitHub. En cada uno cuento qué resuelve y cuál fue mi parte.",
 rl:"Mi parte",ghb:"Código",demo:"Demo",
 projects:[
  {n:"La Cafetalera (backend)",tag:"API REST con Spring Boot",d:"Propuesta para que caficultores vendan café con marca de origen y no dependan de intermediarios. La API tiene login con JWT, carrito, pedidos, compra, generación de facturas, CRUD y panel de administrador.",s:["Spring Boot","JWT","MySQL","JPA"],gh:"LaCafetaleraBackend"},
  {n:"La Cafetalera (frontend)",tag:"Tienda web responsive",d:"Tienda inspirada en la cultura cafetera colombiana, con diseño responsive y experiencia dinámica. Está desplegada en AWS Amplify.",s:["JavaScript","Bootstrap","UI/UX"],gh:"LaCafetalera",demo:"https://master.dj8nwub5371ae.amplifyapp.com/"},
  {n:"Verdeo API",tag:"Backend e-commerce",d:"Backend de comercio electrónico con autenticación JWT, carrito de compras, gestión de productos y seguridad con Spring Security.",s:["Spring Boot","PostgreSQL","Docker"],gh:"verdeo-api"},
  {n:"Sistema de franquicias",tag:"API reactiva",d:"API para gestionar franquicias con programación reactiva (Spring WebFlux), persistencia de datos y despliegue con Docker.",s:["WebFlux","Docker","SQL"],gh:"franchise-java-api"},
  {n:"GravityQ",tag:"Hackathon en equipo",d:"E-commerce de deportes acuáticos creado en un hackathon.",me:"Diseñé el esquema del CRUD. Aprendí a trabajar bajo presión y con paciencia dentro de un equipo.",s:["JavaScript","Bootstrap","Responsive"],gh:"Hackato-Room10"}
 ],
 eduT:"Formación",
 edu:[["Ingeniería Informática (en curso)","Universidad de Buenos Aires (UBA)"],["Desarrollador Java Full Stack Junior","Bootcamp intensivo, Generation"],["Bachiller técnico en sistemas","Colegio Guillermo León Valencia, convenio SENA"],["Fundamentos de programación","Ministerio TIC de Colombia"]],
 ctaT:"¿Hablamos?",ctaS:"Busco mi primera oportunidad como desarrollador junior de productos con IA o backend, en Buenos Aires, remoto o presencial.",
 t:{help:"Comandos: whoami, skills, projects, contact, lang, clear",who:"Sebastián Hernández. Backend Java junior en Buenos Aires. Estudio Python e IA.",contact:"ssshernandezperez@gmail.com",lang:"Idioma cambiado a English.",nf:"comando no encontrado: {c}. Escribe help"}
},
en:{
 nav:["What I do","Stack","Education","Projects","About","Contact"],
 hero:["Prompts","AI agents","Python","Java","Spring Boot","Docker"],learn:"Computer Engineering, UBA (in progress)",
 badge:"Buenos Aires, remote or on-site",
 roles:["Junior AI product developer","Prompts and agents built to client needs","Backed by Java and Spring Boot"],
 lead:"I build digital products with AI following the client's requirements: prompts, agents and APIs. My base is backend with Java and Spring Boot, and I study Computer Engineering at UBA.",
 cv:"Download CV",talk:"Let's talk",
 svcT:"What I do",
 svc:[["Custom digital products","I start from what the client asks, turn it into a clear specification, then build, test and deliver in stages."],["Prompts and agents","I design prompts with role, context, format and examples, then test and improve them. I use AI agents to automate tasks and work faster."],["I learn fast","I make my own study path for each technology: small tests, fail early, fix and repeat. This closes my learning gap in less time."],["Backend as my support","Java, Spring Boot, JWT, SQL and Docker let me take an AI idea to a real, secure and tested API."]],
 about:"About me",
 aboutTxt:["I am a junior developer and I study Computer Engineering at UBA. I did a Java Full Stack bootcamp at Generation and I have a technical high school degree in systems from SENA.","My focus is to build AI products following what the client asks, and to support them with solid code. I have built APIs with JWT, SQL databases, tests with JUnit and Mockito, and Docker.","I work with Scrum, Trello and Jira. My English level is A2 and I practice every week."],
 softT:"How I work",
 soft:["Work under pressure","Scrum","Trello and Jira","Teamwork","I accept feedback","Eager to learn"],
 stackT:"Stack",
 stack:[["Applied AI",["Prompts","AI agents","Python","FastAPI","LLM APIs"]],["Backend, my base",["Java","Spring Boot","Spring Security","JWT","JPA / Hibernate","WebFlux"]],["Data and deployment",["MySQL","PostgreSQL","Docker","AWS Amplify"]],["Quality and teamwork",["JUnit","Mockito","Postman","Git and GitHub"]],["Frontend",["HTML","CSS","JavaScript","Responsive design"]]],
 projT:"Projects",projS:"Five projects with code on GitHub. For each one I explain the problem and my part.",
 rl:"My part",ghb:"Code",demo:"Demo",
 projects:[
  {n:"La Cafetalera (backend)",tag:"REST API with Spring Boot",d:"A proposal for coffee growers to sell coffee under their own origin brand, without intermediaries. The API has JWT login, cart, orders, checkout, invoice generation, CRUD and an admin panel.",s:["Spring Boot","JWT","MySQL","JPA"],gh:"LaCafetaleraBackend"},
  {n:"La Cafetalera (frontend)",tag:"Responsive web store",d:"A store inspired by Colombian coffee culture, with responsive design and dynamic experience. It is deployed on AWS Amplify.",s:["JavaScript","Bootstrap","UI/UX"],gh:"LaCafetalera",demo:"https://master.dj8nwub5371ae.amplifyapp.com/"},
  {n:"Verdeo API",tag:"E-commerce backend",d:"E-commerce backend with JWT authentication, shopping cart, product management and Spring Security.",s:["Spring Boot","PostgreSQL","Docker"],gh:"verdeo-api"},
  {n:"Franchise system",tag:"Reactive API",d:"API to manage franchises with reactive programming (Spring WebFlux), data persistence and Docker deployment.",s:["WebFlux","Docker","SQL"],gh:"franchise-java-api"},
  {n:"GravityQ",tag:"Team hackathon",d:"A water sports e-commerce built in a hackathon.",me:"I designed the CRUD schema. I learned to work under pressure and with patience inside a team.",s:["JavaScript","Bootstrap","Responsive"],gh:"Hackato-Room10"}
 ],
 eduT:"Education",
 edu:[["Computer Engineering (in progress)","University of Buenos Aires (UBA)"],["Junior Java Full Stack Developer","Intensive bootcamp, Generation"],["Technical high school degree in systems","Colegio Guillermo León Valencia, SENA agreement"],["Programming fundamentals","Ministry of ICT, Colombia"]],
 ctaT:"Let's talk",ctaS:"I am looking for my first junior opportunity building AI products or backend, in Buenos Aires, remote or on-site.",
 t:{help:"Commands: whoami, skills, projects, contact, lang, clear",who:"Sebastián Hernández. Junior Java backend developer in Buenos Aires. Studying Python and AI.",contact:"ssshernandezperez@gmail.com",lang:"Idioma cambiado a Español.",nf:"command not found: {c}. Type help"}
}};
const GH="https://github.com/SebastianHernandezDev/";
