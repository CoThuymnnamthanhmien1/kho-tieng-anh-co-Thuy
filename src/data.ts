export type Topic = {
  id: number;
  title: string;
  english: string;
  emoji: string;
  description: string;
};

export const initialTopics: Topic[] = [
  { id: 1, title: "Trường mầm non", english: "My Kindergarten", emoji: "🏫", description: "Bé khám phá lớp học, cô giáo, bạn bè và đồ dùng học tập." },
  { id: 2, title: "Bản thân bé", english: "About Me", emoji: "👧", description: "Bé làm quen với tên gọi, cơ thể và cảm xúc của mình." },
  { id: 3, title: "Gia đình bé", english: "My Family", emoji: "👨‍👩‍👧", description: "Bé gọi tên những người thân yêu trong gia đình." },
  { id: 4, title: "Nghề nghiệp", english: "Jobs", emoji: "👩‍⚕️", description: "Bé nhận biết một số nghề nghiệp quen thuộc." },
  { id: 5, title: "Động vật", english: "Animals", emoji: "🐘", description: "Bé khám phá các con vật gần gũi." },
  { id: 6, title: "Thực vật", english: "Plants", emoji: "🌻", description: "Bé tìm hiểu cây xanh, hoa và quả." },
  { id: 7, title: "Giao thông", english: "Transport", emoji: "🚗", description: "Bé làm quen với phương tiện giao thông." },
  { id: 8, title: "Tết", english: "Tet Holiday", emoji: "🧧", description: "Bé khám phá ngày Tết và phong tục thân thuộc." },
  { id: 9, title: "Hiện tượng tự nhiên", english: "Weather and Nature", emoji: "🌦️", description: "Bé nhận biết nắng, mưa, gió và bầu trời." },
  { id: 10, title: "Quê hương, đất nước, Bác Hồ", english: "My Homeland and Vietnam", emoji: "🇻🇳", description: "Bé làm quen với quê hương và đất nước Việt Nam." },
  { id: 11, title: "Trường tiểu học", english: "My Primary School", emoji: "🎒", description: "Bé làm quen với trường tiểu học thân yêu." }
];

export const schoolWords = [
  { english: "School", vietnamese: "Trường học", emoji: "🏫", pronunciation: "/skuːl/" },
  { english: "Teacher", vietnamese: "Cô giáo", emoji: "👩‍🏫", pronunciation: "/ˈtiː.tʃər/" },
  { english: "Friend", vietnamese: "Bạn bè", emoji: "🧒", pronunciation: "/frend/" },
  { english: "Book", vietnamese: "Quyển sách", emoji: "📖", pronunciation: "/bʊk/" },
  { english: "Bag", vietnamese: "Cặp sách", emoji: "🎒", pronunciation: "/bæɡ/" }
];

export const schoolQuiz = [
  {
    question: "What is this?",
    vietnamese: "Đây là gì?",
    emoji: "🏫",
    options: ["School", "Book", "Dog"],
    answer: "School",
    explanation: "School nghĩa là trường học."
  },
  {
    question: "Who is she?",
    vietnamese: "Cô ấy là ai?",
    emoji: "👩‍🏫",
    options: ["Teacher", "Friend", "Cat"],
    answer: "Teacher",
    explanation: "Teacher nghĩa là cô giáo."
  },
  {
    question: "What is this?",
    vietnamese: "Đây là gì?",
    emoji: "📖",
    options: ["Bag", "Book", "Ball"],
    answer: "Book",
    explanation: "Book nghĩa là quyển sách."
  }
];
