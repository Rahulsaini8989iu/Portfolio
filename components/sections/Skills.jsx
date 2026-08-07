'use client';
import { motion } from 'framer-motion';

const skillsCategories = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React', level: 90 },
      { name: 'Next.js', level: 85 },
      { name: 'JavaScript', level: 88 },
      { name: 'TypeScript', level: 50 },
      { name: 'React Native', level: 60 },
      { name: 'HTML/CSS', level: 95 },
      { name: 'Three.js', level: 45 },
      { name: 'Tailwind CSS', level: 92 },
       { name: 'Prisma', level: 42 }
    ]
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js', level: 50 },
      { name: 'Express.js', level: 48 },
      { name: 'MongoDB', level: 60 },
      { name: 'Neon', level: 60 },
      { name: 'MySQL', level: 60 },
      { name: 'REST API', level: 15 },
      { name: 'Supabase', level: 60 },
      { name: 'Railway', level: 50 },
    ]
  },
  {
    category: 'Tools & Others',
    skills: [
      { name: 'Git/GitHub', level: 68 },
      { name: 'VS Code', level: 95 },
      { name: 'Figma', level: 50 },
      { name: 'Vercel', level: 100 },
      { name: 'Antigravity', level: 80 },
      { name: 'Android Studio', level: 40 },
      { name: 'Blender', level: 60 },
      { name: 'Adobe After Effects', level: 30 },
      { name: 'DaVinci Resolve', level: 20 },

    ]
  }
];

export default function Skills() {
  return (
    <section className="py-16 md:py-20 bg-neutral-950  text-white" id="skills">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical Skills</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Technologies and tools I work with to build modern web applications
          </p>
        </motion.div>
        
        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillsCategories.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: catIndex * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-900 border border-gray-800 rounded-xl p-6"
            >
              <h3 className="text-xl font-bold mb-6 text-orange-500">
                {category.category}
              </h3>
              
              <div className="space-y-6">
                {category.skills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-300">{skill.name}</span>
                      <span className="text-gray-400">{skill.level}%</span>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: 0.2 + index * 0.1 }}
                        viewport={{ once: true }}
                        className="h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Additional Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-gray-800"
        >
          <h3 className="text-xl font-bold mb-6 text-center">Other Proficiencies</h3>
          
          <div className="flex flex-wrap justify-center gap-3">
            {['Responsive Design', 'UI/UX Principles', 'Cross-Browser Compatibility', 
              'Performance Optimization', 'Agile Methodology', 'Problem Solving'].map((skill, index) => (
              <span 
                key={index}
                className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-full text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}