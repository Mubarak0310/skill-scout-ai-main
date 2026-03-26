// Enhanced Industry-standard skills database organized by domain
const INDUSTRY_SKILLS: Record<string, string[]> = {
  "Programming Languages": [
    "python", "javascript", "typescript", "java", "c++", "c#", "go", "rust", "ruby", "php", "swift", "kotlin", "scala", "r", "matlab", "dart", "elixir", "haskell", "perl", "lua"
  ],
  "Web Development": [
    "react", "angular", "vue", "next.js", "nuxt", "svelte", "node.js", "express", "django", "flask", "spring boot", "html", "css", "tailwind", "sass", "webpack", "vite", "graphql", "rest api", "websockets", "astro", "remix"
  ],
  "Data Science & ML": [
    "machine learning", "deep learning", "tensorflow", "pytorch", "scikit-learn", "pandas", "numpy", "nlp", "computer vision", "statistics", "data visualization", "tableau", "power bi", "spacy", "keras", "xgboost", "random forest", "neural networks", "transformers", "hugging face", "llm", "prompt engineering", "langchain", "rag"
  ],
  "Cloud & DevOps": [
    "aws", "azure", "gcp", "docker", "kubernetes", "ci/cd", "terraform", "ansible", "jenkins", "github actions", "linux", "nginx", "microservices", "serverless", "cloudflare", "vercel", "netlify", "helm"
  ],
  "Databases": [
    "sql", "postgresql", "mysql", "mongodb", "redis", "elasticsearch", "firebase", "dynamodb", "cassandra", "neo4j", "supabase", "prisma", "drizzle", "sqlite"
  ],
  "Mobile Development": [
    "react native", "flutter", "swift", "kotlin", "ionic", "expo", "android", "ios", "swiftui", "jetpack compose"
  ],
  "AI & Generative AI": [
    "openai", "chatgpt", "gpt-4", "claude", "gemini", "stable diffusion", "midjourney", "langchain", "vector databases", "embeddings", "fine-tuning", "rlhf", "prompt engineering", "ai agents", "rag"
  ],
  "Cybersecurity": [
    "penetration testing", "ethical hacking", "owasp", "network security", "encryption", "vulnerability assessment", "siem", "firewalls", "incident response", "zero trust"
  ],
  "Soft Skills": [
    "project management", "agile", "scrum", "leadership", "communication", "problem solving", "teamwork", "critical thinking", "time management", "mentoring", "public speaking", "stakeholder management"
  ],
};

// Target role skill profiles
const ROLE_PROFILES: Record<string, { required: string[]; preferred: string[]; description: string }> = {
  "Full-Stack Developer": {
    required: ["javascript", "typescript", "react", "node.js", "html", "css", "sql", "git", "rest api", "docker"],
    preferred: ["next.js", "postgresql", "mongodb", "aws", "ci/cd", "graphql", "tailwind", "redis", "kubernetes", "agile"],
    description: "Build end-to-end web applications with modern frameworks"
  },
  "Frontend Developer": {
    required: ["javascript", "typescript", "react", "html", "css", "tailwind", "rest api", "webpack", "git"],
    preferred: ["next.js", "vue", "angular", "sass", "graphql", "vite", "svelte", "testing", "figma", "agile"],
    description: "Create beautiful, responsive user interfaces"
  },
  "Backend Developer": {
    required: ["python", "java", "node.js", "sql", "postgresql", "rest api", "docker", "linux", "git"],
    preferred: ["kubernetes", "aws", "microservices", "redis", "mongodb", "graphql", "ci/cd", "terraform", "nginx", "agile"],
    description: "Design and build robust server-side systems"
  },
  "Data Scientist": {
    required: ["python", "machine learning", "statistics", "pandas", "numpy", "sql", "data visualization", "scikit-learn"],
    preferred: ["deep learning", "tensorflow", "pytorch", "nlp", "tableau", "power bi", "r", "xgboost", "neural networks", "transformers"],
    description: "Extract insights from data using statistical and ML methods"
  },
  "AI/ML Engineer": {
    required: ["python", "machine learning", "deep learning", "tensorflow", "pytorch", "neural networks", "docker", "sql"],
    preferred: ["llm", "transformers", "hugging face", "langchain", "rag", "kubernetes", "aws", "mlops", "computer vision", "nlp"],
    description: "Build and deploy machine learning models at scale"
  },
  "DevOps Engineer": {
    required: ["linux", "docker", "kubernetes", "ci/cd", "aws", "terraform", "git", "python", "nginx"],
    preferred: ["ansible", "jenkins", "github actions", "gcp", "azure", "helm", "microservices", "serverless", "monitoring", "security"],
    description: "Automate infrastructure and streamline deployments"
  },
  "Mobile Developer": {
    required: ["react native", "javascript", "typescript", "android", "ios", "rest api", "git"],
    preferred: ["flutter", "swift", "kotlin", "expo", "firebase", "graphql", "ci/cd", "agile"],
    description: "Build cross-platform mobile applications"
  },
  "Cybersecurity Analyst": {
    required: ["network security", "linux", "python", "penetration testing", "owasp", "encryption", "firewalls"],
    preferred: ["ethical hacking", "siem", "incident response", "vulnerability assessment", "zero trust", "aws", "docker", "agile"],
    description: "Protect systems and data from cyber threats"
  },
};

// Enhanced learning resources with more metadata
const LEARNING_RESOURCES: Record<string, { title: string; type: string; duration: string; platform: string; url: string; difficulty: string }> = {
  "python": { title: "Python for Everybody Specialization", type: "Course", duration: "8 weeks", platform: "Coursera", url: "https://coursera.org", difficulty: "Beginner" },
  "javascript": { title: "The Complete JavaScript Course 2024", type: "Course", duration: "6 weeks", platform: "Udemy", url: "https://udemy.com", difficulty: "Beginner" },
  "typescript": { title: "TypeScript Deep Dive", type: "Book", duration: "2 weeks", platform: "Free eBook", url: "https://basarat.gitbook.io/typescript/", difficulty: "Intermediate" },
  "react": { title: "React – The Complete Guide", type: "Course", duration: "4 weeks", platform: "Udemy", url: "https://udemy.com", difficulty: "Intermediate" },
  "next.js": { title: "Next.js 14 & React – The Complete Guide", type: "Course", duration: "5 weeks", platform: "Udemy", url: "https://udemy.com", difficulty: "Intermediate" },
  "node.js": { title: "The Complete Node.js Developer Course", type: "Course", duration: "5 weeks", platform: "Udemy", url: "https://udemy.com", difficulty: "Intermediate" },
  "machine learning": { title: "Machine Learning by Andrew Ng", type: "Course", duration: "11 weeks", platform: "Coursera", url: "https://coursera.org", difficulty: "Intermediate" },
  "deep learning": { title: "Practical Deep Learning for Coders", type: "Course", duration: "7 weeks", platform: "fast.ai", url: "https://fast.ai", difficulty: "Advanced" },
  "tensorflow": { title: "TensorFlow Developer Professional Certificate", type: "Certification", duration: "8 weeks", platform: "Coursera", url: "https://coursera.org", difficulty: "Advanced" },
  "pytorch": { title: "PyTorch Fundamentals", type: "Course", duration: "4 weeks", platform: "Microsoft Learn", url: "https://learn.microsoft.com", difficulty: "Intermediate" },
  "docker": { title: "Docker Mastery: with Kubernetes + Swarm", type: "Course", duration: "3 weeks", platform: "Udemy", url: "https://udemy.com", difficulty: "Intermediate" },
  "kubernetes": { title: "Kubernetes for Developers (LFD259)", type: "Certification", duration: "6 weeks", platform: "Linux Foundation", url: "https://training.linuxfoundation.org", difficulty: "Advanced" },
  "aws": { title: "AWS Certified Cloud Practitioner", type: "Certification", duration: "4 weeks", platform: "AWS", url: "https://aws.amazon.com/training/", difficulty: "Beginner" },
  "sql": { title: "SQL for Data Analysis", type: "Tutorial", duration: "2 weeks", platform: "Mode Analytics", url: "https://mode.com", difficulty: "Beginner" },
  "nlp": { title: "NLP Specialization", type: "Course", duration: "5 weeks", platform: "Coursera", url: "https://coursera.org", difficulty: "Advanced" },
  "django": { title: "Django for Beginners", type: "Book", duration: "3 weeks", platform: "djangoforbeginners.com", url: "https://djangoforbeginners.com", difficulty: "Beginner" },
  "flask": { title: "The Flask Mega-Tutorial", type: "Tutorial", duration: "3 weeks", platform: "Blog", url: "https://blog.miguelgrinberg.com", difficulty: "Intermediate" },
  "agile": { title: "Agile with Atlassian Jira", type: "Course", duration: "2 weeks", platform: "Coursera", url: "https://coursera.org", difficulty: "Beginner" },
  "scrum": { title: "Professional Scrum Master I (PSM I)", type: "Certification", duration: "2 weeks", platform: "Scrum.org", url: "https://scrum.org", difficulty: "Intermediate" },
  "data visualization": { title: "Data Visualization with D3.js", type: "Course", duration: "3 weeks", platform: "freeCodeCamp", url: "https://freecodecamp.org", difficulty: "Intermediate" },
  "ci/cd": { title: "CI/CD with GitHub Actions", type: "Tutorial", duration: "1 week", platform: "GitHub", url: "https://docs.github.com", difficulty: "Intermediate" },
  "graphql": { title: "How to GraphQL", type: "Tutorial", duration: "1 week", platform: "howtographql.com", url: "https://howtographql.com", difficulty: "Intermediate" },
  "mongodb": { title: "MongoDB University – M001", type: "Course", duration: "3 weeks", platform: "MongoDB University", url: "https://university.mongodb.com", difficulty: "Beginner" },
  "vue": { title: "Vue.js 3 – The Complete Guide", type: "Course", duration: "4 weeks", platform: "Udemy", url: "https://udemy.com", difficulty: "Intermediate" },
  "angular": { title: "Angular – The Complete Guide", type: "Course", duration: "6 weeks", platform: "Udemy", url: "https://udemy.com", difficulty: "Intermediate" },
  "rust": { title: "The Rust Programming Language", type: "Book", duration: "4 weeks", platform: "rust-lang.org", url: "https://doc.rust-lang.org/book/", difficulty: "Advanced" },
  "go": { title: "Learn Go with Tests", type: "Tutorial", duration: "3 weeks", platform: "quii.gitbook.io", url: "https://quii.gitbook.io/learn-go-with-tests/", difficulty: "Intermediate" },
  "flutter": { title: "Flutter & Dart – The Complete Guide", type: "Course", duration: "5 weeks", platform: "Udemy", url: "https://udemy.com", difficulty: "Intermediate" },
  "react native": { title: "React Native – The Practical Guide", type: "Course", duration: "4 weeks", platform: "Udemy", url: "https://udemy.com", difficulty: "Intermediate" },
  "llm": { title: "Large Language Models: Application through Production", type: "Course", duration: "4 weeks", platform: "Databricks", url: "https://databricks.com", difficulty: "Advanced" },
  "langchain": { title: "LangChain for LLM Application Development", type: "Course", duration: "1 week", platform: "DeepLearning.AI", url: "https://deeplearning.ai", difficulty: "Advanced" },
  "terraform": { title: "HashiCorp Certified: Terraform Associate", type: "Certification", duration: "4 weeks", platform: "HashiCorp", url: "https://hashicorp.com", difficulty: "Intermediate" },
  "linux": { title: "Introduction to Linux", type: "Course", duration: "3 weeks", platform: "Linux Foundation", url: "https://training.linuxfoundation.org", difficulty: "Beginner" },
  "prompt engineering": { title: "ChatGPT Prompt Engineering for Developers", type: "Course", duration: "1 week", platform: "DeepLearning.AI", url: "https://deeplearning.ai", difficulty: "Beginner" },
  "redis": { title: "Redis University – RU101", type: "Course", duration: "2 weeks", platform: "Redis University", url: "https://university.redis.com", difficulty: "Intermediate" },
  "tailwind": { title: "Tailwind CSS From Scratch", type: "Course", duration: "2 weeks", platform: "Udemy", url: "https://udemy.com", difficulty: "Beginner" },
  "penetration testing": { title: "Penetration Testing with Kali Linux", type: "Certification", duration: "8 weeks", platform: "Offensive Security", url: "https://offensive-security.com", difficulty: "Advanced" },
  "network security": { title: "CompTIA Security+", type: "Certification", duration: "6 weeks", platform: "CompTIA", url: "https://comptia.org", difficulty: "Intermediate" },
};

function extractSkills(text: string): string[] {
  const normalizedText = text.toLowerCase();
  const allSkills = Object.values(INDUSTRY_SKILLS).flat();
  // De-duplicate skills that appear in multiple categories
  const uniqueAllSkills = [...new Set(allSkills)];
  return uniqueAllSkills.filter(skill => {
    if (skill.length <= 3) {
      const regex = new RegExp(`\\b${skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      return regex.test(normalizedText);
    }
    return normalizedText.includes(skill);
  });
}

function cosineSimilarity(setA: string[], setB: string[]): number {
  const allTerms = [...new Set([...setA, ...setB])];
  const vecA = allTerms.map(t => setA.includes(t) ? 1 : 0);
  const vecB = allTerms.map(t => setB.includes(t) ? 1 : 0);

  const dotProduct = vecA.reduce((sum, a, i) => sum + a * vecB[i], 0);
  const magA = Math.sqrt(vecA.reduce((sum, a) => sum + a * a, 0));
  const magB = Math.sqrt(vecB.reduce((sum, b) => sum + b * b, 0));

  if (magA === 0 || magB === 0) return 0;
  return dotProduct / (magA * magB);
}

// Estimate skill strength based on context keywords
function estimateSkillStrength(text: string, skill: string): "beginner" | "intermediate" | "advanced" {
  const normalizedText = text.toLowerCase();
  const advancedIndicators = ["expert", "senior", "lead", "architect", "advanced", "extensive", "years of experience", "deep knowledge", "proficient", "specialized"];
  const intermediateIndicators = ["experience", "worked with", "familiar", "knowledge", "developed", "built", "implemented", "projects"];

  const contextWindow = 100;
  const skillIndex = normalizedText.indexOf(skill.toLowerCase());
  if (skillIndex === -1) return "beginner";

  const start = Math.max(0, skillIndex - contextWindow);
  const end = Math.min(normalizedText.length, skillIndex + skill.length + contextWindow);
  const context = normalizedText.slice(start, end);

  if (advancedIndicators.some(ind => context.includes(ind))) return "advanced";
  if (intermediateIndicators.some(ind => context.includes(ind))) return "intermediate";
  return "beginner";
}

// Generate improvement suggestions
function generateSuggestions(matchedSkills: string[], missingSkills: string[], targetRole: string): string[] {
  const suggestions: string[] = [];
  const roleProfile = ROLE_PROFILES[targetRole];

  if (roleProfile) {
    const missingRequired = roleProfile.required.filter(s => !matchedSkills.includes(s));
    if (missingRequired.length > 0) {
      suggestions.push(`Focus on learning ${missingRequired.slice(0, 3).join(", ")} — these are core requirements for a ${targetRole}.`);
    }

    const hasRequired = roleProfile.required.filter(s => matchedSkills.includes(s));
    if (hasRequired.length >= roleProfile.required.length * 0.7) {
      suggestions.push(`You're close to meeting the core requirements! Consider working on preferred skills like ${roleProfile.preferred.filter(s => !matchedSkills.includes(s)).slice(0, 2).join(" and ")}.`);
    }
  }

  if (matchedSkills.length < 5) {
    suggestions.push("Your resume could benefit from listing more technical skills. Include tools, frameworks, and methodologies you've used.");
  }

  if (!matchedSkills.some(s => ["docker", "kubernetes", "aws", "azure", "gcp"].includes(s))) {
    suggestions.push("Consider gaining cloud/DevOps experience — it's increasingly expected across all tech roles.");
  }

  if (!matchedSkills.some(s => ["agile", "scrum", "project management"].includes(s))) {
    suggestions.push("Adding soft skills like Agile or Scrum can strengthen your profile for collaborative team environments.");
  }

  if (matchedSkills.some(s => ["python", "javascript", "typescript"].includes(s)) &&
      !matchedSkills.some(s => ["machine learning", "deep learning", "llm", "langchain"].includes(s))) {
    suggestions.push("With your programming foundation, exploring AI/ML could significantly boost your career prospects in the current market.");
  }

  return suggestions.slice(0, 5);
}

export interface SkillDetail {
  name: string;
  strength: "beginner" | "intermediate" | "advanced";
  category: string;
}

export interface AnalysisResult {
  matchScore: number;
  roleMatchScore: number;
  matchedSkills: string[];
  missingSkills: string[];
  skillDetails: SkillDetail[];
  skillsByCategory: Record<string, { matched: string[]; missing: string[] }>;
  learningPath: { skill: string; title: string; type: string; duration: string; priority: number; platform: string; difficulty: string }[];
  targetRole: string;
  roleDescription: string;
  suggestions: string[];
  strengths: string[];
  totalIndustrySkills: number;
}

export function getAvailableRoles(): string[] {
  return Object.keys(ROLE_PROFILES);
}

export function getRoleDescription(role: string): string {
  return ROLE_PROFILES[role]?.description || "";
}

export function analyzeSkillGap(resumeText: string, targetRole: string = "Full-Stack Developer"): AnalysisResult {
  const userSkills = extractSkills(resumeText);
  const allIndustrySkills = [...new Set(Object.values(INDUSTRY_SKILLS).flat())];
  const roleProfile = ROLE_PROFILES[targetRole];

  // Calculate match
  const matchedSkills = [...new Set(userSkills)];
  const missingSkills = allIndustrySkills.filter(s => !matchedSkills.includes(s));
  const matchScore = Math.round(cosineSimilarity(matchedSkills, allIndustrySkills) * 100);

  // Role-specific match score
  let roleMatchScore = 0;
  if (roleProfile) {
    const roleSkills = [...roleProfile.required, ...roleProfile.preferred];
    const matchedRoleSkills = roleSkills.filter(s => matchedSkills.includes(s));
    roleMatchScore = Math.round((matchedRoleSkills.length / roleSkills.length) * 100);
  }

  // Build skill details with strength estimation
  const skillDetails: SkillDetail[] = matchedSkills.map(skill => {
    const category = Object.entries(INDUSTRY_SKILLS).find(([, skills]) => skills.includes(skill))?.[0] || "Other";
    return {
      name: skill,
      strength: estimateSkillStrength(resumeText, skill),
      category
    };
  });

  // Categorize
  const skillsByCategory: Record<string, { matched: string[]; missing: string[] }> = {};
  for (const [category, skills] of Object.entries(INDUSTRY_SKILLS)) {
    const uniqueSkills = [...new Set(skills)];
    skillsByCategory[category] = {
      matched: uniqueSkills.filter(s => matchedSkills.includes(s)),
      missing: uniqueSkills.filter(s => !matchedSkills.includes(s)),
    };
  }

  // Build learning path prioritizing role-required skills
  const prioritizedMissing = roleProfile
    ? [
        ...roleProfile.required.filter(s => !matchedSkills.includes(s)),
        ...roleProfile.preferred.filter(s => !matchedSkills.includes(s)),
        ...missingSkills.filter(s => !roleProfile.required.includes(s) && !roleProfile.preferred.includes(s))
      ]
    : missingSkills;

  const learningPath = [...new Set(prioritizedMissing)]
    .filter(skill => LEARNING_RESOURCES[skill])
    .map((skill, i) => ({
      skill,
      ...LEARNING_RESOURCES[skill],
      priority: i + 1,
    }))
    .slice(0, 10);

  // Generate suggestions
  const suggestions = generateSuggestions(matchedSkills, missingSkills, targetRole);

  // Identify strengths
  const strengths: string[] = [];
  for (const [category, { matched }] of Object.entries(skillsByCategory)) {
    const total = INDUSTRY_SKILLS[category]?.length || 1;
    const pct = (matched.length / total) * 100;
    if (pct >= 50) {
      strengths.push(category);
    }
  }

  return {
    matchScore,
    roleMatchScore,
    matchedSkills,
    missingSkills,
    skillDetails,
    skillsByCategory,
    learningPath,
    targetRole,
    roleDescription: roleProfile?.description || "",
    suggestions,
    strengths,
    totalIndustrySkills: allIndustrySkills.length,
  };
}

export function parseTextFromFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      resolve(text);
    };
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsText(file);
  });
}
