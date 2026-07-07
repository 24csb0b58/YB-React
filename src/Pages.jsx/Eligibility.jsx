import React, { useState } from "react";

import Navbar from "../Components.jsx/Navbar";

import Step1 from "../Components.jsx/Step1";
import Step2 from "../Components.jsx/Step2";
import Step3 from "../Components.jsx/Step3";
import Loading from "../Components.jsx/Loading";
import Result from "../Components.jsx/Result";
import ProgressBar from "../Components.jsx/ProgressBar";

import { allSchemes } from "../Data.jsx/schemes";

const Eligibility = () => {

  const [step, setStep] = useState(1);

  const [category, setCategory] = useState("");

  const [selectedScheme, setSelectedScheme] = useState(null);

  const [answers, setAnswers] = useState({});

  const [eligible, setEligible] = useState(false);

  const scheme = allSchemes.find(
    (item) => item.id === selectedScheme
  );

  return (

    <>
      <Navbar />

      <section className="min-h-screen flex justify-center items-center bg-gray-100 py-12">

        <div className="w-[700px] bg-white rounded-2xl shadow-xl p-10">

          <h1 className="text-4xl text-center font-bold text-blue-700 mb-3">
            Check Your Eligibility
          </h1>

          <p className="text-center text-gray-500 mb-10">
            Answer a few questions to know whether you are eligible
            for a government scheme.
          </p>

          <ProgressBar step={step} />

          {step === 1 && (

            <Step1
              category={category}
              setCategory={setCategory}
              setStep={setStep}
            />

          )}

          {step === 2 && (

            <Step2
              category={category}
              allSchemes={allSchemes}
              selectedScheme={selectedScheme}
              setSelectedScheme={setSelectedScheme}
              setStep={setStep}
            />

          )}

          {step === 3 && scheme && (

            <Step3
              scheme={scheme}
              answers={answers}
              setAnswers={setAnswers}
              setEligible={setEligible}
              setStep={setStep}
            />

          )}

          {step === 4 && (

            <Loading
              setStep={setStep}
            />

          )}

          {step === 5 && scheme && (

            <Result
              eligible={eligible}
              scheme={scheme}
            />

          )}

        </div>

      </section>

    </>
  );
};

export default Eligibility;