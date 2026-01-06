'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function AboutPage() {
  const teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'Chief Editor',
      bio: 'Tech enthusiast with 10+ years of experience in technology journalism.',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
    },
    {
      name: 'Michael Chen',
      role: 'Product Reviewer',
      bio: 'Expert in consumer electronics and product testing methodologies.',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Platform Specialist',
      bio: 'Specializes in cloud platforms and software-as-a-service solutions.',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
    },
  ]

  return (
    <div className="pt-24 pb-16 min-h-screen bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            About NexusBlog
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Your trusted source for technology insights, product reviews, and platform recommendations
          </p>
        </motion.div>

        {/* Mission Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
            <p className="mb-4">
              At NexusBlog, we believe that technology should be accessible, understandable, and 
              beneficial for everyone. Our mission is to provide honest, thorough, and actionable 
              content that helps our readers make informed decisions about technology products and services.
            </p>
            <p className="mb-4">
              We understand that the tech landscape can be overwhelming. With new products, platforms, 
              and innovations emerging constantly, it's challenging to stay informed and make the right 
              choices. That's where we come in.
            </p>
            <p>
              Our team of experienced writers and reviewers dedicates countless hours to testing products, 
              researching platforms, and analyzing trends. We don't just report on technology—we use it, 
              test it, and provide real-world insights that matter.
            </p>
          </div>
        </motion.section>

        {/* Values Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-3">Honesty</h3>
              <p className="text-gray-700">
                We provide unbiased reviews and honest opinions. Our readers' trust is our most valuable asset.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-3">Thoroughness</h3>
              <p className="text-gray-700">
                We go beyond surface-level reviews. Our comprehensive analysis helps you understand every aspect.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-3">Accessibility</h3>
              <p className="text-gray-700">
                We write for everyone, from tech novices to experts. Complex topics explained simply.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Team Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Our Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                className="text-center"
              >
                <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{member.name}</h3>
                <p className="text-primary font-semibold mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Story Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-gray-50 p-8 rounded-lg"
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h2>
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
            <p className="mb-4">
              NexusBlog was founded in 2020 with a simple goal: to create a platform where technology 
              enthusiasts could find reliable, comprehensive information about products and platforms.
            </p>
            <p className="mb-4">
              What started as a small blog has grown into a comprehensive resource trusted by thousands 
              of readers worldwide. We've reviewed hundreds of products, tested countless platforms, 
              and published thousands of articles covering everything from the latest smartphones to 
              enterprise cloud solutions.
            </p>
            <p>
              Today, NexusBlog continues to evolve, always staying true to our core mission of providing 
              honest, thorough, and accessible technology content. We're excited about the future and 
              look forward to continuing to serve our community of readers.
            </p>
          </div>
        </motion.section>
      </div>
    </div>
  )
}

