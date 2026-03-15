import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetteBox from '../components/NewsLetteBox'

const Contact = () => {
  return (
    <div>

      <div className='text-center text-2xl pt-10 border-t'>
        <Title text1={'CONTACT'} text2={'US'} />
      </div>

      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28'>
        <img src={assets.contact_img} className='w-full md:max-w-[480px]' alt="" />
        <div className='flex flex-col justify-center items-start gap-6'>
          <p className=' text-gray-600 font-semibold text-xl text-gray-600'>Our Store</p>
          <p className='text-gray-600 '>456202 Thomas St <br />Suite 350,Washington Usa</p>
          <p className='text-gray-600 '>Tel:(415)555-0132 <br />Email:abc@gmail.com</p>
          <p className='font-semibold tet-xl text-gray-600 '>Careers at Forever</p>
          <p className='text-gray-600'>Learn more about our teams and job openings.</p>
          <button className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500'>Explore Jobs</button>

        </div>

      </div>
      
      <NewsLetteBox />
    </div>
  )
}

export default Contact
