import {motion} from "framer-motion";
import {Trophy, Target, Heart, Shield, Users, ArrowRight} from "lucide-react";
import {Link} from "react-router-dom";

export default function AboutPage() {
  return (
    <div
      className="bg-brand-surface text-slate-900 min-h-screen font-sans selection:bg-brand-primary/30 antialiased"
      id="about"
    >
      {/* Our Story Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{opacity: 0, x: -30}}
            whileInView={{opacity: 1, x: 0}}
            viewport={{once: true}}
            transition={{duration: 1, ease: [0.16, 1, 0.3, 1]}}
          >
            <h2 className="text-3xl font-bold mb-8 tracking-tight">
              Our Story
            </h2>
            <div className="space-y-6 text-brand-muted text-lg leading-relaxed">
              <p>
                FameQuiz started with a simple mission: to bridge the gap in
                exam preparation for Nigerian students. We recognized the
                immense pressure and challenges students face when preparing for
                high-stakes exams like JAMB and WAEC.
              </p>
              <p>
                Our founders, educators and technology enthusiasts David Thomas
                (Creedthedev) noticed that while students were eager to learn,
                they lacked the structured practice and simulation tools needed
                to truly excel. Most students wait till SS3 before they start
                practicing for JAMB AND WACE , Having only Few months to learn
                and preactice on over 30 years of past questions, which causes
                alot of student to rewrite the exam question again and again, i
                thought why not start practice right from SS 1 why WAIT, so that
                where FameQuiz was born. we set specialized questions for each
                class, currently tailored to the needs of SS1 to SS3 students,
                with plans to expand to primary and junior secondary levels in
                the future. Also with personalized learning paths, performance
                analytics, and a supportive community.
              </p>
              <p>
                Contact Us: 07041779163 Or Our Founder @creedthedev on all
                Socials
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{opacity: 0, scale: 0.95}}
            whileInView={{opacity: 1, scale: 1}}
            viewport={{once: true}}
            transition={{duration: 1, ease: [0.16, 1, 0.3, 1]}}
            className="relative"
          >
            <div className="bg-white p-4 rounded-fame-xl shadow-2xl relative z-10 transform hover:rotate-2 transition-transform duration-500">
              <img
                src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=1000"
                alt="Laptop with code"
                className="rounded-fame-lg w-full"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-brand-primary/10 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-24 px-6 bg-[#FEF6F2]">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <h2 className="text-3xl font-bold mb-4 tracking-tight">
            Core Values
          </h2>
          <p className="text-brand-muted font-medium">
            The principles that guide our platform development and student
            support services.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Innovation",
              desc: "Continuously improving our adaptive learning algorithms to personalize the student experience.",
              icon: <Target className="text-[#FF6B35]" size={24} />,
              bg: "bg-[#FF6B35]/10",
            },
            {
              title: "Excellence",
              desc: "Maintaining the highest standards for our question database, verified by subject matter experts.",
              icon: <Shield className="text-[#6C63FF]" size={24} />,
              bg: "bg-[#6C63FF]/10",
            },
            {
              title: "Accessibility",
              desc: "Ensuring our tools are affordable and usable even on low-bandwidth connections across Nigeria.",
              icon: <Heart className="text-[#FF4D6D]" size={24} />,
              bg: "bg-[#FF4D6D]/10",
            },
          ].map((value, i) => (
            <motion.div
              key={i}
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true}}
              transition={{delay: i * 0.1, duration: 0.8}}
              className="bg-white border border-black/5 p-10 rounded-fame-xl flex flex-col items-center text-center shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div
                className={`w-14 h-14 ${value.bg} rounded-full flex items-center justify-center mb-8`}
              >
                {value.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{value.title}</h3>
              <p className="text-brand-muted text-sm leading-relaxed">
                {value.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <motion.div
          initial={{opacity: 0, y: 30}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          className="max-w-7xl mx-auto bg-[#FF6B35] rounded-fame-2xl p-12 md:p-24 relative overflow-hidden"
        >
          <div className="relative z-10 text-center text-white max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">
              Ready to Ace Your Exams?
            </h2>
            <p className="text-white/80 text-lg md:text-xl font-medium mb-12">
              Join over 50,000 students using FameQuiz to prepare for JAMB,
              WAEC, and NECO exams today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link
                to="/signup"
                className="w-full sm:w-auto px-10 py-5 bg-white text-[#FF6B35] font-bold rounded-fame-md hover:bg-slate-50 transition-all duration-300 shadow-xl"
              >
                Start Practicing Today
              </Link>
            </div>
          </div>
          {/* Abstract blobs */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full -ml-48 -mb-48 blur-3xl" />
        </motion.div>
      </section>
    </div>
  );
}
