const careerDnaQuestions = [
  {
    id: 1,
    category: "Interests & Focus",
    question:
      "When you look at a new app or website, what do you notice first?",
    type: "single",
    options: [
      {
        value: "a",
        label: "How beautiful and easy it is to use (UI & Design)",
      },
      {
        value: "b",
        label:
          "How fast it loads and what features it has (Performance & Logic)",
      },
      {
        value: "c",
        label: "What kind of data it collects and analyzes (Data & Patterns)",
      },
      {
        value: "d",
        label: "How secure and safe my information is (Privacy & Security)",
      },
    ],
  },
  {
    id: 2,
    category: "Problem Solving",
    question: "If you were building a LEGO set, how would you approach it?",
    type: "single",
    options: [
      {
        value: "a",
        label: "Focus on making it look visually appealing and colorful",
      },
      {
        value: "b",
        label:
          "Follow the instructions step-by-step to build a solid structure",
      },
      {
        value: "c",
        label: "Build custom smart pieces that do something entirely new",
      },
      {
        value: "d",
        label: "Try to break it and see how strong the structure really is",
      },
    ],
  },
  {
    id: 3,
    category: "Project Preference",
    question:
      "Which of these fun tech projects sounds the most exciting to you?",
    type: "single",
    options: [
      {
        value: "a",
        label: "Designing a beautiful interactive portfolio website",
      },
      {
        value: "b",
        label: "Setting up a reliable server that handles millions of messages",
      },
      {
        value: "c",
        label:
          "Creating a smart chat-bot that can answer questions like a human",
      },
      {
        value: "d",
        label: "Finding hidden patterns in movie ratings to recommend films",
      },
    ],
  },
  {
    id: 4,
    category: "Team Dynamics",
    question:
      "When working on a group project, what role do you naturally fall into?",
    type: "single",
    options: [
      {
        value: "a",
        label: "The designer who makes the final presentation shine",
      },
      {
        value: "b",
        label: "The researcher who digs deep into the core logic and backend",
      },
      {
        value: "c",
        label: "The organizer who connects everything and makes it deployable",
      },
      {
        value: "d",
        label: "The reviewer who double-checks for errors, bugs, and loopholes",
      },
    ],
  },
  {
    id: 5,
    category: "Data & Patterns",
    question:
      "How do you feel about working with math, statistics, and large amounts of data?",
    type: "scale",
    scaleLabels: {
      1: "Strongly dislike it",
      5: "Love finding patterns in data",
    },
  },
  {
    id: 6,
    category: "Risk & Ambiguity",
    question:
      "How comfortable are you when given a task with no clear instructions from scratch?",
    type: "scale",
    scaleLabels: { 1: "Need clear steps", 5: "Love the freedom to explore" },
  },
  {
    id: 7,
    category: "Task Preference",
    question: "If you were fixing a broken car, what would you rather do?",
    type: "single",
    options: [
      {
        value: "a",
        label: "Give it a fresh paint job and make the interior comfortable",
      },
      {
        value: "b",
        label: "Tune the engine to make it run faster and more reliably",
      },
      {
        value: "c",
        label: "Add smart sensors that predict when it needs maintenance",
      },
      {
        value: "d",
        label: "Add better locks and advanced systems to prevent theft",
      },
    ],
  },
  {
    id: 8,
    category: "End Goal",
    question: "What is your ultimate goal when building a tech product?",
    type: "single",
    options: [
      {
        value: "a",
        label: "Ensure users have a smooth, visually pleasant experience",
      },
      {
        value: "b",
        label: "Ensure the system is indestructible, fast, and scalable",
      },
      {
        value: "c",
        label: "Ensure it is smart enough to make decisions automatically",
      },
      {
        value: "d",
        label: "Ensure we discover hidden value from the data it gathers",
      },
    ],
  },
  {
    id: 9,
    category: "Debugging",
    question:
      "When something in your project refuses to work, what is your next step?",
    type: "single",
    options: [
      {
        value: "a",
        label: "Search online for how others styled or fixed this visual issue",
      },
      {
        value: "b",
        label: "Dig into the core logic and trace the data step-by-step",
      },
      {
        value: "c",
        label: "Check the server logs to see if the foundation is broken",
      },
      {
        value: "d",
        label: "Try to find alternative data or a new algorithm that fits",
      },
    ],
  },
  {
    id: 10,
    category: "Dream Day",
    question:
      "If you could spend your whole workday doing just one thing, what would it be?",
    type: "single",
    options: [
      {
        value: "a",
        label: "Making interfaces look great and interactive for users",
      },
      {
        value: "b",
        label: "Designing the invisible rules and databases of an app",
      },
      {
        value: "c",
        label: "Automating tasks so the team doesnt do manual work",
      },
      {
        value: "d",
        label: "Hacking systems to find vulnerabilities before bad guys do",
      },
    ],
  },
];

export default careerDnaQuestions;
export const categories = [
  ...new Set(careerDnaQuestions.map((q) => q.category)),
];
export const totalQuestions = careerDnaQuestions.length;
