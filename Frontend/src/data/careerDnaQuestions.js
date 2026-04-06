const careerDnaQuestions = [
  { id: 1, category: 'Thinking Style', question: 'When faced with a complex problem, what is your first instinct?', type: 'single', options: [
    { value: 'break_down', label: 'Break it into smaller parts and solve step by step' },
    { value: 'big_picture', label: 'Look at the big picture and find patterns' },
    { value: 'research', label: 'Research how others have solved similar problems' },
    { value: 'experiment', label: 'Jump in and experiment until something works' },
  ]},
  { id: 2, category: 'Thinking Style', question: 'How do you prefer to organize information?', type: 'single', options: [
    { value: 'structured', label: 'Spreadsheets, lists, and structured formats' },
    { value: 'visual', label: 'Diagrams, mind maps, and visual layouts' },
    { value: 'narrative', label: 'Written notes and narratives' },
    { value: 'mental', label: 'I keep most things in my head' },
  ]},
  { id: 3, category: 'Thinking Style', question: 'When learning something new, what works best for you?', type: 'single', options: [
    { value: 'hands_on', label: 'Hands-on building and experimenting' },
    { value: 'reading', label: 'Reading documentation and theory first' },
    { value: 'video', label: 'Watching tutorials and walkthroughs' },
    { value: 'discussion', label: 'Discussing with peers and asking questions' },
  ]},
  { id: 4, category: 'Thinking Style', question: 'How comfortable are you with ambiguous, open-ended problems?', type: 'scale', scaleLabels: { 1: 'Very uncomfortable', 5: 'Thrive in ambiguity' }},

  { id: 5, category: 'Subject Interest', question: 'Which of these subjects excited you the most during your studies?', type: 'single', options: [
    { value: 'dsa', label: 'Data Structures & Algorithms' },
    { value: 'databases', label: 'Databases & SQL' },
    { value: 'os_networks', label: 'Operating Systems & Networks' },
    { value: 'math_stats', label: 'Mathematics & Statistics' },
    { value: 'design', label: 'UI/UX Design & Human-Computer Interaction' },
    { value: 'ai_ml', label: 'Artificial Intelligence & Machine Learning' },
  ]},
  { id: 6, category: 'Subject Interest', question: 'If you could spend a full day on one type of task, which would you choose?', type: 'single', options: [
    { value: 'build_app', label: 'Building a web or mobile application' },
    { value: 'analyze_data', label: 'Analyzing data and finding insights' },
    { value: 'design_ui', label: 'Designing user interfaces and experiences' },
    { value: 'optimize', label: 'Optimizing system performance and infrastructure' },
    { value: 'automate', label: 'Automating workflows and processes' },
    { value: 'security', label: 'Finding and fixing security vulnerabilities' },
  ]},
  { id: 7, category: 'Subject Interest', question: 'How interested are you in working with data — cleaning, analyzing, and visualizing it?', type: 'scale', scaleLabels: { 1: 'Not at all', 5: 'Extremely interested' }},
  { id: 8, category: 'Subject Interest', question: 'How interested are you in creating visual, user-facing products?', type: 'scale', scaleLabels: { 1: 'Not at all', 5: 'Extremely interested' }},

  { id: 9, category: 'Problem Preference', question: 'What kind of problems energize you the most?', type: 'single', options: [
    { value: 'logic', label: 'Logic puzzles and algorithmic challenges' },
    { value: 'creative', label: 'Creative design and visual problems' },
    { value: 'real_world', label: 'Real-world business problems with messy data' },
    { value: 'infrastructure', label: 'Building systems that handle scale and reliability' },
  ]},
  { id: 10, category: 'Problem Preference', question: 'When working on a project, which part do you naturally gravitate toward?', type: 'single', options: [
    { value: 'frontend', label: 'The frontend — what users see and interact with' },
    { value: 'backend', label: 'The backend — APIs, databases, and server logic' },
    { value: 'fullstack', label: 'Both equally — I like seeing the full picture' },
    { value: 'data', label: 'The data layer — models, pipelines, and analysis' },
    { value: 'devops', label: 'Deployment, CI/CD, and infrastructure' },
  ]},
  { id: 11, category: 'Problem Preference', question: 'Do you prefer building things from scratch or improving existing systems?', type: 'single', options: [
    { value: 'scratch', label: 'Building from scratch — I love the blank canvas' },
    { value: 'improve', label: 'Improving — I like making existing things better' },
    { value: 'both', label: 'It depends on the project and context' },
  ]},
  { id: 12, category: 'Problem Preference', question: 'How much do you enjoy debugging and tracing errors in code?', type: 'scale', scaleLabels: { 1: 'Strongly dislike it', 5: "Love it — it's like detective work" }},

  { id: 13, category: 'Work Environment', question: 'What type of team or work setup do you perform best in?', type: 'single', options: [
    { value: 'solo', label: 'Working independently with deep focus' },
    { value: 'small_team', label: 'Small team (2-4 people) with close collaboration' },
    { value: 'large_team', label: 'Large team with clear roles and processes' },
    { value: 'flexible', label: 'Flexible mix — I adapt to whatever is needed' },
  ]},
  { id: 14, category: 'Work Environment', question: 'How do you feel about working under tight deadlines and pressure?', type: 'scale', scaleLabels: { 1: 'I struggle a lot', 5: 'I perform best under pressure' }},
  { id: 15, category: 'Work Environment', question: 'How important is it for you to see the direct impact of your work on end users?', type: 'scale', scaleLabels: { 1: 'Not important', 5: 'Very important — it motivates me' }},

  { id: 16, category: 'Career Values', question: 'What matters most to you in your first job after college?', type: 'single', options: [
    { value: 'learning', label: 'Maximum learning and skill growth' },
    { value: 'compensation', label: 'Strong compensation package' },
    { value: 'impact', label: 'Working on meaningful, impactful products' },
    { value: 'brand', label: 'Brand name and career trajectory' },
    { value: 'culture', label: 'Good team culture and work-life balance' },
  ]},
  { id: 17, category: 'Career Values', question: 'Where do you see yourself in 3-5 years?', type: 'single', options: [
    { value: 'specialist', label: 'Deep specialist in one technical area' },
    { value: 'generalist', label: 'Versatile generalist across multiple areas' },
    { value: 'lead', label: 'Technical lead managing a team' },
    { value: 'founder', label: 'Building my own product or startup' },
    { value: 'research', label: 'Research or advanced studies' },
  ]},
  { id: 18, category: 'Career Values', question: 'Anything specific about your career goals the AI should know?', type: 'text', placeholder: 'E.g., "I want to work in fintech", "I\'m passionate about accessibility"...' },
];

export default careerDnaQuestions;
export const categories = [...new Set(careerDnaQuestions.map((q) => q.category))];
export const totalQuestions = careerDnaQuestions.length;
