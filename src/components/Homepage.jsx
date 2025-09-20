import React from 'react'
import homeimg from '../assets/Homepage_img.jpg' // Make sure you have a relevant image here

const Homepage = () => {
  return (
    <div className="min-h-screen bg-gray-50" data-oid="x75-4w3">
      {/* Hero Section with Landscape Image */}
      <div
        className="relative h-screen w-full overflow-hidden"
        data-oid="-bq7ty:">

        <div className="absolute inset-0" data-oid="yljlzt6">
          <img
            src={homeimg}
            className="w-full h-full object-cover"
            data-oid="2dgd:ui" />
        </div>

        {/* Hero Content */}
        <div
          className="relative z-10 flex items-center justify-center h-full px-4"
          data-oid="39a_gb-">

          <div className="text-center text-white max-w-4xl" data-oid="11-:h1-">
            <h1
              className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight"
              data-oid="3jgnt40">

              Intelligent Health Insights, Instantly
            </h1>
            <p
              className="text-xl md:text-2xl text-gray-200 font-light leading-relaxed"
              data-oid="odg-cr2">

              Your personal AI-powered health companion. Understand your symptoms and get clear, actionable insights in minutes.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content After Image */}
      <div className="max-w-6xl mx-auto px-6 py-20" data-oid="2v7445d">
        {/* Introduction Section */}
        <div className="text-center mb-16" data-oid="kscszh7">
          <h2
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight"
            data-oid=".is40f1">

            Your Health, Clarified
          </h2>
          <div className="max-w-4xl mx-auto space-y-6" data-oid="wkv73r0">
            <p
              className="text-lg md:text-xl text-gray-700 leading-relaxed font-light"
              data-oid="l6von.d">

              In a world of uncertainty, getting clear information about your health shouldn't be complicated. Our platform uses advanced AI to analyze your symptoms and provide you with a potential prognosis, helping you make informed decisions.
            </p>
            <p
              className="text-lg md:text-xl text-gray-700 leading-relaxed font-light"
              data-oid="zn__i8:">

              Whether you're dealing with a common cold or a more complex issue, our tool offers a first step towards understanding your body. Get instant insights and find the right path to feeling better.
            </p>
          </div>
        </div>

        {/* Feature Grid */}
        <div
          className="grid md:grid-cols-2 gap-16 items-start mb-20"
          data-oid="q9jv3rv">

          <div data-oid="p30:78r">
            <h3
              className="text-3xl font-bold text-gray-900 mb-6 leading-tight"
              data-oid="e1_1ax4">

              Powered by Smart Technology
            </h3>
            <p
              className="text-lg text-gray-600 leading-relaxed mb-6"
              data-oid="e78aah-">

              Our prediction model is built on a comprehensive dataset of diseases and their corresponding symptoms. We leverage machine learning to find patterns and deliver accurate insights.
            </p>
            <p
              className="text-lg text-gray-600 leading-relaxed mb-6"
              data-oid="1hcrnr1">

              From common ailments to rarer conditions, we believe in the power of data to bring clarity and peace of mind. Join us in taking a proactive approach to your well-being.
            </p>
            <p
              className="text-lg text-gray-600 leading-relaxed"
              data-oid="7g:bdk4">

              Our system provides not just a prediction, but also a list of potential precautions and guidance, helping you understand the next steps you can take for your health.
            </p>
          </div>

          <div className="space-y-8" data-oid="nvpng1o">
            <div
              className="bg-white rounded-xl shadow-lg p-8 border border-gray-100"
              data-oid="y3.pwye">

              <div
                className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4"
                data-oid="7y0ywy_">

                <svg
                  className="w-6 h-6 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  data-oid="l6654s3">

                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                    data-oid="h1:6b3j">
                  </path>
                </svg>
              </div>
              <h4
                className="text-2xl font-semibold text-gray-900 mb-4"
                data-oid="1stax.p">

                Instant Symptom Analysis
              </h4>
              <p className="text-gray-600 leading-relaxed" data-oid="_ue-pq:">
                Simply select your symptoms from our comprehensive list, and our AI model will analyze the combination to provide a potential prognosis.
              </p>
            </div>

            <div
              className="bg-white rounded-xl shadow-lg p-8 border border-gray-100"
              data-oid="n1jnqlb">

              <div
                className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4"
                data-oid="3j8ot:8">

                <svg
                  className="w-6 h-6 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  data-oid="r-p2dko">

                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    data-oid="gkietnl">
                  </path>
                </svg>
              </div>
              <h4
                className="text-2xl font-semibold text-gray-900 mb-4"
                data-oid="iea.2:6">

                Find the Right Doctor
              </h4>
              <p className="text-gray-600 leading-relaxed" data-oid="zg07p3k">
                Based on your results, our platform can help you find and request an appointment with a doctor who specializes in the relevant area.
              </p>
            </div>
          </div>
        </div>

        {/* Additional Content Paragraphs */}
        <div
          className="bg-white rounded-xl shadow-sm p-12 mb-2 border border-gray-100"
          data-oid="3efkgtr">

          <h3
            className="text-3xl font-bold text-gray-900 mb-8 text-center"
            data-oid="buzza2n">

            A Modern Approach to Health Awareness
          </h3>
          <div
            className="grid md:grid-cols-1 gap-8 max-w-4xl mx-auto"
            data-oid="j1-su:s">

            <p
              className="text-lg text-gray-700 leading-relaxed"
              data-oid="wxn:ovu">

              We are committed to providing a secure and confidential experience. Your data is handled with the utmost privacy, ensuring you can explore your health concerns with peace of mind.
            </p>
            <p
              className="text-lg text-gray-700 leading-relaxed"
              data-oid="wq-_3al">

              Technology meets healthcare in our user-friendly platform. Our goal is to make complex medical information accessible and understandable, empowering you to have more informed conversations with your doctor.
            </p>
            <p
              className="text-lg text-gray-700 leading-relaxed"
              data-oid="elual1t">

              Our tool is designed for informational purposes and is not a substitute for professional medical advice. We prioritize your well-being by encouraging you to use our insights as a starting point for a consultation with a qualified healthcare provider.
            </p>
            <p
              className="text-lg text-gray-700 leading-relaxed"
              data-oid="::3:0cy">

              Join thousands of users who are taking a proactive step towards understanding their health. Get the clarity you need to move forward with confidence.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Homepage