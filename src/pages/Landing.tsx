import { useNavigate } from "react-router-dom";
import { Sparkles, Brain, Target, BookOpen, TrendingUp, Shield, Zap, ArrowRight, ChevronDown, Star, Users, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState, useRef } from "react";

const FEATURES = [
  {
    icon: Brain,
    title: "AI-Powered Analysis",
    description: "Our intelligent engine scans your resume and maps skills against 150+ industry-standard competencies across 9 technology domains.",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    icon: Target,
    title: "Role-Specific Matching",
    description: "Choose from 8 target roles like Full-Stack Developer, AI/ML Engineer, or Cybersecurity Analyst for tailored gap analysis.",
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    icon: BookOpen,
    title: "Personalized Learning Paths",
    description: "Get curated course recommendations from Coursera, Udemy, fast.ai, and more — prioritized by what matters most for your target role.",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    icon: TrendingUp,
    title: "Skill Strength Assessment",
    description: "We don't just detect skills — we estimate your proficiency as beginner, intermediate, or advanced based on resume context.",
    gradient: "from-orange-500 to-red-500",
  },
  {
    icon: Shield,
    title: "Category Breakdown",
    description: "Visualize your coverage across Programming, Web Dev, Data Science, Cloud, AI/GenAI, Mobile, Cybersecurity, and Soft Skills.",
    gradient: "from-pink-500 to-rose-600",
  },
  {
    icon: Zap,
    title: "Actionable Suggestions",
    description: "Receive smart, context-aware improvement tips that help you prioritize what to learn next for maximum career impact.",
    gradient: "from-amber-500 to-yellow-600",
  },
];

const STATS = [
  { value: "150+", label: "Skills Tracked", icon: BarChart3 },
  { value: "9", label: "Tech Domains", icon: Target },
  { value: "8", label: "Target Roles", icon: Users },
  { value: "35+", label: "Learning Resources", icon: BookOpen },
];

const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    role: "Software Engineer",
    text: "Skill Scout AI helped me identify exactly what I needed to land my dream Full-Stack role. The learning path was incredibly accurate!",
    rating: 5,
  },
  {
    name: "Arjun Patel",
    role: "Data Scientist",
    text: "I was surprised how accurately it detected my skill gaps. The role-specific analysis for Data Science was spot-on.",
    rating: 5,
  },
  {
    name: "Meera Reddy",
    role: "DevOps Engineer",
    text: "The category breakdown helped me see my blind spots in Cloud & DevOps. Within 3 months, I filled those gaps and got promoted!",
    rating: 5,
  },
];

// Floating particles component
const FloatingParticles = () => {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 2,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-violet-500/20 animate-float"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

const Landing = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const featuresRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const scrollToFeatures = () => {
    featuresRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-[#0a0a0f]/70 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/25">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
              Skill Scout AI
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <button onClick={scrollToFeatures} className="text-sm text-white/60 hover:text-white transition-colors">
              Features
            </button>
            <a href="#how-it-works" className="text-sm text-white/60 hover:text-white transition-colors">
              How It Works
            </a>
            <a href="#testimonials" className="text-sm text-white/60 hover:text-white transition-colors">
              Testimonials
            </a>
          </div>
          <Button
            onClick={() => navigate("/analyze")}
            className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white border-0 shadow-lg shadow-violet-500/25 transition-all duration-300 hover:shadow-violet-500/40 hover:scale-105"
          >
            Get Started
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-violet-600/15 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: "1s" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/5 rounded-full blur-[150px]" />
        </div>

        <FloatingParticles />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        <div className={`relative z-10 max-w-5xl mx-auto px-6 text-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-sm font-medium mb-8 backdrop-blur-sm">
            <Sparkles className="w-4 h-4" />
            AI-Powered Career Intelligence
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.9] mb-6">
            <span className="bg-gradient-to-b from-white via-white to-white/40 bg-clip-text text-transparent">
              Discover Your
            </span>
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-gradient-x">
              Skill Gaps
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed">
            Upload your resume and let our AI engine analyze your skills against{" "}
            <span className="text-violet-400 font-medium">150+ industry standards</span>.
            Get a personalized learning path to your dream role.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button
              onClick={() => navigate("/analyze")}
              size="lg"
              className="group relative bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white border-0 text-lg px-8 py-6 rounded-xl shadow-2xl shadow-violet-500/25 transition-all duration-300 hover:shadow-violet-500/40 hover:scale-105 w-full sm:w-auto"
            >
              <Sparkles className="w-5 h-5 mr-2 group-hover:animate-spin" />
              Analyze My Resume
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              onClick={scrollToFeatures}
              variant="outline"
              size="lg"
              className="text-white/70 border-white/10 hover:bg-white/5 hover:text-white text-lg px-8 py-6 rounded-xl backdrop-blur-sm transition-all duration-300 w-full sm:w-auto"
            >
              Learn More
              <ChevronDown className="w-5 h-5 ml-2 animate-bounce" />
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className="group p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-sm hover:bg-white/[0.06] transition-all duration-300"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <stat.icon className="w-5 h-5 text-violet-400 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-white/40 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-white/20" />
        </div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} id="features" className="relative py-32 px-6">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />
        </div>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-medium mb-4">
              FEATURES
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
              Everything You Need
            </h2>
            <p className="text-white/40 text-lg max-w-xl mx-auto">
              Comprehensive skill analysis powered by intelligent algorithms
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feature, i) => (
              <div
                key={feature.title}
                className="group relative p-8 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.12] backdrop-blur-sm transition-all duration-500 hover:-translate-y-1"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {/* Glow Effect on Hover */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-[0.05] transition-opacity duration-500`} />

                <div className={`relative w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="relative text-lg font-semibold text-white mb-3">{feature.title}</h3>
                <p className="relative text-sm text-white/40 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="relative py-32 px-6">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
          <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-5xl mx-auto relative">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-medium mb-4">
              HOW IT WORKS
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
              Three Simple Steps
            </h2>
            <p className="text-white/40 text-lg max-w-xl mx-auto">
              From resume upload to personalized career roadmap in seconds
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Upload Resume",
                desc: "Drop your resume file or paste your skills. We support .txt, .md, and plain text.",
                icon: "📄",
                color: "from-violet-500 to-purple-600",
              },
              {
                step: "02",
                title: "Choose Your Role",
                desc: "Select your target role from 8 career paths to get role-specific gap analysis.",
                icon: "🎯",
                color: "from-cyan-500 to-blue-600",
              },
              {
                step: "03",
                title: "Get Your Roadmap",
                desc: "Receive detailed skill gaps, match scores, and a curated learning path instantly.",
                icon: "🚀",
                color: "from-emerald-500 to-teal-600",
              },
            ].map((item, i) => (
              <div key={item.step} className="relative group">
                {/* Connector Line */}
                {i < 2 && (
                  <div className="hidden md:block absolute top-16 left-[calc(100%+0.5rem)] w-[calc(100%-4rem)] h-px bg-gradient-to-r from-white/10 to-white/5 z-0" />
                )}
                <div className="relative p-8 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.12] transition-all duration-500 hover:-translate-y-1">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <div className={`text-xs font-bold tracking-widest bg-gradient-to-r ${item.color} bg-clip-text text-transparent mb-2`}>
                    STEP {item.step}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{item.title}</h3>
                  <p className="text-sm text-white/40 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="relative py-32 px-6">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-medium mb-4">
              TESTIMONIALS
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
              Loved by Professionals
            </h2>
          </div>

          <div className="relative">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={t.name}
                className={`transition-all duration-700 ${
                  i === activeTestimonial
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4 absolute inset-0 pointer-events-none"
                }`}
              >
                <div className="p-10 rounded-3xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-sm text-center">
                  <div className="flex items-center justify-center gap-1 mb-6">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="w-5 h-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-lg md:text-xl text-white/70 leading-relaxed mb-8 italic">
                    "{t.text}"
                  </p>
                  <div>
                    <div className="text-white font-semibold">{t.name}</div>
                    <div className="text-sm text-white/40">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}

            {/* Dots */}
            <div className="flex items-center justify-center gap-2 mt-8">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTestimonial(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === activeTestimonial ? "bg-violet-400 w-6" : "bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-6">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />
          <div className="absolute bottom-0 left-1/4 w-[600px] h-[400px] bg-violet-600/10 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-3xl mx-auto text-center relative">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
            Ready to Level Up?
          </h2>
          <p className="text-lg text-white/40 mb-10 max-w-xl mx-auto">
            Stop guessing what skills to learn. Let AI analyze your profile and create a roadmap to your dream career.
          </p>
          <Button
            onClick={() => navigate("/analyze")}
            size="lg"
            className="group bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white border-0 text-lg px-10 py-7 rounded-xl shadow-2xl shadow-violet-500/25 transition-all duration-300 hover:shadow-violet-500/40 hover:scale-105"
          >
            <Sparkles className="w-5 h-5 mr-2 group-hover:animate-spin" />
            Start Free Analysis
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-semibold text-white/60">Skill Scout AI</span>
          </div>
          <p className="text-xs text-white/30">
            © 2026 Skill Scout AI. Built with intelligence.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
