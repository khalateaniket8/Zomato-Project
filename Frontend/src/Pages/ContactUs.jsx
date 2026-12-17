import React, { useState } from 'react'

const ContactUs = () => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    message: ''
  })

  const submitHandler = (e) => {
    e.preventDefault()

    alert('Thank you! Your message has been submitted.')

    setFormData({
      name: '',
      email: '',
      mobile: '',
      message: ''
    })
  }

  return (
    <div className='min-h-screen bg-[#fafafa]'>

      {/* Hero Section */}
      <div className='bg-[#e23744] text-white py-16 px-6 text-center'>
        <h1 className='text-4xl md:text-5xl font-bold'>
          Contact Us
        </h1>

        <p className='mt-4 text-lg text-white/90'>
          We would love to hear from you!
        </p>

        <p className='mt-2 text-white/80'>
          Have a question, suggestion or feedback? Get in touch with us.
        </p>
      </div>

      {/* Contact Section */}
      <div className='max-w-6xl mx-auto px-6 py-14'>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-10'>

          {/* Left Side */}
          <div className='bg-white rounded-2xl p-8 shadow-sm border border-gray-100'>

            <h2 className='text-3xl font-bold text-gray-800'>
              How can we help?
            </h2>

            <p className='text-gray-500 mt-3 leading-6'>
              Whether you have a question about your order, restaurant,
              account or our services, our team is here to help.
            </p>

            <div className='mt-8 space-y-6'>

              <div className='flex items-start gap-4'>
                <div className='w-12 h-12 rounded-full bg-red-50 flex items-center justify-center'>
                  <i className='ri-customer-service-2-line text-2xl text-[#e23744]'></i>
                </div>

                <div>
                  <h3 className='font-semibold text-gray-800'>
                    Customer Support
                  </h3>
                  <p className='text-gray-500 text-sm mt-1'>
                    Get help with your orders and account.
                  </p>
                </div>
              </div>

              <div className='flex items-start gap-4'>
                <div className='w-12 h-12 rounded-full bg-red-50 flex items-center justify-center'>
                  <i className='ri-mail-line text-2xl text-[#e23744]'></i>
                </div>

                <div>
                  <h3 className='font-semibold text-gray-800'>
                    Email Support
                  </h3>
                  <p className='text-gray-500 text-sm mt-1'>
                    support@zomatoclone.com
                  </p>
                </div>
              </div>

              <div className='flex items-start gap-4'>
                <div className='w-12 h-12 rounded-full bg-red-50 flex items-center justify-center'>
                  <i className='ri-feedback-line text-2xl text-[#e23744]'></i>
                </div>

                <div>
                  <h3 className='font-semibold text-gray-800'>
                    Feedback
                  </h3>
                  <p className='text-gray-500 text-sm mt-1'>
                    Share your feedback and help us improve.
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Right Side Form */}
          <div className='bg-white rounded-2xl p-8 shadow-sm border border-gray-100'>

            <h2 className='text-2xl font-bold text-gray-800'>
              Send us a message
            </h2>

            <form onSubmit={submitHandler} className='mt-6 space-y-5'>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  Full Name
                </label>

                <input
                  type='text'
                  placeholder='Enter your full name'
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value
                    })
                  }
                  className='w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#e23744]'
                  required
                />
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  Email Address
                </label>

                <input
                  type='email'
                  placeholder='Enter your email'
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      email: e.target.value
                    })
                  }
                  className='w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#e23744]'
                  required
                />
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  Mobile Number
                </label>

                <input
                  type='tel'
                  placeholder='Enter your mobile number'
                  value={formData.mobile}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      mobile: e.target.value
                    })
                  }
                  className='w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#e23744]'
                />
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  Message
                </label>

                <textarea
                  rows='5'
                  placeholder='Write your message...'
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      message: e.target.value
                    })
                  }
                  className='w-full border border-gray-300 rounded-lg px-4 py-3 outline-none resize-none focus:border-[#e23744]'
                  required
                ></textarea>
              </div>

              <button
                type='submit'
                className='w-full bg-[#e23744] text-white py-3 rounded-lg font-semibold hover:bg-[#c91f2d] transition active:scale-[0.98]'
              >
                Submit Feedback
              </button>

            </form>

          </div>

        </div>

        {/* Bottom Information */}
        <div className='mt-12 bg-white rounded-2xl p-8 border border-gray-100 shadow-sm text-center'>

          <i className='ri-map-pin-line text-4xl text-[#e23744]'></i>

          <h2 className='text-2xl font-bold text-gray-800 mt-3'>
            Need immediate help?
          </h2>

          <p className='text-gray-500 mt-2'>
            For live order-related issues, please use the support section
            available in the Zomato app.
          </p>

        </div>

      </div>

    </div>
  )
}

export default ContactUs