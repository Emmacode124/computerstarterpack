import { useState } from "react";

const lessons = [
  { title: "Input Devices", content: "Keyboard, Mouse, Scanner are used to input data." },
  { title: "Output Devices", content: "Monitor, Printer, Speakers show results." },
  { title: "System Software", content: "Operating systems like Windows manage hardware." },
  { title: "Application Software", content: "Programs like Word, Excel help users." },
];

const questionBank = [
  { q: "Which is an input device?", options: ["Monitor", "Keyboard", "Speaker", "Printer"], answer: 1 },
  { q: "Software refers to:", options: ["Physical parts", "Programs", "Cables", "Hardware"], answer: 1 },
  { q: "Which is system software?", options: ["MS Word", "Windows OS", "Mouse", "CPU"], answer: 1 },
];

export default function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);

  const login = () => {
    if (!name) return alert("Enter name");
    setUser(name);
    setPage("dashboard");
  };

  const startQuiz = () => {
    setIndex(0);
    setScore(0);
    setPage("quiz");
  };

  const next = () => {
    if (selected === questionBank[index].answer) setScore(score + 1);
    setSelected(null);
    if (index + 1 < questionBank.length) setIndex(index + 1);
    else setPage("result");
  };

  if (page === "home")
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-600 to-blue-900 text-white">
        <h1 className="text-5xl font-bold mb-4">TechLearn Assess Pro</h1>
        <p className="mb-6">Learn Computer Hardware & Software + Take CBT Tests</p>
        <button className="bg-white text-indigo-700 px-6 py-3 rounded-xl" onClick={() => setPage("login")}>
          Get Started
        </button>
      </div>
    );

  if (page === "login")
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-2xl shadow-xl">
          <h2 className="text-2xl mb-4">Student Login</h2>
          <input className="border p-3 w-full mb-4" placeholder="Enter your name" onChange={(e) => setName(e.target.value)} />
          <button className="bg-indigo-600 text-white w-full py-3 rounded" onClick={login}>Login</button>
        </div>
      </div>
    );

  if (page === "dashboard")
    return (
      <div className="p-8">
        <h2 className="text-3xl font-bold mb-4">Welcome {user}</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {lessons.map((l, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow">
              <h3 className="font-bold mb-2">{l.title}</h3>
              <p>{l.content}</p>
            </div>
          ))}
        </div>
        <button className="mt-8 bg-indigo-600 text-white px-6 py-3 rounded" onClick={startQuiz}>Take Quiz</button>
      </div>
    );

  if (page === "quiz") {
    const q = questionBank[index];
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-xl">
          <h2 className="mb-6 font-bold">{q.q}</h2>
          {q.options.map((o, i) => (
            <button key={i} onClick={() => setSelected(i)} className={`block w-full p-3 mb-3 border rounded ${selected === i ? "bg-indigo-600 text-white" : ""}`}>
              {o}
            </button>
          ))}
          <button disabled={selected === null} className="mt-4 bg-indigo-600 text-white w-full py-3 rounded" onClick={next}>
            Next
          </button>
        </div>
      </div>
    );
  }

  if (page === "result")
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-3xl font-bold mb-4">Quiz Completed 🎉</h2>
        <p className="text-xl">Score: {score} / {questionBank.length}</p>
        <button className="mt-6 bg-indigo-600 text-white px-6 py-3 rounded" onClick={() => setPage("dashboard")}>
          Back to Dashboard
        </button>
      </div>
    );
}
