export interface DailyQuote {
  quote: string;
  author: string;
  context: string;
}

export const DAILY_QUOTES: DailyQuote[] = [
  {
    quote: "New timetable banane se marks nahi aate. Timetable follow karne se aate hain, Maharaj.",
    author: "Acharya Kalpesh Tiwari",
    context: "Procrastination Engineering"
  },
  {
    quote: "Body ko charging chahiye; tumhara brain 2% battery pe JEE topper mode nahi chalayega.",
    author: "Dr. Sote Raho Sharma",
    context: "Nindshastra"
  },
  {
    quote: "Mere confidence ke 100 marks hain, calculation ke 2. Dono ko mix mat karo.",
    author: "Prof. Tukka Ram Aggarwal",
    context: "Bakchodi Mathematics"
  },
  {
    quote: "WhatsApp forward ka font bold hai; iska matlab research PhD nahi hai.",
    author: "Er. Forward Kumar Verma",
    context: "Fake Intelligence"
  },
  {
    quote: "Kal se padhunga is the national anthem of unfinished plans.",
    author: "Acharya Kalpesh Tiwari",
    context: "Procrastination Engineering"
  },
  {
    quote: "47 screenshots notes nahi hote. Woh tumhara digital museum hai.",
    author: "Dr. Sote Raho Sharma",
    context: "Nindshastra"
  },
  {
    quote: "Graph mein RGB gradient daalne se data sach nahi ho jaata.",
    author: "Prof. Tukka Ram Aggarwal",
    context: "Bakchodi Mathematics"
  },
  {
    quote: "AI ne confident answer diya? Achha. Ab uska viva lo.",
    author: "Er. Forward Kumar Verma",
    context: "Fake Intelligence"
  },
  {
    quote: "To-do list itni lambi mat banao ki usko dekhkar hi retirement lene ka man kare.",
    author: "Acharya Kalpesh Tiwari",
    context: "Procrastination Engineering"
  },
  {
    quote: "Nindshastra pass karne ka matlab 24 ghante sona nahi; sahi waqt par sona aur jagna seekhna hai.",
    author: "Dr. Sote Raho Sharma",
    context: "Nindshastra"
  }
];

export const getRandomQuote = (): DailyQuote => {
  const index = Math.floor(Math.random() * DAILY_QUOTES.length);
  return DAILY_QUOTES[index];
};
