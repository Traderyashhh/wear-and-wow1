import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>

      <div className='text-2xl text-center pt-8 border-t'>
          <Title text1={'ABOUT'} text2={'US'} />
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
          <img className='w-full md:max-w-[350px]' src={assets.about_img} alt="" />
          <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
              <p>Welcome to Wear & Wow, your trusted destination for premium quality artificial jewellery.
We believe that jewellery is not just an accessory – it’s an expression of personality, style, and emotions.

Our mission is simple:
<br />✨ To bring you affordable, stylish, and durable jewellery that complements every occasion.
<br />✨ To offer a wide variety – from elegant earrings, chic bracelets, beautiful rings to traditional mangalsutras – all designed to make you shine.
<br />✨ To ensure quality and customer satisfaction at every step.

At Wear & Wow, we carefully curate and craft jewellery pieces that are lightweight, trendy, and skin-friendly. Whether you are dressing up for a wedding, a party, or your daily routine, our collection will add that extra sparkle to your look.

We are a small startup with big dreams – and your support means the world to us 💖</p>
              
             
          </div>
      </div>

      <div className=' text-xl py-4'>
          <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
          <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
            <b>Quality Assurance:</b>
            <p className=' text-gray-600'>We meticulously select and vet each product to ensure it meets our stringent quality standards.</p>
          </div>
          <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
            <b>Convenience:</b>
            <p className=' text-gray-600'>With our user-friendly interface and hassle-free ordering process, shopping has never been easier.</p>
          </div>
          <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
            <b>Exceptional Customer Service:</b>
            <p className=' text-gray-600'>Our team of dedicated professionals is here to assist you the way, ensuring your satisfaction is our top priority.</p>
          </div>
      </div>

      <NewsletterBox/>
      
    </div>
  )
}

export default About

