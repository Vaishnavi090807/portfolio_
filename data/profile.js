export const site = {
  url: 'https://portfolio-vaishnavi09.vercel.app',
  name: 'Sabbella Vaishnavi',
  // Set NEXT_PUBLIC_CONTACT_EMAIL in Vercel (or .env.local). Email links appear once it is set.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || null,
  github: 'https://github.com/Vaishnavi090807',
  linkedin: 'https://www.linkedin.com/in/vaishnavi-sabbella-606799357/',
  resume: '/Sabbella_Vaishnavi_Resume.pdf',
  // Set to a string such as '8.48 / 10' to show it under Education.
  gpa: null,
};
export const coding = [
  ['GeeksforGeeks', 'https://www.geeksforgeeks.org/user/vaishnavi0908/'],
  ['LeetCode', 'https://leetcode.com/u/vaishnavi_sabbella/'],
  ['CodeChef', 'https://www.codechef.com/users/svaishnavi0908'],
];
export const skills = [
  ['Programming languages', ['Python', 'Java', 'C++', 'JavaScript', 'TypeScript']],
  ['Backend and web', ['FastAPI', 'NestJS', 'REST API design', 'React', 'HTML5', 'CSS', 'TCP sockets', 'Object-oriented design']],
  ['AI and machine learning', ['Generative AI', 'Prompt engineering', 'RAG', 'NumPy', 'Pandas', 'Scikit-learn', 'NLTK']],
  ['Databases', ['SQL', 'PostgreSQL', 'SQLite', 'Relational design', 'Prisma']],
  ['Cloud and tools', ['AWS S3', 'AWS RDS', 'Git', 'GitHub', 'Linux', 'Debugging and troubleshooting']],
];
export const internship = {
  role: 'Python Developer Intern', company: 'Codtech IT Solution', period: 'May 2025 – June 2025', place: 'Remote · Hyderabad',
  repo: 'https://github.com/Vaishnavi090807/API-Integration-and-Data-Visualization',
  points: [
    ['NLP intent matching', 'Built an AI chatbot that lemmatizes input with NLTK and maps it to five intents using TF-IDF cosine similarity with a 0.3 confidence threshold.'],
    ['Supervised machine learning', 'Trained an SMS spam classifier with TF-IDF and Multinomial Naive Bayes on an 80/20 split: 96.2% test accuracy on a 5,572-message dataset, with 100% spam precision.'],
    ['API integration and visualisation', 'Consumed a live weather REST API and turned the JSON responses into a forecast dashboard with charts.'],
    ['Delivery', 'Shipped four modules in four weeks (weather dashboard, report generator, chatbot, spam detector) using modular Python and Git/GitHub peer review.'],
  ],
};
export const publications = [
  { status: 'Accepted for publication', year: '2026', title: 'AI-driven intelligent automation for encrypted traffic pattern recognition in IoT-enabled networked systems', venue: '6th International Conference on Computer Vision and Robotics (CVR 2026)', authors: ['Ramya, G.R.', 'Pabolu Amrutha Sai Spandana', 'Paladi, I.', 'Sabbella, V.', 'Mallidi Sai Krishna Reddy'] },
  { status: 'Book series', year: '2026', title: 'Water salinity and its impact in Kalpar Village: A participatory rural appraisal approach', venue: 'Industrial Ecology and Environmental Management Book Series, Springer Nature', authors: ['Nivethitha, B.', 'Swetha, M.', 'Manideep, A.', 'Sabbella, V.', 'Krithikk, T.', 'Satish, A.', 'Nair, A.R.'] },
];
export const certifications = [
  ['Goldman Sachs', 'Risk Job Simulation', 'May 2026', 'https://www.theforage.com/completion-certificates/MBA4MnZTNFEoJZGnk/ETGMhLB5eCrYjcH8o_MBA4MnZTNFEoJZGnk_6a0ff6914d281cf98fa6c22d_1779464665982_completion_certificate.pdf'],
  ['Deloitte', 'Data Analytics Job Simulation', 'May 2026', 'https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_6a0ff6914d281cf98fa6c22d_1782714660453_completion_certificate.pdf'],
  ['HackerRank', 'Python (Basics) Assessment', 'May 2026', 'https://www.hackerrank.com/certificates/4df04306e1fb'],
  ['Udemy', 'Python', 'Feb 2026', 'https://www.udemy.com/certificate/UC-6b751de6-6a06-43a5-a7af-19dd6e6a3452/'],
  ['Udemy', 'Data Structures and Algorithms', 'May 2026', null],
];
export const exploring = [
  ['Distributed systems', 'Consistency and fault tolerance'], ['Backend architecture', 'Boundaries, caching, queues'],
  ['System design', 'Trade-offs at scale'], ['Cloud computing', 'AWS storage and databases'],
  ['AI engineering', 'Evaluating what a model returns'], ['RAG and local LLMs', 'Better retrieval on-device'],
];
