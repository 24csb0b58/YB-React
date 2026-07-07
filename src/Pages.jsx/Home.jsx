import React from 'react'
import Navbar from '../Components.jsx/Navbar'
import Herohome from '../Components.jsx/Herohome'
import Whyusecard from '../Components.jsx/Whyusecard'
import Popularsch from '../Components.jsx/Popularsch'
import Working  from '../Components.jsx/Working'
const Home = () => {
  const data = [
    {
      heading: 'Find Schemes',
      content: 'Search government schemes based on category and requirements.'
    },
    {
      heading: 'Eligibility Checker',
      content: 'Enter your details and instantly check eligible schemes.'
    },
    {
      heading: 'Required Documents',
      content: 'View all necessary documents before applying.'
    }
  ]
  const data2=[
    {
      heading :'PM Kisan',
      category:'Farmar',
      detail:'Financial assistance for farmers.'
    },
    {
      heading :'Ayushman Bharat',
      category:'Health',
      detail:'Health insurance for eligible families'

    },
    {
      heading :'PM Awas',
      category:'Housing',
      detail:'Housing support for eligible citizens.'

    },{
      heading :'Sukanya Samriddhi',
      category:'Women',
      detail:'Savings scheme for girl children.'
    }
  ]
  const data3=[
    {
     steps:'Search'
    },
    {
    steps:'Check Eligibility'
    },
    {
     steps:'Read Details '
    },
    {
    steps:'Apply'
    }
  ]

  return (
    <>
  <Navbar />
  <Herohome />

  {/* Why Use Section */}
  <section className="py-20 bg-gray-100">
    <div className="text-center mb-14">
      <h2 className="text-4xl font-bold text-blue-900">
        Why Use YojanaBharat?
      </h2>

      <p className="text-lg text-gray-600 mt-4">
        Helping citizens discover government schemes faster and more easily.
      </p>
    </div>

    <div className="flex justify-center flex-wrap gap-8 px-10">
      {data.map((item, index) => (
        <Whyusecard
          key={index}
          heading={item.heading}
          content={item.content}
        />
      ))}
    </div>
  </section>
{/* popular scheme */}
  <section className="py-20 bg-white">

  <div className="text-center mb-14">
    <h2 className="text-4xl font-bold text-blue-900">
      Popular Government Schemes
    </h2>

    <p className="text-lg text-gray-600 mt-4">
      Explore some of the most popular government schemes available for citizens.
    </p>
  </div>

  <div className="flex justify-center flex-wrap gap-8 px-10">
    {data2.map((item, index) => (
      <Popularsch
        key={index}
        heading={item.heading}
        category={item.category}
        detail={item.detail}
      />
    ))}
  </div>

</section>

<section className="py-20 bg-blue-600">

  <div className="text-center mb-14">
    <h2 className="text-4xl font-bold text-white">
      How It Works?
    </h2>

    <p className="text-blue-100 mt-4 text-lg">
      Follow these simple steps to find and apply for government schemes.
    </p>
  </div>

  <div className="flex justify-center flex-wrap gap-8">
    {data3.map((item, index) => (
      <Working
        key={index}
        num={index + 1}
        steps={item.steps}
      />
    ))}
  </div>

</section>

<div className='h-40 bg-blue-950 '>
  <div className='text-center py-13 '>
    <h2 className='font-bold text-3xl text-white'>YojanaBharat </h2>
    <h4 className='text-blue-300'>
Helping citizens discover government schemes easily.
    </h4>
  </div>
</div>
</>
  )
}

export default Home