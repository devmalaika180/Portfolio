import React from 'react'

function Features() {
  return (
  <section class="text-gray-600 body-font">
  <div class="container px-5 py-24 mx-auto">
    {/* Main Heading badal kar professional ki hai jisme aapka naam hai */}
    <h1 class="sm:text-3xl text-2xl font-bold title-font text-center text-gray-900 mb-20">
      Hi, I am Malaika Shahid
      <br class="hidden sm:block"/>
      Discover My Creative & Technical Skills
    </h1>
    <div class="flex flex-wrap sm:-m-4 -mx-4 -mb-10 -mt-4 md:space-y-0 space-y-6">
      
      {/* Feature 1: Single Page Applications */}
      <div class="p-4 md:w-1/3 flex">
        <div class="w-12 h-12 inline-flex items-center justify-center rounded-full bg-indigo-100 text-indigo-500 mb-4 flex-shrink-0">
          <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-6 h-6" viewBox="0 0 24 24">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
          </svg>
        </div>
        <div class="flex-grow pl-6">
          <h2 class="text-gray-900 text-lg title-font font-semibold mb-2">Single Page Applications</h2>
          <p class="leading-relaxed text-base">I specialize in building lightning-fast React SPAs. My focus is on creating dynamic, zero-reload web interfaces that offer fluid and seamless navigation for an exceptional user experience.</p>
          <a class="mt-3 text-indigo-500 inline-flex items-center hover:text-indigo-800 cursor-pointer">Learn More
            <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-4 h-4 ml-2" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7"></path>
            </svg>
          </a>
        </div>
      </div>

      {/* Feature 2: House Modeling & 3D Design */}
      <div class="p-4 md:w-1/3 flex">
        <div class="w-12 h-12 inline-flex items-center justify-center rounded-full bg-indigo-100 text-indigo-500 mb-4 flex-shrink-0">
          <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-6 h-6" viewBox="0 0 24 24">
            <circle cx="6" cy="6" r="3"></circle>
            <circle cx="6" cy="18" r="3"></circle>
            <path d="M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12"></path>
          </svg>
        </div>
        <div class="flex-grow pl-6">
          <h2 class="text-gray-900 text-lg title-font font-semibold mb-2">3D House Modeling</h2>
          <p class="leading-relaxed text-base">Bringing architecture and digital creativity together. I design detailed, structured 3D house models, showcasing a strong eye for spatial layouts, proportions, and realistic structural planning.</p>
          <a class="mt-3 text-indigo-500 inline-flex items-center hover:text-indigo-800 cursor-pointer">Learn More
            <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-4 h-4 ml-2" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7"></path>
            </svg>
          </a>
        </div>
      </div>

      {/* Feature 3: Modern HTML with Rich Media */}
      <div class="p-4 md:w-1/3 flex">
        <div class="w-12 h-12 inline-flex items-center justify-center rounded-full bg-indigo-100 text-indigo-500 mb-4 flex-shrink-0">
          <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-6 h-6" viewBox="0 0 24 24">
            <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
        </div>
        <div class="flex-grow pl-6">
          <h2 class="text-gray-900 text-lg title-font font-semibold mb-2">Modern HTML Development</h2>
          <p class="leading-relaxed text-base">Writing clean, semantic HTML structures optimized for modern web devices. I specialize in seamless media integration, perfectly embedding high-quality videos and responsive images into layouts.</p>
          <a class="mt-3 text-indigo-500 inline-flex items-center hover:text-indigo-800 cursor-pointer">Learn More
            <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-4 h-4 ml-2" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7"></path>
            </svg>
          </a>
        </div>
      </div>

    </div>
  </div>
</section>
  )
}

export default Features
