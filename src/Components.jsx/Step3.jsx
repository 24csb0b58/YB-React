import React from "react";

const Step3 = ({
  scheme,
  answers,
  setAnswers,
  setStep,
  setEligible,
}) => {
  const handleChange = (id, value) => {
    setAnswers((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const checkEligibility = () => {
    let eligible = true;

    scheme.eligibilityQuestions.forEach((q) => {
      const answer = answers[q.id];

      // Boolean Questions
      if (q.type === "boolean") {
        if (answer === undefined) {
          eligible = false;
          return;
        }

        if (String(answer) !== String(q.requiredValue)) {
          eligible = false;
        }
      }

      // Number Questions
      else {
        const value = Number(answer);

        if (q.operator === "<") {
          if (!(value < q.requiredValue)) eligible = false;
        }

        if (q.operator === "<=") {
          if (!(value <= q.requiredValue)) eligible = false;
        }

        if (q.operator === ">=") {
          if (!(value >= q.requiredValue)) eligible = false;
        }

        if (q.operator === ">") {
          if (!(value > q.requiredValue)) eligible = false;
        }
      }
    });

    setEligible(eligible);

    setStep(4);
  };

  return (
    <div>

      <h2 className="text-2xl font-bold mb-8">
        Eligibility Questions
      </h2>

      {scheme.eligibilityQuestions.map((q, index) => (

        <div key={q.id} className="mb-8">

          <p className="font-semibold mb-4">
            {index + 1}. {q.question}
          </p>

          {q.type === "boolean" ? (

            <div className="space-x-6">

              <label>

                <input
                  type="radio"
                  name={q.id}
                  checked={answers[q.id] === true}
                  onChange={() =>
                    handleChange(q.id, true)
                  }
                />

                <span className="ml-2">
                  Yes
                </span>

              </label>

              <label>

                <input
                  type="radio"
                  name={q.id}
                  checked={answers[q.id] === false}
                  onChange={() =>
                    handleChange(q.id, false)
                  }
                />

                <span className="ml-2">
                  No
                </span>

              </label>

            </div>

          ) : (

            <input
              type="number"
              value={answers[q.id] || ""}
              onChange={(e) =>
                handleChange(
                  q.id,
                  e.target.value
                )
              }
              className="border border-gray-300 rounded-lg p-3 w-full"
            />

          )}

        </div>

      ))}

      <div className="flex justify-between">

        <button
          onClick={() => setStep(2)}
          className="bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600"
        >
          ← Previous
        </button>

        <button
          onClick={checkEligibility}
          className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800"
        >
          Check Eligibility
        </button>

      </div>

    </div>
  );
};

export default Step3;