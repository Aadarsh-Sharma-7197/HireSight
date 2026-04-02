import React from 'react'

export default function LandingPages() {
  return (
    <div className='w-full h-screen flex flex-col justify-center items-center'>
      <span className='text-4xl mb-4'>Welcome to Hiresight! Launching Soon.</span>
      <section className='bg-white p-4 rounded shadow text-gray-800'>
        <h2 className='text-2xl font-bold mb-2'>About Hiresight</h2>
        <p className='mb-2'>Hiresight is your next-generation hiring platform, designed to connect top talent with leading companies efficiently and transparently.</p>
        <ul className='list-disc pl-5'>
          <li>Smart candidate matching</li>
          <li>Real-time application tracking</li>
          <li>Seamless interview scheduling</li>
        </ul>
      </section>
    </div>
  )
}
