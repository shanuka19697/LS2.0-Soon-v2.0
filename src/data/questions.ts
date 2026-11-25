export type QuestionType = "choice" | "short-text" | "sentence-completion";

export interface QuestionOption {
  value: string;
  label: string;
  description?: string;
}

export interface SurveyQuestion {
  id: number;
  type: QuestionType;
  typeLabel: string;
  question: string;
  promptPrefix?: string;
  placeholder?: string;
  options?: QuestionOption[];
  allowOtherDetail?: boolean;
  columns?: 1 | 2;
  image: string;
  imageAlt: string;
}

export const SURVEY_QUESTIONS: SurveyQuestion[] = [
  {
    id: 1,
    type: "choice",
    typeLabel: "Multiple Choice",
    question: "Have you ever used an online platform for studying?",
    columns: 2,
    options: [
      { value: "Frequently", label: "Frequently" },
      { value: "Sometimes", label: "Sometimes" },
      { value: "Rarely", label: "Rarely" },
      { value: "Never", label: "Never" },
    ],
    image: "/images/quections-images/q1-online-study-boy.png",
    imageAlt: "Cheerful student with laptop pointing excitedly",
  },
  {
    id: 2,
    type: "short-text",
    typeLabel: "Short Answer",
    question: "What has been your best experience with online education?",
    placeholder: "Share a moment, feature, or lesson you really enjoyed...",
    image: "/images/quections-images/q2-best-experience-girl.png",
    imageAlt: "Smiling student holding colorful textbooks",
  },
  {
    id: 3,
    type: "short-text",
    typeLabel: "Short Answer",
    question: "What is the biggest challenge you have faced when learning online?",
    placeholder: "Tell us what slowed you down or felt frustrating...",
    image: "/images/quections-images/q3-challenge-thinking-girl.png",
    imageAlt: "Student sitting thoughtfully on a stack of books",
  },
  {
    id: 4,
    type: "choice",
    typeLabel: "Quick Pick",
    question:
      "Have you ever struggled to find suitable questions to practise what you learned?",
    columns: 1,
    options: [
      { value: "Yes", label: "Yes, quite often" },
      { value: "Sometimes", label: "Sometimes" },
      { value: "No", label: "No, never had trouble" },
    ],
    image: "/images/quections-images/q4-practice-questions-boy.png",
    imageAlt: "Student crouching with laptop ready to practise",
  },
  {
    id: 5,
    type: "choice",
    typeLabel: "Most Useful Resource",
    question: "What type of online learning resource do you find most useful?",
    columns: 2,
    allowOtherDetail: true,
    options: [
      { value: "MCQs", label: "MCQs" },
      { value: "Past papers", label: "Past papers" },
      { value: "Video lessons", label: "Video lessons" },
      { value: "Quizzes", label: "Quizzes" },
      { value: "Explanations", label: "Explanations" },
      { value: "Other", label: "Other" },
    ],
    image: "/images/quections-images/q5-useful-resources-boy.png",
    imageAlt: "Student standing with open Learn-Steer laptop",
  },
  {
    id: 6,
    type: "choice",
    typeLabel: "Feedback Preference",
    question:
      "After answering a set of questions, what feedback would help you most?",
    columns: 2,
    options: [
      { value: "Score", label: "Score" },
      { value: "Explanations", label: "Explanations" },
      { value: "Weak areas", label: "Weak areas" },
      { value: "Progress tracking", label: "Progress tracking" },
    ],
    image: "/images/quections-images/q6-feedback-reading-girl.png",
    imageAlt: "Student reading an open Learn-Steer guide book",
  },
  {
    id: 7,
    type: "short-text",
    typeLabel: "Short Answer",
    question: "What would motivate you to practise questions regularly?",
    placeholder: "E.g., daily streaks, instant hints, study rewards...",
    image: "/images/quections-images/q7-motivation-thumbsup-boy.png",
    imageAlt: "Motivated student giving a thumbs up with laptop",
  },
  {
    id: 8,
    type: "choice",
    typeLabel: "Community & Gamification",
    question:
      "Would you enjoy educational challenges with scores and leaderboards?",
    columns: 1,
    options: [
      { value: "Definitely", label: "Definitely" },
      { value: "Maybe", label: "Maybe" },
      { value: "Not interested", label: "Not interested" },
    ],
    image: "/images/quections-images/q8-challenges-excited-girl.png",
    imageAlt: "Excited student pointing toward learning challenges",
  },
  {
    id: 9,
    type: "short-text",
    typeLabel: "Short Answer",
    question:
      "If you could add one feature to an educational website, what would it be?",
    placeholder: "Describe your dream study feature...",
    image: "/images/quections-images/q9-feature-idea-boy.png",
    imageAlt: "Student sharing a creative feature idea with laptop",
  },
  {
    id: 10,
    type: "sentence-completion",
    typeLabel: "Open-Ended",
    question: "Complete this sentence:",
    promptPrefix: "Online education would be much better if...",
    placeholder: "...your honest thought to complete the sentence.",
    image: "/images/quections-images/q10-vision-future-girl.png",
    imageAlt: "Student envisioning the future of online education",
  },
];

export const COMPLETION_IMAGES = {
  boy: "/images/quections-images/complete-student-boy.png",
  girl: "/images/quections-images/complete-student-girl.png",
};
