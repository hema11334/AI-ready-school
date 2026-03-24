import { motion } from 'framer-motion';

const testimonials = [
  {
    quote: "It simplifies routine tasks like generating worksheets and lesson plans, letting us focus on engaging students.",
    author: "Mansi",
    role: "Senior Educator"
  },
  {
    quote: "Feels like having multiple search engines rolled into one smart assistant. Planning is a breeze.",
    author: "Shraddha",
    role: "Department Head"
  },
  {
    quote: "Saved countless hours on presentations. Complex topics are now so much easier to present.",
    author: "Sandeep",
    role: "Science Teacher"
  },
  {
    quote: "This website made learning algebra fun and engaging, helping me grasp topics effortlessly.",
    author: "Kinaisha",
    role: "Student (Grade 8)"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-[#0a0f1d] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 text-center md:text-left">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Loved by Teachers & Students</h2>
            <p className="text-gray-400 max-w-xl">Don't just take our word for it. Our AI tools save hours every week for thousands of educators across India.</p>
          </div>
          <button className="px-6 py-3 rounded-full border border-white/10 hover:bg-white/5 text-white transition-all">
            Read all stories
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-between hover:bg-white/10 transition-colors"
            >
              <div className="mb-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-yellow-500 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-300 italic">"{t.quote}"</p>
              </div>
              <div className="border-t border-white/10 pt-4 mt-auto">
                <p className="font-semibold text-white">{t.author}</p>
                <p className="text-sm text-gray-500">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
