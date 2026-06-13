import React from 'react'

function Hero() {
  return (
  <section class="text-gray-600 body-font">
  <div class="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
    <div class="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
      {/* Heading ka color black (text-gray-900) kar diya hai */}
      <h1 class="title-font sm:text-4xl text-3xl mb-4 font-bold text-gray-900">
        Hi, I'm a High School Student 
        <br class="hidden lg:inline-block"/> & Web Developer
      </h1>
      {/* Paragraph ka color standard gray kar diya hai */}
      <p class="mb-8 leading-relaxed">
        I am a high school student passionate about web development, specializing in creating fast and seamless Single Page Applications (SPAs). Beyond writing clean code, I also have a creative side where I design detailed 3D house models. Blending technology with architectural design is what I love most.
      </p>
    </div>
    <div class="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
      {/* Image border aur shadow ko black/gray theme ke mutabiq adjust kiya hai */}
      <img class="object-cover object-center rounded shadow-lg border-2 border-gray-200" alt="hero" src="src/components/ui/malaika.jpeg"/>
    </div>
  </div>
</section>
  )
}

export default Hero
