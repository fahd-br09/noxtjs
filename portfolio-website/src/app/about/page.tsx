import Image from "next/image";

export default function About() {
  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-12">About Me</h1>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold">Hello, I'm [Your Name]</h2>
            <p className="text-gray-600 leading-relaxed">
              I'm a passionate full-stack developer with expertise in modern web technologies. 
              I love creating beautiful, functional, and user-friendly applications that solve 
              real-world problems.
            </p>
            <p className="text-gray-600 leading-relaxed">
              With a background in computer science and years of hands-on experience, 
              I specialize in React, Next.js, Node.js, and various database technologies. 
              I'm always eager to learn new technologies and take on challenging projects.
            </p>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Experience</h3>
              <div className="space-y-3">
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-medium">Senior Developer</h4>
                  <p className="text-sm text-gray-600">Company Name • 2022 - Present</p>
                  <p className="text-sm text-gray-600">Leading development of web applications using React and Node.js</p>
                </div>
                <div className="border-l-4 border-green-500 pl-4">
                  <h4 className="font-medium">Full Stack Developer</h4>
                  <p className="text-sm text-gray-600">Previous Company • 2020 - 2022</p>
                  <p className="text-sm text-gray-600">Developed and maintained multiple client projects</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center">
            <div className="relative w-80 h-80 rounded-full overflow-hidden shadow-lg">
              <Image
                src="/profile-placeholder.svg"
                alt="Profile Picture"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}