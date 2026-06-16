import { useState } from "react";

export function QuizView({ questions, onSubmit }: any) {
  const [selectedAnswers, setSelectedAnswers] = useState<string[]>(
    Array(questions.length).fill("")
  );

  const [result, setResult] = useState<any>(null);

  const handleSelect = (qIndex: number, option: string) => {
    const updated = [...selectedAnswers];
    updated[qIndex] = option;
    setSelectedAnswers(updated);
  };

  const calculateScore = () => {
    let correct = 0;

    questions.forEach((q: any, index: number) => {
      const selected = selectedAnswers[index];

      if (
        selected &&
        selected.trim().toLowerCase() ===
          q.answer.trim().toLowerCase()
      ) {
        correct++;
      }
    });

    return correct;
  };

  const handleSubmit = () => {
    const correct = calculateScore();
    const total = questions.length;

    const percentage = correct / total;
    const rating = Math.round((1 + percentage * 9) * 10) / 10;

    setResult({
      correct,
      total,
      percentage,
      rating,
    });
  };

  // 🔥 RESULT SCREEN
  if (result) {
    return (
      <div className="p-6 text-center space-y-6">
        <h2>Quiz Result</h2>

        <div className="bg-card p-6 rounded-xl space-y-2">
          <p>Correct Answers: {result.correct} / {result.total}</p>
          <p>Accuracy: {(result.percentage * 100).toFixed(1)}%</p>
          <p className="text-xl font-bold text-primary">
            Rating: {result.rating}
          </p>
        </div>

        {/* 🔥 FIXED BUTTON */}
        <button
          onClick={() => {
            console.log("CLICKED CONTINUE");

            if (!onSubmit) {
              console.error("onSubmit not passed!");
              return;
            }

            if (!result || result.rating === undefined) {
              console.error("Invalid result");
              return;
            }

            // 🔥 FORCE EXECUTION
            setTimeout(() => {
              onSubmit(result.rating);
            }, 0);
          }}
          className="bg-primary text-white px-4 py-2 rounded-lg"
        >
          Continue to Analysis
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <h2>Quiz</h2>

      {questions.map((q: any, index: number) => (
        <div key={index} className="bg-card p-4 rounded-xl">
          <p className="font-semibold">{q.question}</p>

          <div className="mt-3 space-y-2">
            {q.options.map((opt: string, i: number) => (
              <button
                key={i}
                onClick={() => handleSelect(index, opt)}
                className={`block w-full text-left px-3 py-2 rounded-lg border ${
                  selectedAnswers[index] === opt
                    ? "bg-primary text-white"
                    : "bg-background"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      ))}

      <button
        onClick={handleSubmit}
        disabled={selectedAnswers.includes("")}
        className="bg-primary text-white px-4 py-2 rounded-lg disabled:opacity-50"
      >
        Submit Quiz
      </button>
    </div>
  );
}