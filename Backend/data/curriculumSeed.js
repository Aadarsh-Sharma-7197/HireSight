// Seed data for Indian university curricula
// Run once on server startup or via a separate seed script

export const curriculumSeedData = [
  // ─────────────────────────────────────────────────
  // AKTU — B.Tech CSE
  // ─────────────────────────────────────────────────
  {
    university: "Dr. A.P.J. Abdul Kalam Technical University",
    universityCode: "AKTU",
    course: "B.Tech",
    branch: "Computer Science and Engineering",
    year: 1,
    version: "2024-25",
    subjects: [
      {
        name: "Engineering Mathematics - I",
        code: "KAS101",
        topics: ["Matrices", "Eigenvalues & Eigenvectors", "Differential Calculus", "Partial Derivatives", "Series", "Vector Calculus"],
      },
      {
        name: "Engineering Physics",
        code: "KAS101T",
        topics: ["Wave Optics", "Quantum Mechanics Basics", "Lasers", "Semiconductor Physics", "Electromagnetic Theory"],
      },
      {
        name: "Programming for Problem Solving (C)",
        code: "KCS101",
        topics: ["C Syntax", "Data Types", "Control Flow", "Functions", "Arrays", "Pointers", "File Handling", "Recursion"],
      },
      {
        name: "Engineering Chemistry",
        code: "KAS201",
        topics: ["Chemical Bonding", "Electrochemistry", "Polymers", "Corrosion", "Water Treatment"],
      },
      {
        name: "Basic Electrical Engineering",
        code: "KEE101",
        topics: ["Ohm's Law", "Kirchhoff's Laws", "AC Circuits", "Transformers", "Electrical Safety"],
      },
    ],
  },
  {
    university: "Dr. A.P.J. Abdul Kalam Technical University",
    universityCode: "AKTU",
    course: "B.Tech",
    branch: "Computer Science and Engineering",
    year: 2,
    version: "2024-25",
    subjects: [
      {
        name: "Data Structures",
        code: "KCS301",
        topics: ["Arrays", "Linked Lists", "Stacks", "Queues", "Trees (BST, AVL)", "Heaps", "Graphs", "Hashing", "Sorting Algorithms"],
      },
      {
        name: "Object Oriented Programming (C++/Java)",
        code: "KCS302",
        topics: ["Classes & Objects", "Inheritance", "Polymorphism", "Encapsulation", "Templates", "Exception Handling", "STL"],
      },
      {
        name: "Discrete Mathematics",
        code: "KAS301",
        topics: ["Set Theory", "Logic", "Graph Theory", "Combinatorics", "Boolean Algebra", "Relations & Functions"],
      },
      {
        name: "Digital Electronics",
        code: "KEC301",
        topics: ["Logic Gates", "Combinational Circuits", "Sequential Circuits", "Flip-flops", "Counters", "Memory"],
      },
      {
        name: "Computer Organization & Architecture",
        code: "KCS401",
        topics: ["CPU Design", "Instruction Sets", "Memory Hierarchy", "Cache", "Pipelining", "I/O Organization"],
      },
      {
        name: "Engineering Mathematics - III",
        code: "KAS301",
        topics: ["Fourier Series", "Laplace Transform", "Z-Transform", "Statistics & Probability", "Numerical Methods"],
      },
    ],
  },
  {
    university: "Dr. A.P.J. Abdul Kalam Technical University",
    universityCode: "AKTU",
    course: "B.Tech",
    branch: "Computer Science and Engineering",
    year: 3,
    version: "2024-25",
    subjects: [
      {
        name: "Database Management Systems",
        code: "KCS501",
        topics: ["ER Model", "Relational Algebra", "SQL & PL/SQL", "Normalization", "Transactions", "Indexing", "NoSQL Basics"],
      },
      {
        name: "Operating Systems",
        code: "KCS502",
        topics: ["Process Management", "CPU Scheduling", "Deadlocks", "Memory Management", "Virtual Memory", "File Systems", "Linux"],
      },
      {
        name: "Computer Networks",
        code: "KCS503",
        topics: ["OSI Model", "TCP/IP", "IP Addressing", "Routing Protocols", "DNS", "HTTP/HTTPS", "Socket Programming"],
      },
      {
        name: "Theory of Automata",
        code: "KCS504",
        topics: ["DFA/NFA", "Regular Expressions", "Context-Free Grammar", "Pushdown Automata", "Turing Machine", "Decidability"],
      },
      {
        name: "Software Engineering",
        code: "KCS505",
        topics: ["SDLC Models", "Agile/Scrum", "Requirements Engineering", "UML Diagrams", "Testing", "Project Management"],
      },
      {
        name: "Design & Analysis of Algorithms",
        code: "KCS503",
        topics: ["Asymptotic Notations", "Divide & Conquer", "Dynamic Programming", "Greedy Algorithms", "Graph Algorithms", "NP-Completeness"],
      },
    ],
  },
  {
    university: "Dr. A.P.J. Abdul Kalam Technical University",
    universityCode: "AKTU",
    course: "B.Tech",
    branch: "Computer Science and Engineering",
    year: 4,
    version: "2024-25",
    subjects: [
      {
        name: "Compiler Design",
        code: "KCS601",
        topics: ["Lexical Analysis", "Parsing", "Syntax-Directed Translation", "Intermediate Code", "Code Optimization", "Code Generation"],
      },
      {
        name: "Machine Learning",
        code: "KCS071",
        topics: ["Supervised Learning", "Unsupervised Learning", "Linear/Logistic Regression", "Decision Trees", "SVM", "Neural Networks", "Clustering", "Model Evaluation"],
      },
      {
        name: "Cloud Computing",
        code: "KCS072",
        topics: ["Cloud Models (IaaS/PaaS/SaaS)", "AWS/Azure/GCP Overview", "Virtualization", "Docker", "Kubernetes Basics", "Serverless"],
      },
      {
        name: "Information Security",
        code: "KCS073",
        topics: ["Cryptography", "Symmetric & Asymmetric Encryption", "Digital Signatures", "Network Security", "Firewalls", "OWASP Top 10"],
      },
      {
        name: "Big Data Analytics",
        code: "KCS074",
        topics: ["Hadoop Ecosystem", "MapReduce", "Spark", "HDFS", "Data Warehousing", "ETL Pipelines"],
      },
      {
        name: "Project / Seminar",
        code: "KCS699",
        topics: ["Capstone Project", "Technical Writing", "Presentation Skills"],
      },
    ],
  },

  // ─────────────────────────────────────────────────
  // AKTU — B.Tech IT
  // ─────────────────────────────────────────────────
  {
    university: "Dr. A.P.J. Abdul Kalam Technical University",
    universityCode: "AKTU",
    course: "B.Tech",
    branch: "Information Technology",
    year: 1,
    version: "2024-25",
    subjects: [
      { name: "Engineering Mathematics - I", code: "KAS101", topics: ["Matrices", "Differential Calculus", "Series", "Vector Calculus"] },
      { name: "Programming for Problem Solving (C)", code: "KCS101", topics: ["C Basics", "Pointers", "Arrays", "Functions", "File Handling"] },
      { name: "Engineering Physics", code: "KAS101T", topics: ["Optics", "Quantum Basics", "Lasers", "Semiconductors"] },
      { name: "Basic Electrical Engineering", code: "KEE101", topics: ["Circuits", "AC/DC", "Transformers"] },
    ],
  },
  {
    university: "Dr. A.P.J. Abdul Kalam Technical University",
    universityCode: "AKTU",
    course: "B.Tech",
    branch: "Information Technology",
    year: 2,
    version: "2024-25",
    subjects: [
      { name: "Data Structures using C", code: "KIT301", topics: ["Linked Lists", "Trees", "Graphs", "Sorting", "Hashing"] },
      { name: "Web Technology", code: "KIT302", topics: ["HTML/CSS", "JavaScript", "PHP", "AJAX", "Web Servers", "REST basics"] },
      { name: "OOP using Java", code: "KIT303", topics: ["Classes", "Inheritance", "Interfaces", "Collections", "Exception Handling"] },
      { name: "Digital Electronics", code: "KEC301", topics: ["Logic Gates", "Flip-flops", "Counters"] },
      { name: "Computer Organization", code: "KIT401", topics: ["Instruction Sets", "Memory", "Pipelining"] },
    ],
  },
  {
    university: "Dr. A.P.J. Abdul Kalam Technical University",
    universityCode: "AKTU",
    course: "B.Tech",
    branch: "Information Technology",
    year: 3,
    version: "2024-25",
    subjects: [
      { name: "Database Management Systems", code: "KIT501", topics: ["SQL", "Normalization", "Transactions", "NoSQL"] },
      { name: "Operating Systems", code: "KIT502", topics: ["Scheduling", "Memory Management", "File Systems", "Linux"] },
      { name: "Computer Networks", code: "KIT503", topics: ["TCP/IP", "Routing", "DNS", "HTTP", "Security"] },
      { name: "Software Engineering", code: "KIT504", topics: ["Agile", "SDLC", "UML", "Testing"] },
      { name: "Android Application Development", code: "KIT071", topics: ["Activity Lifecycle", "UI Components", "Intents", "SQLite", "REST API", "Firebase"] },
    ],
  },
  {
    university: "Dr. A.P.J. Abdul Kalam Technical University",
    universityCode: "AKTU",
    course: "B.Tech",
    branch: "Information Technology",
    year: 4,
    version: "2024-25",
    subjects: [
      { name: "Machine Learning", code: "KIT071", topics: ["Regression", "Classification", "Clustering", "Neural Networks", "Feature Engineering"] },
      { name: "Cloud Computing & Services", code: "KIT072", topics: ["AWS", "Azure", "Microservices", "Docker", "Kubernetes"] },
      { name: "Information Security", code: "KIT073", topics: ["Cryptography", "Network Security", "OWASP", "Ethical Hacking Basics"] },
      { name: "Project", code: "KIT699", topics: ["Full-Stack Project", "Documentation", "Deployment"] },
    ],
  },

  // ─────────────────────────────────────────────────
  // AKTU — B.Tech ECE
  // ─────────────────────────────────────────────────
  {
    university: "Dr. A.P.J. Abdul Kalam Technical University",
    universityCode: "AKTU",
    course: "B.Tech",
    branch: "Electronics and Communication Engineering",
    year: 1,
    version: "2024-25",
    subjects: [
      { name: "Engineering Mathematics - I", code: "KAS101", topics: ["Matrices", "Differential Calculus", "Series"] },
      { name: "Engineering Physics", code: "KAS102", topics: ["Optics", "Quantum Mechanics", "Lasers", "Semiconductors"] },
      { name: "Programming Basics (C)", code: "KCS101", topics: ["C Basics", "Control Flow", "Functions", "Arrays"] },
      { name: "Basic Electrical Engineering", code: "KEE101", topics: ["Circuits", "Transformers", "AC Circuits"] },
    ],
  },
  {
    university: "Dr. A.P.J. Abdul Kalam Technical University",
    universityCode: "AKTU",
    course: "B.Tech",
    branch: "Electronics and Communication Engineering",
    year: 2,
    version: "2024-25",
    subjects: [
      { name: "Network Theory", code: "KEC301", topics: ["Circuit Analysis", "Thevenin/Norton", "Transient Response", "Two-Port Networks"] },
      { name: "Signals & Systems", code: "KEC302", topics: ["Fourier Transform", "Laplace Transform", "Z-Transform", "Convolution", "LTI Systems"] },
      { name: "Electronic Devices & Circuits", code: "KEC303", topics: ["Diodes", "BJT", "MOSFET", "Amplifiers", "Feedback"] },
      { name: "Digital Electronics", code: "KEC304", topics: ["Logic Gates", "Combinational Circuits", "Sequential Circuits", "ADC/DAC"] },
    ],
  },
  {
    university: "Dr. A.P.J. Abdul Kalam Technical University",
    universityCode: "AKTU",
    course: "B.Tech",
    branch: "Electronics and Communication Engineering",
    year: 3,
    version: "2024-25",
    subjects: [
      { name: "Communication Systems", code: "KEC501", topics: ["AM/FM Modulation", "Digital Modulation", "Noise", "Bandwidth"] },
      { name: "Microprocessors & Microcontrollers", code: "KEC502", topics: ["8085/8086", "ARM Architecture", "Arduino", "Embedded C", "Interrupts"] },
      { name: "VLSI Design", code: "KEC503", topics: ["CMOS Logic", "IC Design Flow", "FPGA", "HDL (Verilog/VHDL)"] },
      { name: "Control Systems", code: "KEC504", topics: ["Transfer Functions", "Root Locus", "Bode Plot", "PID Controllers"] },
      { name: "Digital Signal Processing", code: "KEC505", topics: ["DFT/FFT", "FIR/IIR Filters", "Multirate Processing", "MATLAB/Python"] },
    ],
  },
  {
    university: "Dr. A.P.J. Abdul Kalam Technical University",
    universityCode: "AKTU",
    course: "B.Tech",
    branch: "Electronics and Communication Engineering",
    year: 4,
    version: "2024-25",
    subjects: [
      { name: "Antenna & Wave Propagation", code: "KEC601", topics: ["Antenna Types", "Radiation Patterns", "Wireless Channels", "5G Overview"] },
      { name: "IoT & Embedded Systems", code: "KEC071", topics: ["Raspberry Pi", "ESP32", "Sensors", "MQTT", "Edge Computing"] },
      { name: "Machine Learning for Engineers", code: "KEC072", topics: ["Neural Networks", "Image Processing", "TensorFlow Basics", "Signal Classification"] },
      { name: "Project", code: "KEC699", topics: ["Hardware Project", "System Design", "Prototyping"] },
    ],
  },

  // ─────────────────────────────────────────────────
  // University of Delhi — B.Sc. (Hons) Computer Science
  // ─────────────────────────────────────────────────
  {
    university: "University of Delhi",
    universityCode: "DU",
    course: "B.Sc. (Hons) Computer Science",
    branch: "Computer Science",
    year: 1,
    version: "2024-25",
    subjects: [
      { name: "Programming in Python", code: "CSHT101", topics: ["Python Syntax", "Lists/Dicts", "OOP", "File I/O", "Libraries"] },
      { name: "Computer Systems", code: "CSHT102", topics: ["Binary Arithmetic", "Logic Gates", "CPU Basics", "OS Introduction"] },
      { name: "Mathematics for Computing I", code: "MATH101", topics: ["Calculus", "Linear Algebra", "Probability Basics"] },
      { name: "Communication Skills", code: "AECC101", topics: ["Technical Writing", "Presentations", "Group Discussions"] },
    ],
  },
  {
    university: "University of Delhi",
    universityCode: "DU",
    course: "B.Sc. (Hons) Computer Science",
    branch: "Computer Science",
    year: 2,
    version: "2024-25",
    subjects: [
      { name: "Data Structures", code: "CSHT201", topics: ["Trees", "Graphs", "Heaps", "Sorting", "Hashing"] },
      { name: "Database Systems", code: "CSHT202", topics: ["SQL", "ER Diagrams", "Normalization", "Indexing"] },
      { name: "Java Programming", code: "CSHT203", topics: ["OOP", "Generics", "Collections", "Multithreading", "JDBC"] },
      { name: "Discrete Structures", code: "MATH201", topics: ["Logic", "Set Theory", "Graphs", "Combinatorics"] },
    ],
  },
  {
    university: "University of Delhi",
    universityCode: "DU",
    course: "B.Sc. (Hons) Computer Science",
    branch: "Computer Science",
    year: 3,
    version: "2024-25",
    subjects: [
      { name: "Algorithms", code: "CSHT301", topics: ["Complexity", "Divide & Conquer", "DP", "Greedy", "Graph Algorithms"] },
      { name: "Operating Systems", code: "CSHT302", topics: ["Processes", "Threads", "Memory", "File Systems", "Linux"] },
      { name: "Web Development", code: "CSHT303", topics: ["HTML/CSS", "JavaScript", "React", "Node.js", "REST APIs"] },
      { name: "Artificial Intelligence", code: "CSHT304", topics: ["Search Algorithms", "Knowledge Representation", "ML Basics", "NLP Introduction"] },
      { name: "Project", code: "CSHT399", topics: ["Full Stack", "ML Project", "Documentation"] },
    ],
  },

  // ─────────────────────────────────────────────────
  // Mumbai University — B.E. Computer Engineering
  // ─────────────────────────────────────────────────
  {
    university: "University of Mumbai",
    universityCode: "MU",
    course: "B.E.",
    branch: "Computer Engineering",
    year: 1,
    version: "2024-25",
    subjects: [
      { name: "Engineering Mathematics I", code: "CE101", topics: ["Matrices", "Differential Equations", "Vector Calculus"] },
      { name: "C Programming", code: "CE102", topics: ["Syntax", "Pointers", "Arrays", "Structures", "File I/O"] },
      { name: "Engineering Physics", code: "CE103", topics: ["Optics", "Quantum", "Semiconductors"] },
    ],
  },
  {
    university: "University of Mumbai",
    universityCode: "MU",
    course: "B.E.",
    branch: "Computer Engineering",
    year: 2,
    version: "2024-25",
    subjects: [
      { name: "Data Structures & Algorithms", code: "CE201", topics: ["Linked Lists", "Trees", "Graphs", "Sorting", "Searching"] },
      { name: "Digital Logic Design", code: "CE202", topics: ["Gates", "Combinational Circuits", "Flip-flops"] },
      { name: "Discrete Mathematics", code: "CE203", topics: ["Sets", "Logic", "Graph Theory", "Probability"] },
      { name: "OOP using C++", code: "CE204", topics: ["Classes", "Inheritance", "Polymorphism", "Templates"] },
    ],
  },
  {
    university: "University of Mumbai",
    universityCode: "MU",
    course: "B.E.",
    branch: "Computer Engineering",
    year: 3,
    version: "2024-25",
    subjects: [
      { name: "Database Management Systems", code: "CE301", topics: ["SQL", "PL/SQL", "Normalization", "Transactions", "MongoDB Basics"] },
      { name: "Computer Networks", code: "CE302", topics: ["OSI", "TCP/IP", "Routing", "DNS", "HTTP/S", "Sockets"] },
      { name: "Software Engineering", code: "CE303", topics: ["SDLC", "Agile", "UML", "Testing", "DevOps Intro"] },
      { name: "Operating Systems", code: "CE304", topics: ["Process Scheduling", "Memory", "Deadlocks", "File Systems"] },
    ],
  },
  {
    university: "University of Mumbai",
    universityCode: "MU",
    course: "B.E.",
    branch: "Computer Engineering",
    year: 4,
    version: "2024-25",
    subjects: [
      { name: "Machine Learning", code: "CE401", topics: ["Supervised/Unsupervised Learning", "Neural Networks", "Scikit-Learn", "Model Evaluation"] },
      { name: "Cloud Computing", code: "CE402", topics: ["AWS", "Azure", "Docker", "Kubernetes", "Microservices"] },
      { name: "Cybersecurity", code: "CE403", topics: ["Cryptography", "Web Security", "Penetration Testing Basics", "OWASP"] },
      { name: "Project", code: "CE499", topics: ["Capstone Project", "Research Paper", "Deployment"] },
    ],
  },

  // ─────────────────────────────────────────────────
  // VTU — B.E. Computer Science
  // ─────────────────────────────────────────────────
  {
    university: "Visvesvaraya Technological University",
    universityCode: "VTU",
    course: "B.E.",
    branch: "Computer Science and Engineering",
    year: 1,
    version: "2024-25",
    subjects: [
      { name: "Engineering Mathematics I", code: "21MAT11", topics: ["Calculus", "Differential Equations", "Matrices"] },
      { name: "Problem Solving with C", code: "21PCD13", topics: ["C Programming", "Arrays", "Pointers", "Functions"] },
      { name: "Engineering Physics", code: "21PHY12", topics: ["Quantum Mechanics", "Optics", "Lasers"] },
    ],
  },
  {
    university: "Visvesvaraya Technological University",
    universityCode: "VTU",
    course: "B.E.",
    branch: "Computer Science and Engineering",
    year: 2,
    version: "2024-25",
    subjects: [
      { name: "Data Structures & Applications", code: "21CS32", topics: ["Arrays", "Linked Lists", "Trees", "Graphs", "Sorting"] },
      { name: "OOP with Java", code: "21CS33", topics: ["Classes", "Inheritance", "Collections", "Exception Handling", "JDBC"] },
      { name: "Discrete Mathematical Structures", code: "21CS34", topics: ["Logic", "Set Theory", "Graph Theory", "Combinatorics"] },
      { name: "Computer Organization & Architecture", code: "21CS35", topics: ["CPU", "Memory", "Pipelining", "Cache"] },
    ],
  },
  {
    university: "Visvesvaraya Technological University",
    universityCode: "VTU",
    course: "B.E.",
    branch: "Computer Science and Engineering",
    year: 3,
    version: "2024-25",
    subjects: [
      { name: "DBMS", code: "21CS51", topics: ["SQL", "Normalization", "Indexing", "Transactions", "NoSQL Intro"] },
      { name: "Operating Systems", code: "21CS52", topics: ["Scheduling", "Memory", "Deadlocks", "Linux", "File Systems"] },
      { name: "Computer Networks", code: "21CS53", topics: ["OSI", "TCP/IP", "Routing", "HTTP/S", "Security Basics"] },
      { name: "Software Engineering & Project Mgmt", code: "21CS54", topics: ["Agile", "SDLC", "UML", "Testing", "CI/CD"] },
      { name: "Design & Analysis of Algorithms", code: "21CS42", topics: ["Complexity", "DP", "Greedy", "Backtracking", "Graph Algorithms"] },
    ],
  },
  {
    university: "Visvesvaraya Technological University",
    universityCode: "VTU",
    course: "B.E.",
    branch: "Computer Science and Engineering",
    year: 4,
    version: "2024-25",
    subjects: [
      { name: "Machine Learning", code: "21CS72", topics: ["Regression", "Classification", "Clustering", "Deep Learning", "Model Tuning"] },
      { name: "Cloud Computing", code: "21CS73", topics: ["AWS/GCP/Azure", "Containers", "Serverless", "CI/CD Pipelines"] },
      { name: "Compiler Design", code: "21CS61", topics: ["Lexical Analysis", "Parsing", "Optimization", "Code Generation"] },
      { name: "Project", code: "21CSP89", topics: ["Capstone", "IEEE Paper Writing", "Presentation"] },
    ],
  },

  // ─────────────────────────────────────────────────
  // Anna University — B.E. CSE
  // ─────────────────────────────────────────────────
  {
    university: "Anna University",
    universityCode: "AU",
    course: "B.E.",
    branch: "Computer Science and Engineering",
    year: 1,
    version: "2024-25",
    subjects: [
      { name: "Matrices & Calculus", code: "MA3151", topics: ["Matrices", "Differential Calculus", "Integral Calculus"] },
      { name: "Problem Solving & Python Programming", code: "GE3151", topics: ["Algorithms", "Python Syntax", "Control Flow", "Functions", "OOP Basics"] },
      { name: "Engineering Physics", code: "PH3151", topics: ["Quantum Mechanics", "Lasers", "Semiconductors"] },
    ],
  },
  {
    university: "Anna University",
    universityCode: "AU",
    course: "B.E.",
    branch: "Computer Science and Engineering",
    year: 2,
    version: "2024-25",
    subjects: [
      { name: "Data Structures & Algorithms", code: "CS3301", topics: ["Linked Lists", "Trees", "Heaps", "Graphs", "Sorting", "Hashing"] },
      { name: "Object Oriented Programming (Java)", code: "CS3391", topics: ["Classes", "Inheritance", "Polymorphism", "Exception Handling", "I/O Streams"] },
      { name: "Digital Principles & System Design", code: "CS3351", topics: ["Boolean Algebra", "Combinational Circuits", "Synchronous Design", "Memory"] },
      { name: "Computer Organization", code: "CS3371", topics: ["Instruction Set", "ALU", "Memory Organization", "I/O"] },
    ],
  },
  {
    university: "Anna University",
    universityCode: "AU",
    course: "B.E.",
    branch: "Computer Science and Engineering",
    year: 3,
    version: "2024-25",
    subjects: [
      { name: "Database Management Systems", code: "CS3492", topics: ["ER Model", "SQL/PL-SQL", "Normalization", "Transactions", "Query Optimization"] },
      { name: "Computer Networks", code: "CS3591", topics: ["OSI", "TCP/IP Stack", "Routing", "Transport Layer", "Application Protocols"] },
      { name: "Operating Systems", code: "CS3591", topics: ["Process Scheduling", "IPC", "Virtual Memory", "File Systems", "Shell Scripting"] },
      { name: "Software Engineering", code: "CS3492", topics: ["Requirements", "Design Patterns", "Testing", "DevOps", "Agile"] },
      { name: "Theory of Computation", code: "CS3452", topics: ["Automata", "Regular Languages", "CFL", "Turing Machines"] },
    ],
  },
  {
    university: "Anna University",
    universityCode: "AU",
    course: "B.E.",
    branch: "Computer Science and Engineering",
    year: 4,
    version: "2024-25",
    subjects: [
      { name: "Artificial Intelligence", code: "CS3701", topics: ["Search", "CSP", "Bayesian Networks", "NLP Basics", "Planning"] },
      { name: "Machine Learning Techniques", code: "CS3701", topics: ["Supervised/Unsupervised", "Ensembles", "Deep Learning", "Evaluation Metrics"] },
      { name: "Cloud Computing", code: "CS3701", topics: ["Service Models", "Virtualization", "AWS/GCP", "Containers", "DevOps"] },
      { name: "Project Work", code: "CS3811", topics: ["Project Design", "Prototype", "Testing", "Report Writing"] },
    ],
  },
];