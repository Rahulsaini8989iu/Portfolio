'use client';

import { useState, useEffect } from "react";

export default function TasksDashboard() {

  /* OTP */
  const [otp, setOtp] = useState("");
  const generateOTP = () =>
    setOtp(Math.floor(100000 + Math.random() * 900000).toString());

  /* Password */
  const [password, setPassword] = useState("");
  const generatePassword = () => {
    const chars =
      "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%";
    let pass = "";
    for (let i = 0; i < 12; i++)
      pass += chars[Math.floor(Math.random() * chars.length)];
    setPassword(pass);
  };

  /* Calculator */
  const [calc, setCalc] = useState("");
  const calculate = () => {
    try {
      setCalc(eval(calc).toString());
    } catch {
      setCalc("Error");
    }
  };

  /* Joke */
  const jokesFallback = [
    "Why do programmers prefer dark mode? Because light attracts bugs!",
    "Debugging: Removing bugs from code.",
    "I told my code a joke… it didn’t react.",
    "Why Java devs wear glasses? Because they don’t C#."
  ];
  const [joke, setJoke] = useState("");

  const fetchJoke = async () => {
    try {
      const res = await fetch(
        "https://official-joke-api.appspot.com/random_joke"
      );
      const data = await res.json();
      setJoke(data.setup + " — " + data.punchline);
    } catch {
      setJoke(
        jokesFallback[Math.floor(Math.random() * jokesFallback.length)]
      );
    }
  };

  /* Quiz */
  const questions = [
    { q: "Capital of India?", a: "Delhi", o: ["Delhi", "Mumbai", "Pune"] },
    { q: "HTML stands for?", a: "HyperText Markup Language", o: ["HighText", "HyperText Markup Language", "HomeText"] },
    { q: "JS is?", a: "Programming Language", o: ["Library", "Programming Language", "Browser"] },
    { q: "React is?", a: "Library", o: ["Framework", "Library", "Language"] },
    { q: "CSS used for?", a: "Styling", o: ["Logic", "Styling", "Database"] },
    { q: "MongoDB is?", a: "Database", o: ["Server", "Database", "Language"] },
    { q: "Tailwind is?", a: "CSS Framework", o: ["JS", "CSS Framework", "DB"] },
    { q: "Next.js based on?", a: "React", o: ["Vue", "React", "Angular"] },
    { q: "Node.js runtime?", a: "JS Runtime", o: ["DB", "JS Runtime", "Browser"] },
    { q: "API stands for?", a: "Application Programming Interface", o: ["App Page", "Application Programming Interface", "Array Program"] }
  ];

  const [index, setIndex] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);

  const nextQuestion = (opt) => {
    if (opt === questions[index].a) setCorrect(correct + 1);
    else setWrong(wrong + 1);

    if (index < 9) setIndex(index + 1);
  };

  /* Random Color */
  const [color, setColor] = useState("#22c55e");
  const [run, setRun] = useState(false);

  useEffect(() => {
    let i;
    if (run) {
      i = setInterval(() => {
        setColor("#" + Math.floor(Math.random() * 16777215).toString(16));
      }, 600);
    }
    return () => clearInterval(i);
  }, [run]);

  return (
    <div
      className="min-h-screen p-10 bg-neutral-950 text-white"
      style={{ transition: "0.3s" }}
    >

      <h1 className="text-4xl font-bold text-center mb-10">
        Advanced Tasks Dashboard
      </h1>

      <div className="grid md:grid-cols-2 gap-8">

        {/* OTP */}
        <div className="p-6 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700">
          <h2 className="text-xl mb-3">OTP Generator</h2>

          <div className="flex gap-2 mb-4">
            {otp.split("").map((n, i) => (
              <div
                key={i}
                className="w-12 h-12 bg-black/50 flex items-center justify-center rounded text-lg"
              >
                {n}
              </div>
            ))}
          </div>

          <button onClick={generateOTP} className="bg-black px-4 py-2 rounded">
            Generate OTP
          </button>
        </div>

        {/* Password */}
        <div className="p-6 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600">
          <h2>Password Generator</h2>

          <input
            value={password}
            readOnly
            className="w-full text-black px-3 py-2 rounded my-3"
          />

          <button onClick={generatePassword} className="bg-black px-4 py-2 rounded">
            Generate
          </button>
        </div>

        {/* Calculator */}
        <div className="p-6 rounded-xl bg-gradient-to-br from-green-600 to-emerald-700">
          <h2>Calculator</h2>

          <input
            value={calc}
            readOnly
            className="w-full text-black px-3 py-2 rounded my-3"
          />

          <div className="grid grid-cols-4 gap-2">
            {"789/456*123-0.+".split("").map((b) => (
              <button
                key={b}
                onClick={() => setCalc(calc + b)}
                className="bg-black/50 p-2 rounded"
              >
                {b}
              </button>
            ))}

            <button
              onClick={() => setCalc("")}
              className="bg-red-600 p-2 rounded"
            >
              C
            </button>

            <button
              onClick={calculate}
              className="bg-yellow-500 p-2 rounded col-span-3"
            >
              =
            </button>
          </div>
        </div>

        {/* Joke */}
        <div className="p-6 rounded-xl bg-gradient-to-br from-orange-500 to-red-600">
          <h2>Random Joke</h2>
          <p className="my-3">{joke}</p>
          <button onClick={fetchJoke} className="bg-black px-4 py-2 rounded">
            Get Joke
          </button>
        </div>

        {/* Quiz */}
        <div className="p-6 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-700 col-span-2">
          <h2>General Quiz</h2>

          {index < 10 ? (
            <>
              <p className="my-4 text-lg">{questions[index].q}</p>

              {questions[index].o.map((opt) => (
                <button
                  key={opt}
                  onClick={() => nextQuestion(opt)}
                  className="block w-full bg-black/40 p-2 rounded mb-2"
                >
                  {opt}
                </button>
              ))}
            </>
          ) : (
            <div>
              <h3 className="text-xl">Quiz Completed</h3>
              <p>Correct: {correct}</p>
              <p>Wrong: {wrong}</p>
              <p>Score: {correct}/10</p>
            </div>
          )}
        </div>

        {/* Random Color */}
        <div className="p-6 rounded-xl bg-gradient-to-br from-yellow-400 to-lime-600 col-span-2">
          <h2>Random Color Generator</h2>

          <div
            style={{ background: color }}
            className="h-28 rounded mb-4 shadow-xl"
          />

          <button onClick={() => setRun(true)} className="bg-black px-4 py-2 mr-3 rounded">
            Start
          </button>

          <button onClick={() => setRun(false)} className="bg-black px-4 py-2 rounded">
            Stop
          </button>
        </div>

      </div>
    </div>
  );
}
