import React from 'react'
import Navbar from '../Components.jsx/Navbar'
import Footer from '../Components.jsx/Footer'

const About = () => {
  return (
    <>
    <Navbar />
     
      <section className="bg-gradient-to-r from-blue-600 to-blue-400 text-white py-24 px-6 text-center">

        <h1 className="text-5xl font-bold mb-5">
          About YojanaBharat
        </h1>

        <p className="text-xl max-w-3xl mx-auto">
          Helping every citizen discover the right government
          scheme quickly and easily.
        </p>

      </section>

      {/* Mission */}

      <section className="max-w-7xl mx-auto px-10 py-20 flex items-center justify-between gap-16">

        <div className="w-1/2">

          <h2 className="text-4xl font-bold text-blue-700 mb-6">
            Our Mission
          </h2>

          <p className="text-gray-600 leading-8">

            Many citizens are unaware of government schemes
            because information is scattered across multiple
            websites.

            <br />
            <br />

            YojanaBharat brings every scheme together in one
            platform where users can search, understand,
            check eligibility and access important information
            within minutes.

          </p>

        </div>

        <div className="w-2/5">

          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvPpcnJRqX-HYC2tmsLWzRKIY5LWLKVWtvmKOwVW3AgQ&s=10"
            alt="Mission"
            className="rounded-xl shadow-lg"
          />

        </div>

      </section>

      {/* Features */}

      <section className="bg-gray-50 py-20">

        <h2 className="text-4xl font-bold text-center text-blue-700 mb-14">

          Why Choose YojanaBharat?

        </h2>

        <div className="grid grid-cols-2 gap-8 max-w-6xl mx-auto">

          {[
            {
              title: "Easy Search",
              desc: "Search thousands of government schemes quickly."
            },
            {
              title: "Eligibility Checker",
              desc: "Instantly check whether you qualify."
            },
            {
              title: "Latest Updates",
              desc: "Stay updated with newly launched schemes."
            },
            {
              title: "Complete Information",
              desc: "Benefits, documents and application process."
            }
          ].map((item) => (

            <div
              key={item.title}
              className="bg-white p-8 rounded-2xl shadow-md hover:-translate-y-2 transition"
            >

              <h3 className="text-2xl font-semibold text-blue-700 mb-4">

                {item.title}

              </h3>

              <p className="text-gray-600">

                {item.desc}

              </p>

            </div>

          ))}

        </div>

      </section>

      {/* How it Works */}

      <section className="bg-blue-600 text-white py-20">

        <h2 className="text-4xl font-bold text-center mb-14">

          How It Works

        </h2>

        <div className="flex justify-center gap-8">

          {[
            "Search Scheme",
            "Read Details",
            "Check Eligibility",
            "Apply Online"
          ].map((step, index) => (

            <div
              key={index}
              className="bg-white text-blue-700 w-48 rounded-2xl p-8 text-center shadow-lg"
            >

              <h3 className="text-3xl font-bold mb-3">

                {index + 1}

              </h3>

              <p>{step}</p>

            </div>

          ))}

        </div>

      </section>

      {/* Problem & Solution */}

      <section className="py-20 max-w-5xl mx-auto">

        <h2 className="text-4xl font-bold text-center text-blue-700 mb-12">

          Why We Built This Platform

        </h2>

        <div className="space-y-8">

          <div className="bg-white shadow-lg rounded-2xl p-8">

            <h3 className="text-2xl font-semibold mb-4">

              🚨 Problem

            </h3>

            <p className="text-gray-600">

              Government schemes are spread across multiple
              websites and many citizens are unaware of
              the benefits available to them.

            </p>

          </div>

          <div className="bg-white shadow-lg rounded-2xl p-8">

            <h3 className="text-2xl font-semibold mb-4">

              💡 Our Solution

            </h3>

            <p className="text-gray-600">

              YojanaBharat brings all government schemes,
              eligibility checks and official links together
              in one user-friendly platform.

            </p>

          </div>

        </div>

      </section>

      {/* Vision */}

      <section className="bg-blue-50 py-20 text-center">

        <h2 className="text-4xl font-bold text-blue-700 mb-6">

          Our Vision

        </h2>

        <p className="max-w-3xl mx-auto text-gray-600 leading-8">

          To make government welfare schemes accessible,
          understandable and available to every citizen
          through technology.

        </p>

      </section>
     
    <Footer />
    </>
  )
}

export default About