# HireSight

**HireSight is a campus placement platform that helps students see what a target role requires, build a plan to close skill gaps, and show evidence of what they can do.** Placement officers can track cohort readiness and turn recruiter feedback into training priorities.

![HireSight landing page](.github/assets/hiresight-landing.png)

## Key features

| Feature | What you can do |
| --- | --- |
| Career DNA | Complete a career assessment, review recommended domains and strengths, and export a PDF report. |
| Curriculum intelligence | Analyze a syllabus against industry skills, review subject-level relevance, and find practical project ideas. |
| Readiness and roadmap | See a role-specific readiness breakdown, review the evidence behind it, and track milestones on an adaptive roadmap. |
| Interview practice and skill verification | Practice technical and behavioral questions with the AI Interview Coach. Request a live evaluation with a technical interviewer to earn a human-verified badge. |
| Job discovery | Browse job listings, save opportunities, and track applications through interviews and outcomes. |
| Placement analytics | Filter students by branch, year, and domain, explore verified skills, and share a tokenized cohort pitch report. |
| Recruiter feedback | Submit structured campus feedback. Placement officers can review recurring gaps and track training interventions. |

## Placement workflow

1. A student completes Career DNA, selects a target role, and reviews curriculum gaps and the evidence behind their readiness score.
2. The adaptive roadmap turns gaps into milestones. Students can practice with the AI coach or request a live assessment.
3. A technical interviewer accepts a verification request, schedules an evaluation, and records rubric scores. Students can also browse jobs and track their applications.
4. Placement officers review cohort readiness and recruiter feedback, then record training interventions for recurring gaps.

## System architecture

```mermaid
flowchart LR
    UI["React SPA"] -->|"REST /api/v1 and session cookie"| API["Express API"]
    API --> DB[("MongoDB: users, placement data, task leases")]
    API --> Readiness["Readiness scoring and roadmaps"]
    Readiness --> DB
    API --> RAG["Document ingestion and retrieval"]
    RAG --> DB
    RAG --> Vector[("Atlas Vector Search")]
    RAG --> Gemini["Gemini chat and embeddings"]
    API --> Providers["GitHub, LeetCode and job providers"]
    API -->|"Issues room tokens"| UI
    UI <-->|"Video rooms"| Zego["ZegoCloud"]
```

- **Application.** React serves role-specific views. Express handles session cookies, role checks, and API requests. Mongoose stores profiles, assessment results, roadmaps, applications, and placement records.
- **Readiness.** A deterministic scoring engine uses skill evidence and tracks changes over time with readiness snapshots. Roadmap recalculation preserves completed progress.
- **Verification.** Interviewers claim requests atomically and submit evaluations through the API. The backend issues ZegoCloud room tokens and records human-verified badges.

## Curriculum analysis and retrieval

```mermaid
sequenceDiagram
    actor U as User
    participant API as Express API
    participant RAG as Ingestion and retrieval
    participant DB as MongoDB / Atlas
    participant AI as Gemini

    U->>API: Submit a syllabus for analysis
    API->>RAG: Extract subject inventory and split the syllabus
    RAG->>DB: Hash chunks and check for duplicates
    RAG->>AI: Embed new chunks in bounded batches
    RAG->>DB: Store chunks and ingestion progress
    API->>RAG: Retrieve evidence for the analysis
    RAG->>AI: Embed the query
    RAG->>DB: Search chunks by visibility and institution
    DB-->>RAG: Return matching source excerpts
    API->>AI: Generate insights using the inventory and retrieved excerpts
    API-->>U: Return subject relevance, skill gaps, and project ideas
```

MongoDB Atlas Vector Search uses the `knowledge_vector_index` on `knowledgechunks`, with 3,072-dimensional Gemini embeddings. Retrieval can fall back to cosine and keyword scoring when Atlas Vector Search is unavailable.

## Project layout

```text
HireSight/
├── Backend/
│   ├── server.js        Express entry point and exported app
│   ├── routes/          REST endpoints mounted at /api/v1
│   ├── controllers/    Request handlers
│   ├── models/         Mongoose schemas
│   ├── services/       Career, readiness, placement, and verification logic
│   │   └── ai/         AI client, document ingestion, and retrieval
│   ├── scripts/        Base, demo, and knowledge seeding
│   └── tests/          Backend unit tests
└── Frontend/
    ├── public/         Logo and product illustrations
    └── src/            React pages, role-based routes, and shared components
```

## Technology stack

| Layer | Tools |
| --- | --- |
| Web app | React 19, Vite 8, React Router, Tailwind CSS, Recharts, jsPDF |
| API and data | Node.js, Express 5, Mongoose 9, MongoDB |
| AI and search | LangChain, Google Gemini, Zod, MongoDB Atlas Vector Search |
| Integrations | ZegoCloud, GitHub, LeetCode, Adzuna, Remotive, RapidAPI |
| Build and testing | Vercel configuration, ESLint, Node.js test runner |

## Run locally

Use **Node.js 22.12 or later** and a running local MongoDB instance or MongoDB Atlas cluster. Add a Gemini API key to use AI features and seed the knowledge base.

1. Clone the repository and install both packages.

   ```bash
   git clone https://github.com/Aadarsh-Sharma-7197/HireSight.git
   cd HireSight
   npm --prefix Backend ci
   npm --prefix Frontend ci
   ```

2. Copy the environment templates from the repository root. In PowerShell, use `Copy-Item` in place of `cp`.

   ```bash
   cp Backend/.env.example Backend/.env
   cp Frontend/.env.example Frontend/.env
   ```

   Set `MONGO_URI` and a long random `JWT_SECRET` in `Backend/.env`. Add `GOOGLE_API_KEY` for Gemini. The frontend template points to `http://localhost:5000/api/v1`.

3. Start the API and frontend in separate terminals.

   ```bash
   npm --prefix Backend run dev
   npm --prefix Frontend run dev
   ```

4. Open [the local web app](http://localhost:5173). The [API health endpoint](http://localhost:5000/health) checks the backend and its MongoDB connection.

### Explore the demo workspace

Run the seed commands against a development database.

```bash
npm --prefix Backend run seed
npm --prefix Backend run seed:demo
npm --prefix Backend run seed:knowledge
```

The last command uses Gemini to generate embeddings. Open [local sign-in](http://localhost:5173/login) and select a role under **Explore Demo Workspace**. The seed provides three student profiles plus placement officer, interviewer, recruiter, and admin options.

## Configuration

| Setting | How it is used |
| --- | --- |
| `MONGO_URI`, `JWT_SECRET` | Database connection and session signing. Set both in the backend environment. |
| `CLIENT_URL`, `ALLOWED_ORIGINS` | Frontend origin and extra comma-separated origins accepted by the API. The local Vite origin is already allowed. |
| `PORT`, `NODE_ENV` | Local API port defaults to `5000`. The environment controls production cookie behavior. |
| `GOOGLE_API_KEY` | Enables Gemini-backed generation and embeddings. |
| `VITE_API_URL` | Browser-facing API base URL, including `/api/v1`. Set it before building the frontend. |
| `ZEGO_APP_ID`, `ZEGO_SERVER_SECRET` | Enable server-issued tokens for live video rooms. |
| `ADZUNA_APP_ID`, `ADZUNA_APP_KEY`, `RAPIDAPI_KEY` | Optional credentials for additional job providers. |
| `CRON_SECRET` | Enables authenticated access to the maintenance endpoint. |

## Testing

Run these commands from the repository root.

```bash
npm --prefix Backend test
npm --prefix Frontend run lint
npm --prefix Frontend run build
```

The backend suite covers skill aliases, syllabus chunking and hashing, retrieved-context formatting, Zego token generation, and subject extraction.

## Vercel deployment

The repository has separate Vercel configurations for `Frontend/` and `Backend/`. The frontend builds a static React app with a route fallback. The backend exports the Express app and connects to MongoDB Atlas.

The frontend's Vercel rewrite proxies `/api/v1` to the deployed API. Set the frontend's production `VITE_API_URL` to `/api/v1` so session cookies use the frontend domain. If you deploy a separate copy, update the rewrite target in `Frontend/vercel.json` and allow the exact frontend origin in the backend environment. Create the Atlas vector index for RAG, then check the backend's `/health` endpoint and sign in through the frontend.
