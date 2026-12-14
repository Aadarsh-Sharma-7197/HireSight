import dotenv from "dotenv";
import dbConnection from "../config/dbConnection.js";
import { startDocumentIngestion } from "../services/ai/ingestion.service.js";
import { DEMO_INSTITUTION } from "./seedDemo.js";

dotenv.config();

const DEMO_KNOWLEDGE_DOCS = [
  {
    sourceType: "syllabus",
    title: "[Demo] B.Tech CSE Multi-Semester Syllabus (KCS)",
    domain: "Full-Stack Development",
    rawText: `SUBJECT: KCS301 Data Structures and Algorithms
UNIT 1: Arrays, Linked Lists, Stacks, Queues, Asymptotic Complexity
UNIT 2: Trees, Binary Search Trees, AVL Trees, Heaps, Graph Traversals (BFS, DFS)
SUBJECT: KCS501 Database Management Systems
UNIT 1: Relational Model, ER Diagrams, SQL Queries, Joins, Aggregations
UNIT 2: Normalization (1NF, 2NF, 3NF, BCNF), B+ Tree Indexing, ACID Transactions, Concurrency Control
SUBJECT: KCS602 Web Technology & Distributed Systems
UNIT 1: HTTP, RESTful APIs, HTML5, CSS3, Modern JavaScript, React Component Architecture
UNIT 2: Node.js Event Loop, Express Middleware, Authentication, Caching Concepts`,
  },
  {
    sourceType: "role_requirement",
    title: "[Demo] Full-Stack Developer Role Requirements",
    domain: "Full-Stack Development",
    rawText: `Target Role: Full-Stack Developer (Entry / Junior).
Core Required Skills: JavaScript (ES6+), React, Node.js, Express.js, MongoDB or PostgreSQL, REST API design, Git, Data Structures & Algorithms.
Cloud & Production Readiness: Docker containerization, Redis caching, CI/CD basics, AWS deployment fundamentals.`,
  },
  {
    sourceType: "role_requirement",
    title: "[Demo] AI/ML Engineer Role Requirements",
    domain: "Machine Learning / AI",
    rawText: `Target Role: AI/ML Engineer (Entry / Intern).
Core Required Skills: Python, NumPy, Pandas, Scikit-Learn, Model Evaluation, SQL, Data Structures.
Modern AI Systems: LLM orchestration, Retrieval-Augmented Generation (RAG), Vector Search, FastAPI/Node model serving, MLOps monitoring.`,
  },
  {
    sourceType: "role_requirement",
    title: "[Demo] Cloud & DevOps Role Requirements",
    domain: "DevOps & Cloud Engineering",
    rawText: `Target Role: DevOps & Cloud Engineer.
Core Required Skills: Linux, Docker, Kubernetes, CI/CD (GitHub Actions), AWS core services (EC2, S3, IAM), Infrastructure as Code, Monitoring & Logging.`,
  },
  {
    sourceType: "recruiter_feedback",
    title: "[Demo] Synthetic Historical Recruiter Feedback Summary",
    domain: "Full-Stack Development",
    rawText: `Synthetic Demo Feedback Summary across 18 fictional partner visits:
Strengths: Candidates show strong React UI skills, JavaScript fundamentals, and positive team attitude.
Recurring Gaps: Backend candidates frequently struggle with SQL query indexing, Redis caching strategies, and containerizing apps with Docker.`,
  },
  {
    sourceType: "interview_experience",
    title: "[Demo] Sample Technical Interview Experience — Backend & Full-Stack",
    domain: "Full-Stack Development",
    rawText: `Synthetic Demo Interview Experience:
Round 1 focused on REST API design, pagination, rate limiting, and MongoDB schema indexing.
Round 2 evaluated debugging a slow endpoint and explaining Docker multi-stage builds.`,
  },
  {
    sourceType: "learning_resource",
    title: "[Demo] Curated Official Engineering Documentation",
    domain: "Full-Stack Development",
    rawText: `Verified Official Learning Resources:
- React Official Docs: https://react.dev/learn
- Node.js Documentation: https://nodejs.org/en/docs
- MongoDB Manual & Atlas Vector Search: https://www.mongodb.com/docs/
- Docker Get Started Guide: https://docs.docker.com/get-started/
- Python Official Tutorial: https://docs.python.org/3/tutorial/`,
  },
  {
    sourceType: "assessment_rubric",
    title: "[Demo] Technical Skill Verification Rubric",
    domain: "Full-Stack Development",
    rawText: `HireSight Verification Rubric (0-5 scale per dimension):
1. Technical Correctness: Accurate API/data modeling, edge-case handling, and clean state management.
2. Communication Clarity: Clear explanation of trade-offs and architecture.
3. Problem Solving: Systematic debugging and complexity awareness.
4. Production Readiness: Security hygiene, error handling, and testability.`,
  },
  {
    sourceType: "job_description",
    title: "[Demo] Junior Full-Stack Engineer — NovaPay Systems (Synthetic)",
    domain: "Full-Stack Development",
    rawText: `Company: NovaPay Systems (Fictional Demo Company).
Role: Junior Full-Stack Engineer.
Requirements: Strong JavaScript, React, Node.js, MongoDB/SQL, API security, and familiarity with Docker and Redis.`,
  },
  {
    sourceType: "job_description",
    title: "[Demo] AI/ML Intern — DataPulse AI (Synthetic)",
    domain: "Machine Learning / AI",
    rawText: `Company: DataPulse AI (Fictional Demo Company).
Role: AI/ML Engineering Intern.
Requirements: Python, data analysis, ML evaluation metrics, and interest in RAG pipelines and model deployment.`,
  },
];

export async function runKnowledgeSeed() {
  await dbConnection();
  console.log(`Seeding ${DEMO_KNOWLEDGE_DOCS.length} Demo RAG Knowledge Documents...`);

  let indexed = 0;
  let deduplicated = 0;

  for (const doc of DEMO_KNOWLEDGE_DOCS) {
    const res = await startDocumentIngestion({
      sourceType: doc.sourceType,
      title: doc.title,
      rawText: doc.rawText,
      institution: DEMO_INSTITUTION,
      visibility: "institution",
      domain: doc.domain,
    });
    if (res.deduplicated) deduplicated++;
    else indexed++;
    console.log(`- ${doc.title}: ${res.status}${res.deduplicated ? " (reused existing embeddings)" : ""}`);
  }

  console.log(`Knowledge seed complete: ${indexed} indexed, ${deduplicated} reused.`);
}

if (import.meta.url === `file://${process.argv[1].replace(/\\/g, "/")}` || process.argv[1]?.endsWith("seedKnowledge.js")) {
  runKnowledgeSeed()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error("Knowledge seed failed:", err);
      process.exit(1);
    });
}
