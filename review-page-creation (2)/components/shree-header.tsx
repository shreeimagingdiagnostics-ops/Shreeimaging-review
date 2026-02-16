'use client';

import Image from 'next/image';

export default function ShreeHeader() {
  return (
    <div className="w-full bg-gradient-to-b from-white/80 via-white/90 to-white">
      {/* Main Header with Logo */}
      <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center">
          {/* Left side - Logo */}
          <div className="flex flex-col justify-center items-center lg:items-start">
            <div className="mb-6 w-full max-w-xs">
              <Image
                src="/shree-logo.png"
                alt="Shree Imaging & Diagnostics Logo"
                width={400}
                height={180}
                className="w-full h-auto"
                priority
              />
            </div>
          </div>

          {/* Right side - Description */}
          <div className="flex flex-col justify-center">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary mb-3 text-balance">
              SHREE IMAGING & DIAGNOSTICS
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-muted-foreground leading-relaxed font-light text-pretty">
              Advanced ultrasound, echocardiography, digital X-ray, and automated pathology under one roof. Expert-led procedures and compassionate care for every patient.
            </p>
          </div>
        </div>
      </div>

      {/* Subheading with Gradient */}
      <div className="bg-white/50 py-8 sm:py-12 lg:py-16 border-t border-primary/10">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-3xl lg:text-5xl font-bold text-center leading-tight mb-4 text-balance bg-gradient-to-r from-cyan-500 via-teal-500 to-red-600 bg-clip-text text-transparent">
            Centre of Excellence In USG and Colour Doppler Studies
          </h2>
          <p className="text-center text-gray-600 text-xs sm:text-base lg:text-lg font-medium px-2">
            Run and Managed by Experienced Radiologists and Pathologist
          </p>
        </div>
      </div>
    </div>
  );
}
