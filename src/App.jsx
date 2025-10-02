import React, { useEffect, useState } from "react";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";

const quizData = [
  {
    id: 1,
    question: "1.What is the capital of France?",
    options: [
      { id: "a", text: "Paris" },
      { id: "b", text: "London" },
      { id: "c", text: "Berlin" },
      { id: "d", text: "Madrid" },
    ],
    correctOptionId: "a",
  },
  {
    id: 2,
    question: "2.Which language is primarily used for web development?",
    options: [
      { id: "a", text: "Python" },
      { id: "b", text: "JavaScript" },
      { id: "c", text: "C++" },
      { id: "d", text: "Java" },
    ],
    correctOptionId: "b",
  },
  {
    id: 3,
    question: "3.What does HTML stand for?",
    options: [
      { id: "a", text: "Hyper Trainer Marking Language" },
      { id: "b", text: "Hyper Text Markup Language" },
      { id: "c", text: "Hyper Text Markdown Language" },
      { id: "d", text: "Hyperlinks and Text Markup Language" },
    ],
    correctOptionId: "b",
  },
  {
    id: 4,
    question: "4.Which planet is known as the Red Planet?",
    options: [
      { id: "a", text: "Earth" },
      { id: "b", text: "Mars" },
      { id: "c", text: "Jupiter" },
      { id: "d", text: "Venus" },
    ],
    correctOptionId: "b",
  },
  {
    id: 5,
    question: "5.Which of the following is a JavaScript framework?",
    options: [
      { id: "a", text: "React" },
      { id: "b", text: "Laravel" },
      { id: "c", text: "Django" },
      { id: "d", text: "Flask" },
    ],
    correctOptionId: "a",
  },
  {
    id: 6,
    question: "6.What is the largest mammal on Earth?",
    options: [
      { id: "a", text: "Elephant" },
      { id: "b", text: "Blue Whale" },
      { id: "c", text: "Giraffe" },
      { id: "d", text: "Shark" },
    ],
    correctOptionId: "b",
  },
  {
    id: 7,
    question: "7.Which gas do plants use for photosynthesis?",
    options: [
      { id: "a", text: "Oxygen" },
      { id: "b", text: "Carbon Dioxide" },
      { id: "c", text: "Nitrogen" },
      { id: "d", text: "Hydrogen" },
    ],
    correctOptionId: "b",
  },
  {
    id: 8,
    question: "8.Who is known as the Father of Computers?",
    options: [
      { id: "a", text: "Charles Babbage" },
      { id: "b", text: "Alan Turing" },
      { id: "c", text: "Bill Gates" },
      { id: "d", text: "Steve Jobs" },
    ],
    correctOptionId: "a",
  },
  {
    id: 9,
    question: "9.Which element has the chemical symbol 'O'?",
    options: [
      { id: "a", text: "Osmium" },
      { id: "b", text: "Oxygen" },
      { id: "c", text: "Oxide" },
      { id: "d", text: "Oganesson" },
    ],
    correctOptionId: "b",
  },
  {
    id: 10,
    question: "10.What is the smallest prime number?",
    options: [
      { id: "a", text: "0" },
      { id: "b", text: "1" },
      { id: "c", text: "2" },
      { id: "d", text: "3" },
    ],
    correctOptionId: "c",
  },
];

function App() {
  const [selectOption, setSelectOption] = useState({});
  // console.log(selectOption);
  const [score, setScore] = useState(0);
  const [page, setPage] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [timeLeft, setTimeLeft] = useState(300);
  const [timerActive, setTimerActive] = useState(false);
  const progress = (answered / quizData.length) * 100;
  const questionsPerPage = 5;
  const startIndex = page * questionsPerPage;
  const endIndex = startIndex + questionsPerPage;
  const currentQuestions = quizData.slice(startIndex, endIndex);
  const totalPages = Math.ceil(quizData.length / questionsPerPage);
  // Timer logic
  useEffect(() => {
    if (!timerActive) return;

    // যদি quiz শেষ হয়ে যায়, timer বন্ধ
    if (answered === quizData.length) {
      setTimerActive(false);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timerActive, answered]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  const handleSelect = (qId, optionId) => {
    if (!selectOption[qId] && timeLeft > 0) {
      if (!timerActive) setTimerActive(true); // Start timer on first click

      setSelectOption((prev) => ({
        ...prev,
        [qId]: optionId,
      }));
      setAnswered((prev) => prev + 1);

      const question = quizData.find((q) => q.id === qId);
      if (question.correctOptionId === optionId) {
        setScore((prev) => prev + 1);
      }
    }
  };
  const getFeedback = () => {
    if (score < 5) return "😞 Very Bad";
    if (score < 8) return "👍 You are on Progress";
    return "🌟 Excellent!";
  };
  return (
    <>
      <div className="sticky top-0 z-50 shadow bg-white p-4">
        <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
          <div
            className="bg-blue-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p className="text-sm font-medium text-gray-600">
          {answered} / {quizData.length} questions answered
        </p>
        <div className="flex justify-center mt-2">
          <svg className="w-12 h-12">
            <circle
              cx="50%"
              cy="50%"
              r="18"
              stroke="#e5e7eb" // light gray background
              strokeWidth="4"
              fill="none"
            />
            <circle
              cx="50%"
              cy="50%"
              r="18"
              stroke="#3b82f6" // blue color
              strokeWidth="4"
              fill="none"
              strokeDasharray={2 * Math.PI * 18} // circle circumference
              strokeDashoffset={2 * Math.PI * 18 * (1 - timeLeft / 40)} // remaining part
              strokeLinecap="round"
              transform="rotate(-90 24 24)" // start from top
            />
            <text
              x="50%"
              y="50%"
              textAnchor="middle"
              dominantBaseline="middle"
              className="text-sm font-medium fill-gray-700"
            >
              {timeLeft}s
            </text>
          </svg>
        </div>
      </div>

      <div className="max-w-2xl mx-auto p-6">
        <h3 className="text-center text-xl ">Your Score: {score}</h3>
        <h1 className="text-3xl font-bold mb-6 text-center">Quiz App</h1>
        {currentQuestions.map((data) => {
          const userAnswer = selectOption[data.id];
          // console.log(userAnswer);
          return (
            <div
              key={data.id}
              className="mb-6 p-4 border rounded-lg shadow-sm bg-white"
            >
              {" "}
              <h2 className="text-xl font-semibold mb-4">{data.question}</h2>
              <div className="flex flex-col gap-3">
                {data.options.map((option) => {
                  const isSelected = userAnswer === option.id;
                  const isCorrect = data.correctOptionId === option.id;
                  let optionClass =
                    "text-left p-3 rounded-lg border w-full flex justify-between items-center";
                  if (userAnswer) {
                    if (isCorrect) {
                      optionClass += " bg-green-100 border-green-400";
                    } else if (isSelected && !isCorrect) {
                      optionClass += " bg-red-100 border-red-400";
                    } else {
                      optionClass += " border-gray-300";
                    }
                  } else {
                    optionClass += " hover:bg-gray-100";
                  }

                  return (
                    <div key={option.id} className="">
                      {" "}
                      <button
                        className={optionClass}
                        disabled={!!userAnswer}
                        onClick={() => handleSelect(data.id, option.id)}
                      >
                        <span>{option.text}</span>
                        {userAnswer && isCorrect && (
                          <FaCheckCircle className="text-green-600" />
                        )}
                        {userAnswer && isSelected && !isCorrect && (
                          <FaTimesCircle className="text-red-600" />
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
        {/* Next Button */}
        <div className="text-center mt-6">
          {answered < quizData.length ? (
            <button
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              onClick={() => setPage(Math.min(page + 1, totalPages - 1))}
              disabled={currentQuestions.some((q) => !selectOption[q.id])}
            >
              Next
            </button>
          ) : (
            <>
              <p className="text-lg font-bold text-green-600">
                🎉 Quiz Finished!
              </p>
              <p className="text-xl mt-3">{getFeedback()}</p>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
