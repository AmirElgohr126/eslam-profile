
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  Phone, Mail, MapPin, Scale, MessageSquare, Menu, X, ArrowUpRight, 
  Linkedin, Facebook, Twitter, CheckCircle2, Award, Calendar, ExternalLink,
  Copy, Check, Send
} from 'lucide-react';
import { 
  PERSONAL_INFO, 
  EDUCATION_DATA, 
  EXPERIENCE_DATA, 
  SKILLS_DATA, 
  STATS_DATA 
} from './constants';

// ===== Intersection Observer Hook =====
const useInView = (options?: IntersectionObserverInit) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.unobserve(element); // Only animate once
        }
      },
      { threshold: 0.15, ...options }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { ref, isInView };
};

// ===== Animated Wrapper =====
const AnimatedDiv = ({ 
  children, 
  animation = 'anim-fade-up', 
  delay = '', 
  className = '',
  threshold,
  ...rest
}: { 
  children: React.ReactNode; 
  animation?: string; 
  delay?: string; 
  className?: string;
  threshold?: number;
  [key: string]: any;
}) => {
  const { ref, isInView } = useInView(threshold ? { threshold } : undefined);
  return (
    <div 
      ref={ref} 
      className={`${isInView ? `${animation} ${delay}` : 'anim-hidden'} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
};

// ===== Smooth Scroll Helper =====
const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, href: string) => {
  e.preventDefault();
  const id = href.replace('#', '');
  const element = document.getElementById(id);
  if (element) {
    const navHeight = 80;
    const top = element.getBoundingClientRect().top + window.scrollY - navHeight;
    window.scrollTo({ top, behavior: 'smooth' });
  }
};

// ===== Navbar =====
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const sections = ['home', 'about', 'education', 'experience', 'contact'];
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 120) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navLinks = [
    { name: "الرئيسية", href: "#home" },
    { name: "عن المحامي", href: "#about" },
    { name: "المؤهلات", href: "#education" },
    { name: "الخبرات", href: "#experience" },
    { name: "تواصل معنا", href: "#contact" },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-navy/95 backdrop-blur-md shadow-xl py-3' 
        : 'bg-transparent py-4 md:py-6'
    }`}>
      <div className="container mx-auto px-4 sm:px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#home" onClick={(e) => scrollToSection(e, '#home')} className="flex items-center gap-2 sm:gap-3 cursor-pointer group">
          <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gold rounded flex items-center justify-center transition-transform duration-300 group-hover:rotate-12">
            <Scale className="text-navy w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <span className="text-white font-bold text-lg sm:text-xl tracking-wide">إسلام ناجي</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 lg:gap-8 items-center">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={(e) => scrollToSection(e, link.href)}
              className={`relative transition-colors font-medium text-sm lg:text-base after:content-[''] after:absolute after:bottom-[-4px] after:right-0 after:h-[2px] after:bg-gold after:transition-all after:duration-300 ${
                activeSection === link.href.replace('#', '') 
                  ? 'text-gold after:w-full' 
                  : 'text-white hover:text-gold after:w-0 hover:after:w-full'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            onClick={(e) => scrollToSection(e, '#contact')}
            className="bg-gold hover:bg-gold-hover text-navy px-5 lg:px-6 py-2 rounded font-bold transition-all transform hover:scale-105 pulse-glow"
          >
            احجز استشارة
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white p-1"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <div className="relative w-7 h-7">
            <X size={28} className={`absolute inset-0 transition-all duration-300 ${mobileMenuOpen ? 'opacity-100 rotate-0' : 'opacity-0 rotate-90'}`} />
            <Menu size={28} className={`absolute inset-0 transition-all duration-300 ${mobileMenuOpen ? 'opacity-0 -rotate-90' : 'opacity-100 rotate-0'}`} />
          </div>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-navy/98 backdrop-blur-lg border-t border-white/10 p-5 flex flex-col gap-2 mobile-menu-enter">
          {navLinks.map((link, idx) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={(e) => {
                scrollToSection(e, link.href);
                setMobileMenuOpen(false);
              }}
              className={`text-base py-3 px-4 rounded-xl transition-all ${
                activeSection === link.href.replace('#', '') 
                  ? 'text-gold bg-gold/10' 
                  : 'text-white hover:bg-white/5'
              }`}
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className="bg-gold text-navy text-center py-3 px-4 rounded-xl font-bold mt-2"
            onClick={(e) => {
              scrollToSection(e, '#contact');
              setMobileMenuOpen(false);
            }}
          >
            احجز استشارة
          </a>
        </div>
      )}
    </nav>
  );
};

// ===== Hero =====
const Hero = () => {
  const [copied, setCopied] = useState(false);

  const copyPhone = useCallback(() => {
    navigator.clipboard.writeText(PERSONAL_INFO.phone).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }).catch(() => {
      const textArea = document.createElement('textarea');
      textArea.value = PERSONAL_INFO.phone;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0" 
        style={{ backgroundImage: `url('https://picsum.photos/id/124/1920/1080?grayscale')` }}
      />
      <div className="absolute inset-0 gradient-overlay z-10" />

      <div className="container mx-auto px-4 sm:px-6 relative z-20 text-center md:text-right pt-24 sm:pt-28 pb-6 sm:pb-8">
        <div className="max-w-3xl">
          <div className="inline-block bg-gold/10 border border-gold/30 px-4 py-1 rounded-full mb-4 sm:mb-6 hero-text-anim hero-text-anim-1">
            <span className="text-gold text-xs sm:text-sm font-semibold">محامٍ مسجل بنقابة المحامين</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white leading-tight mb-4 sm:mb-6 hero-text-anim hero-text-anim-2">
            الدفاع عن <span className="text-gold">حقوقك</span> <br /> 
            بخبرة وثقة
          </h1>
          <p className="text-gray-300 text-base sm:text-lg md:text-xl mb-8 sm:mb-10 leading-relaxed max-w-2xl hero-text-anim hero-text-anim-3">
            نقدم حلولاً قانونية متكاملة في القضايا العمالية والمدنية والتجارية والجنائية. خبرة في إعداد المذكرات ومتابعة إجراءات التقاضي أمام كافة المحاكم.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start hero-text-anim hero-text-anim-4">
            <a 
              href="#contact" 
              onClick={(e) => scrollToSection(e, '#contact')}
              className="bg-gold hover:bg-gold-hover text-navy px-8 sm:px-10 py-3.5 sm:py-4 rounded font-bold text-base sm:text-lg transition-all flex items-center justify-center gap-2 group shadow-xl hover:shadow-gold/30"
            >
              احجز استشارة الآن
              <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={20} />
            </a>
            <button 
              onClick={copyPhone}
              className={`border-2 px-8 sm:px-10 py-3.5 sm:py-4 rounded font-bold text-base sm:text-lg transition-all flex items-center justify-center gap-2 ${
                copied 
                  ? 'border-green-500 text-green-400 bg-green-500/10' 
                  : 'border-white/30 hover:border-gold hover:text-gold text-white'
              }`}
            >
              {copied ? (
                <>
                  تم نسخ الرقم ✓
                  <Check size={20} />
                </>
              ) : (
                <>
                  تواصل مباشرة
                  <Copy size={20} />
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Stats Quick View - responsive: 2 cols on sm, 4 cols on lg */}
      <div className="relative z-20 w-full max-w-4xl mx-auto px-4 sm:px-6 pb-8 sm:pb-10 hero-text-anim hero-text-anim-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 bg-white/5 backdrop-blur-md p-5 sm:p-8 rounded-2xl border border-white/10">
          {STATS_DATA.map((stat, idx) => (
            <div key={stat.label} className="text-center">
              <div className="text-gold text-2xl sm:text-3xl font-black mb-1">{stat.value}</div>
              <div className="text-gray-300 text-xs sm:text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ===== About with Real Photo =====
const About = () => {
  return (
    <section id="about" className="py-16 sm:py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-10 sm:gap-16">
          <AnimatedDiv animation="anim-fade-right" className="lg:w-1/2 relative w-full">
            <div className="w-full max-w-md mx-auto lg:max-w-none aspect-[4/5] bg-gray-200 rounded-3xl overflow-hidden shadow-2xl relative group">
              <img 
                src="/eslam-photo.jpg" 
                alt={PERSONAL_INFO.name}
                className="w-full h-full object-cover object-top transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 border-[8px] sm:border-[16px] border-white/20 m-3 sm:m-6 rounded-2xl pointer-events-none" />
            </div>
            <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-gold p-5 sm:p-8 rounded-2xl shadow-xl hidden md:block float-animation">
              <Scale className="text-navy w-8 h-8 sm:w-12 sm:h-12" />
            </div>
          </AnimatedDiv>

          <AnimatedDiv animation="anim-fade-left" delay="delay-200" className="lg:w-1/2">
            <h4 className="text-gold font-bold mb-2 flex items-center gap-2 tracking-widest uppercase text-sm">
              <div className="w-10 h-[2px] bg-gold" /> نبذة عن المحامي
            </h4>
            <h2 className="text-3xl sm:text-4xl font-black text-navy mb-6 sm:mb-8 leading-tight">
              إسلام ناجي نعمان الجحر <br /> 
              <span className="text-gold text-xl sm:text-2xl font-bold">رحلة من الشغف بالقانون والعدالة</span>
            </h2>
            <div className="space-y-4 sm:space-y-6 text-gray-600 text-base sm:text-lg leading-relaxed">
              <p>
                محامٍ ممارس منذ عام 2022، أكرس جهدي للدفاع عن حقوق الموكلين في مختلف القضايا القانونية. أمتلك خبرة عملية في القضايا العمالية، المدنية، التجارية، والجنائية، مع تركيز خاص على دقة صياغة المذكرات القانونية وتمثيل الموكلين أمام المحاكم.
              </p>
              <p>
                أسعى دائماً لربط الجانب الأكاديمي بالتطبيق العملي، وهو ما ينعكس في مسيرتي العلمية المستمرة في الدراسات العليا بجامعة دمياط. أؤمن بأن مهنة المحاماة هي رسالة سامية للدفاع عن المظلومين وترسيخ قيم العدالة في المجتمع.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-8 sm:mt-10">
                {[
                  'التزام مهني وأخلاقي',
                  'سرعة في الإجراءات',
                  'خبرة في صياغة العقود',
                  'دقة في البحث القانوني'
                ].map((text, idx) => (
                  <div key={idx} className="flex items-start gap-3 hover-lift p-2 rounded-lg">
                    <div className="w-6 h-6 bg-gold/20 rounded flex items-center justify-center mt-0.5 shrink-0">
                      <CheckCircle2 className="text-gold w-4 h-4" />
                    </div>
                    <span className="font-semibold text-navy text-sm sm:text-base">{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedDiv>
        </div>
      </div>
    </section>
  );
};

// ===== Education =====
const Education = () => {
  return (
    <section id="education" className="py-16 sm:py-24 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <AnimatedDiv animation="anim-fade-up" className="text-center mb-12 sm:mb-16">
          <h4 className="text-gold font-bold mb-2 tracking-widest uppercase text-sm">المسيرة العلمية</h4>
          <h2 className="text-3xl sm:text-4xl font-black text-navy">المؤهلات الدراسية</h2>
        </AnimatedDiv>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-1/2 -translate-x-1/2 h-full w-1 bg-gray-200 hidden md:block" />

          <div className="space-y-8 sm:space-y-12">
            {EDUCATION_DATA.map((item, idx) => (
              <AnimatedDiv 
                key={idx} 
                animation={idx % 2 === 0 ? 'anim-fade-left' : 'anim-fade-right'} 
                delay={`delay-${(idx + 1) * 100}`}
              >
                <div className={`relative flex flex-col md:flex-row items-center ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  <div className="md:w-1/2 p-3 sm:p-6 w-full">
                    <div className={`bg-white p-6 sm:p-8 rounded-2xl shadow-lg border-b-4 border-gold transition-all duration-300 hover:-translate-y-2 hover:shadow-xl group ${idx % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                      <div className="text-gold font-bold text-sm mb-2 flex items-center gap-2 justify-center md:justify-start">
                        <Calendar size={16} />
                        {item.years}
                      </div>
                      <h3 className="text-lg sm:text-xl font-black text-navy mb-2">{item.degree}</h3>
                      <p className="text-gray-500 font-bold text-sm sm:text-base">{item.institution}</p>
                    </div>
                  </div>
                  
                  {/* Timeline Dot */}
                  <div className="absolute left-1/2 -translate-x-1/2 w-8 h-8 bg-navy border-4 border-gold rounded-full hidden md:flex items-center justify-center z-10 pulse-glow">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                  
                  <div className="md:w-1/2 hidden md:block" />
                </div>
              </AnimatedDiv>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// ===== Experience =====
const Experience = () => {
  return (
    <section id="experience" className="py-16 sm:py-24 bg-navy text-white relative overflow-hidden">
      {/* Decorative blurs */}
      <div className="absolute top-0 right-0 w-48 sm:w-64 h-48 sm:h-64 bg-gold/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-48 sm:w-64 h-48 sm:h-64 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <AnimatedDiv animation="anim-fade-up" className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 sm:mb-16 gap-4 sm:gap-6">
          <div>
            <h4 className="text-gold font-bold mb-2 tracking-widest uppercase text-sm">المجال المهني</h4>
            <h2 className="text-3xl sm:text-4xl font-black">الخبرات والخدمات القانونية</h2>
          </div>
          <p className="text-gray-400 max-w-md text-base sm:text-lg">
            نقدم حزمة متكاملة من الخدمات القانونية التي تضمن حماية حقوقكم ومصالحكم بأعلى معايير المهنية.
          </p>
        </AnimatedDiv>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {EXPERIENCE_DATA.map((item, idx) => (
            <AnimatedDiv 
              key={idx} 
              animation="anim-fade-up" 
              delay={`delay-${(idx + 1) * 200}`}
            >
              <div className="bg-white/5 backdrop-blur-sm p-7 sm:p-10 rounded-3xl border border-white/10 hover:border-gold/50 transition-all duration-500 group hover:-translate-y-2 h-full">
                <div className="mb-6 p-4 bg-gold/10 w-fit rounded-2xl group-hover:bg-gold/20 transition-all duration-300 group-hover:scale-110">
                  {item.icon}
                </div>
                <h3 className="text-xl sm:text-2xl font-black mb-1 text-gold">{item.role}</h3>
                <p className="text-gray-500 text-sm mb-4 sm:mb-6 font-bold">{item.period}</p>
                <ul className="space-y-3 sm:space-y-4">
                  {item.description.map((desc, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-3 text-gray-300 text-sm leading-relaxed">
                      <div className="w-1.5 h-1.5 bg-gold rounded-full mt-1.5 shrink-0" />
                      {desc}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedDiv>
          ))}
        </div>
      </div>
    </section>
  );
};

// ===== Skills =====
const Skills = () => {
  return (
    <section className="py-16 sm:py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row gap-10 sm:gap-16 items-center">
          <AnimatedDiv animation="anim-fade-right" className="lg:w-1/2 order-2 lg:order-1">
            <h4 className="text-gold font-bold mb-2 tracking-widest uppercase text-sm">الكفاءات المهنية</h4>
            <h2 className="text-3xl sm:text-4xl font-black text-navy mb-6 sm:mb-8">مهارات قانونية ورقمنة حديثة</h2>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {SKILLS_DATA.map((skill, idx) => (
                <div 
                  key={idx} 
                  className="p-3 sm:p-4 bg-gray-50 rounded-xl border border-gray-100 flex items-center gap-3 hover-lift cursor-default"
                >
                  <div className="w-2 h-2 bg-gold rounded-full shrink-0" />
                  <span className="font-bold text-navy text-sm sm:text-base">{skill.name}</span>
                </div>
              ))}
            </div>
          </AnimatedDiv>
          <AnimatedDiv animation="anim-fade-left" delay="delay-200" className="lg:w-1/2 order-1 lg:order-2 grid grid-cols-2 gap-4 sm:gap-6 w-full">
            <div className="bg-navy p-7 sm:p-10 rounded-3xl text-center flex flex-col items-center justify-center transform hover:scale-105 transition-transform duration-500">
              <Award className="text-gold w-12 h-12 sm:w-16 sm:h-16 mb-3 sm:mb-4" />
              <h3 className="text-white font-black text-lg sm:text-xl mb-2">التحول الرقمي</h3>
              <p className="text-gray-400 text-xs sm:text-sm">مواكبة أحدث التقنيات في العمل القانوني</p>
            </div>
            <div className="bg-gold p-7 sm:p-10 rounded-3xl text-center flex flex-col items-center justify-center transform -translate-y-4 sm:-translate-y-8 hover:scale-105 transition-transform duration-500">
              <Scale className="text-navy w-12 h-12 sm:w-16 sm:h-16 mb-3 sm:mb-4" />
              <h3 className="text-navy font-black text-lg sm:text-xl mb-2">العدالة</h3>
              <p className="text-navy/70 text-xs sm:text-sm">دقة متناهية في البحث والدفاع</p>
            </div>
          </AnimatedDiv>
        </div>
      </div>
    </section>
  );
};

// ===== Testimonials =====
const Testimonials = () => {
  return (
    <section className="py-16 sm:py-24 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 text-center">
        <AnimatedDiv animation="anim-fade-up">
          <h4 className="text-gold font-bold mb-2 text-sm">ثقة الموكلين</h4>
          <h2 className="text-3xl sm:text-4xl font-black text-navy mb-12 sm:mb-16">ماذا يقول عملاؤنا؟</h2>
        </AnimatedDiv>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {[1, 2, 3].map((i) => (
            <AnimatedDiv key={i} animation="anim-slide-rotate" delay={`delay-${i * 200}`}>
              <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-lg border border-gray-100 relative hover-lift h-full">
                <div className="absolute -top-4 -right-4 bg-gold p-2.5 sm:p-3 rounded-xl shadow-lg">
                  <MessageSquare className="text-white w-5 h-5" />
                </div>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => <div key={j} className="text-gold text-base sm:text-lg">★</div>)}
                </div>
                <p className="text-gray-600 italic mb-6 sm:mb-8 leading-relaxed text-sm sm:text-base">
                  "الأستاذ إسلام محامي متميز جداً، يتمتع بدقة عالية في العمل وأمانة مهنية. ساعدني في قضية عمالية وحصلنا على الحكم المطلوب في وقت قياسي."
                </p>
                <div className="flex items-center gap-3 sm:gap-4 text-right">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-200 rounded-full" />
                  <div>
                    <h4 className="font-black text-navy text-sm sm:text-base">أحد الموكلين</h4>
                    <p className="text-xs sm:text-sm text-gray-500">قضية عمالية</p>
                  </div>
                </div>
              </div>
            </AnimatedDiv>
          ))}
        </div>
      </div>
    </section>
  );
};

// ===== Contact with WhatsApp & Email =====
const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [copied, setCopied] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    if (!formData.name.trim() || !formData.phone.trim() || !formData.subject.trim() || !formData.message.trim()) {
      alert('برجاء ملء جميع الحقول');
      return false;
    }
    return true;
  };

  const sendToWhatsApp = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    const whatsappNumber = PERSONAL_INFO.whatsapp;
    const text = encodeURIComponent(
      `*طلب استشارة قانونية*\n\n` +
      `*الاسم:* ${formData.name}\n` +
      `*رقم الهاتف:* ${formData.phone}\n` +
      `*الموضوع:* ${formData.subject}\n` +
      `*الرسالة:* ${formData.message}`
    );
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank');
  };

  const sendToEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    const subject = encodeURIComponent(`استشارة قانونية: ${formData.subject}`);
    const body = encodeURIComponent(
      `الاسم: ${formData.name}\n` +
      `رقم الهاتف: ${formData.phone}\n` +
      `الموضوع: ${formData.subject}\n\n` +
      `الرسالة:\n${formData.message}`
    );
    window.open(`mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`, '_blank');
  };

  const copyPhone = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.phone).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }).catch(() => {
      const textArea = document.createElement('textarea');
      textArea.value = PERSONAL_INFO.phone;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <AnimatedDiv animation="anim-fade-up" className="text-center mb-12 sm:mb-20">
          <h4 className="text-gold font-bold mb-2 text-sm">تواصل معنا</h4>
          <h2 className="text-3xl sm:text-4xl font-black text-navy">ابدأ استشارتك الآن</h2>
          <p className="text-gray-500 mt-3 sm:mt-4 text-base sm:text-lg">املأ البيانات وأرسلها عبر الواتساب أو البريد الإلكتروني</p>
        </AnimatedDiv>

        <div className="flex flex-col lg:flex-row gap-8 sm:gap-16">
          <AnimatedDiv animation="anim-fade-right" className="lg:w-1/3 space-y-6 sm:space-y-8">
            <div className="bg-navy p-6 sm:p-10 rounded-3xl text-white">
              <h3 className="text-xl sm:text-2xl font-black mb-6 sm:mb-8 border-b border-white/10 pb-4">معلومات الاتصال</h3>
              <div className="space-y-6 sm:space-y-8">
                {/* Phone with Copy Button */}
                <div className="flex items-start gap-4 sm:gap-5 group">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gold/10 rounded-2xl flex items-center justify-center shrink-0">
                    <Phone className="text-gold w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h5 className="text-gray-400 text-xs sm:text-sm font-bold uppercase mb-1">رقم الهاتف</h5>
                    <p className="text-lg sm:text-xl font-bold mb-2" dir="ltr">{PERSONAL_INFO.phone}</p>
                    <button
                      onClick={copyPhone}
                      className={`flex items-center gap-2 text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg transition-all ${
                        copied 
                          ? 'bg-green-500/20 text-green-400' 
                          : 'bg-gold/10 text-gold hover:bg-gold/20'
                      }`}
                    >
                      {copied ? (
                        <>
                          <Check size={14} />
                          تم نسخ الرقم!
                        </>
                      ) : (
                        <>
                          <Copy size={14} />
                          نسخ الرقم
                        </>
                      )}
                    </button>
                  </div>
                </div>
                
                {/* WhatsApp */}
                <a 
                  href={`https://wa.me/${PERSONAL_INFO.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 sm:gap-5 group"
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-500/10 rounded-2xl flex items-center justify-center group-hover:bg-green-500 transition-all duration-300 shrink-0">
                    <MessageSquare className="text-green-500 group-hover:text-white w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <h5 className="text-gray-400 text-xs sm:text-sm font-bold uppercase mb-1">واتساب</h5>
                    <p className="text-base sm:text-lg font-bold group-hover:text-gold transition-colors">ابدأ محادثة مباشرة</p>
                  </div>
                </a>

                {/* Email */}
                <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-start gap-4 sm:gap-5 group">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gold/10 rounded-2xl flex items-center justify-center group-hover:bg-gold transition-all duration-300 shrink-0">
                    <Mail className="text-gold group-hover:text-navy w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div className="min-w-0">
                    <h5 className="text-gray-400 text-xs sm:text-sm font-bold uppercase mb-1">البريد الإلكتروني</h5>
                    <p className="text-sm sm:text-lg font-bold break-all">{PERSONAL_INFO.email}</p>
                  </div>
                </a>
                
                {/* Location */}
                <div className="flex items-start gap-4 sm:gap-5">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gold/10 rounded-2xl flex items-center justify-center shrink-0">
                    <MapPin className="text-gold w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <h5 className="text-gray-400 text-xs sm:text-sm font-bold uppercase mb-1">الموقع</h5>
                    <p className="text-base sm:text-lg font-bold">{PERSONAL_INFO.location}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-white/10 flex gap-3 sm:gap-4">
                <a href="#" className="w-10 h-10 sm:w-12 sm:h-12 border border-white/10 rounded-xl flex items-center justify-center hover:bg-gold hover:border-gold transition-all duration-300 hover:scale-110">
                  <Facebook size={18} />
                </a>
                <a href="#" className="w-10 h-10 sm:w-12 sm:h-12 border border-white/10 rounded-xl flex items-center justify-center hover:bg-gold hover:border-gold transition-all duration-300 hover:scale-110">
                  <Linkedin size={18} />
                </a>
                <a href="#" className="w-10 h-10 sm:w-12 sm:h-12 border border-white/10 rounded-xl flex items-center justify-center hover:bg-gold hover:border-gold transition-all duration-300 hover:scale-110">
                  <Twitter size={18} />
                </a>
              </div>
            </div>
            
            <div className="w-full h-48 sm:h-64 bg-gray-200 rounded-3xl overflow-hidden shadow-inner grayscale contrast-125">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108927.81803738092!2d31.7584148118086!3d31.398254887321683!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14f9e160538f4201%3A0x634d58849b282794!2sDamietta%2C%20Damietta%20Governorate!5e0!3m2!1sen!2seg!4v1715873215284!5m2!1sen!2seg" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy"
              ></iframe>
            </div>
          </AnimatedDiv>

          <AnimatedDiv animation="anim-fade-left" delay="delay-200" className="lg:w-2/3">
            <form className="bg-gray-50 p-6 sm:p-10 md:p-16 rounded-3xl border border-gray-100 shadow-xl space-y-6 sm:space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8">
                <div className="space-y-2 sm:space-y-3">
                  <label className="text-navy font-bold text-sm">الاسم بالكامل</label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="مثال: محمد أحمد" 
                    className="w-full px-4 sm:px-6 py-3 sm:py-4 bg-white rounded-xl border border-gray-200 focus:border-gold focus:ring-4 focus:ring-gold/10 outline-none transition-all text-sm sm:text-base"
                    required
                  />
                </div>
                <div className="space-y-2 sm:space-y-3">
                  <label className="text-navy font-bold text-sm">رقم الهاتف</label>
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="01xxxxxxxxx" 
                    className="w-full px-4 sm:px-6 py-3 sm:py-4 bg-white rounded-xl border border-gray-200 focus:border-gold focus:ring-4 focus:ring-gold/10 outline-none transition-all text-sm sm:text-base"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2 sm:space-y-3">
                <label className="text-navy font-bold text-sm">الموضوع</label>
                <input 
                  type="text" 
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="نوع الاستشارة القانونية" 
                  className="w-full px-4 sm:px-6 py-3 sm:py-4 bg-white rounded-xl border border-gray-200 focus:border-gold focus:ring-4 focus:ring-gold/10 outline-none transition-all text-sm sm:text-base"
                  required
                />
              </div>
              <div className="space-y-2 sm:space-y-3">
                <label className="text-navy font-bold text-sm">رسالتك</label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4} 
                  placeholder="اشرح تفاصيل طلبك هنا..." 
                  className="w-full px-4 sm:px-6 py-3 sm:py-4 bg-white rounded-xl border border-gray-200 focus:border-gold focus:ring-4 focus:ring-gold/10 outline-none transition-all resize-none text-sm sm:text-base"
                  required
                ></textarea>
              </div>
              
              {/* Submit Buttons - WhatsApp & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <button 
                  onClick={sendToWhatsApp}
                  className="w-full bg-[#25D366] hover:bg-[#1fb855] text-white py-4 sm:py-5 rounded-2xl font-black text-base sm:text-lg transition-all duration-300 shadow-xl hover:shadow-green-500/20 flex items-center justify-center gap-2 sm:gap-3 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <MessageSquare size={22} />
                  إرسال عبر واتساب
                </button>
                <button 
                  onClick={sendToEmail}
                  className="w-full bg-navy hover:bg-navy-light text-white py-4 sm:py-5 rounded-2xl font-black text-base sm:text-lg transition-all duration-300 shadow-xl hover:shadow-navy/20 flex items-center justify-center gap-2 sm:gap-3 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Mail size={22} />
                  إرسال عبر البريد
                </button>
              </div>
              
              <p className="text-center text-gray-400 text-xs sm:text-sm">نحن نلتزم بالسرية التامة لجميع البيانات والرسائل الواردة.</p>
            </form>
          </AnimatedDiv>
        </div>
      </div>
    </section>
  );
};

// ===== Footer =====
const Footer = () => {
  return (
    <footer className="bg-navy text-white pt-12 sm:pt-20 pb-8 sm:pb-10">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-12 sm:mb-20">
          <div className="sm:col-span-2">
            <div className="flex items-center gap-3 mb-6 sm:mb-8">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gold rounded flex items-center justify-center">
                <Scale className="text-navy w-6 h-6 sm:w-8 sm:h-8" />
              </div>
              <span className="text-white font-black text-2xl sm:text-3xl tracking-tight">إسلام ناجي</span>
            </div>
            <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-md mb-6 sm:mb-10">
              مكتب الأستاذ إسلام ناجي نعمان الجحر للمحاماة والاستشارات القانونية بدمياط. خبرة وكفاءة في الدفاع عن حقوقكم وتحقيق العدالة.
            </p>
            <div className="flex gap-3 sm:gap-4">
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-gold hover:text-navy transition-all duration-300 hover:scale-110"><Facebook size={18} /></a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-gold hover:text-navy transition-all duration-300 hover:scale-110"><Linkedin size={18} /></a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-gold hover:text-navy transition-all duration-300 hover:scale-110"><Twitter size={18} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-gold font-bold text-lg sm:text-xl mb-6 sm:mb-8">روابط سريعة</h4>
            <ul className="space-y-3 sm:space-y-4 text-gray-400">
              <li><a href="#home" className="hover:text-gold transition-all hover:pr-2 inline-block">الرئيسية</a></li>
              <li><a href="#about" className="hover:text-gold transition-all hover:pr-2 inline-block">عن المحامي</a></li>
              <li><a href="#experience" className="hover:text-gold transition-all hover:pr-2 inline-block">الخدمات القانونية</a></li>
              <li><a href="#contact" className="hover:text-gold transition-all hover:pr-2 inline-block">تواصل معنا</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-gold font-bold text-lg sm:text-xl mb-6 sm:mb-8">ساعات العمل</h4>
            <ul className="space-y-3 sm:space-y-4 text-gray-400 text-sm sm:text-base">
              <li className="flex justify-between"><span>السبت - الخميس:</span> <span>9 ص - 10 م</span></li>
              <li className="flex justify-between"><span>الجمعة:</span> <span>مغلق</span></li>
            </ul>
            <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-white/5">
              <p className="text-sm font-bold italic text-gold">"العدالة أسمى غايات القانون"</p>
            </div>
          </div>
        </div>
        
        <div className="pt-6 sm:pt-10 border-t border-white/5 text-center text-gray-500 text-xs sm:text-sm">
          <p>© {new Date().getFullYear()} جميع الحقوق محفوظة للأستاذ إسلام ناجي نعمان الجحر.</p>
        </div>
      </div>
    </footer>
  );
};

// ===== WhatsApp Floating Button =====
const WhatsAppButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <a 
      href={`https://wa.me/${PERSONAL_INFO.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 sm:bottom-8 sm:left-8 z-50 bg-[#25D366] text-white p-3 sm:p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center anim-scale-in pulse-glow"
      style={{ '--tw-shadow-color': 'rgba(37, 211, 102, 0.4)' } as React.CSSProperties}
    >
      <MessageSquare fill="white" size={28} className="sm:w-8 sm:h-8" />
    </a>
  );
};

// ===== Scroll-to-Top Button =====
const ScrollToTop = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShow(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50 bg-navy text-gold w-11 h-11 sm:w-12 sm:h-12 rounded-full shadow-xl flex items-center justify-center hover:bg-gold hover:text-navy transition-all duration-300 hover:scale-110 anim-scale-in"
      aria-label="Scroll to top"
    >
      <ArrowUpRight size={22} className="rotate-[-45deg]" />
    </button>
  );
};

// ===== Main App =====
const App: React.FC = () => {
  return (
    <div className="min-h-screen font-cairo selection:bg-gold selection:text-white">
      <Navbar />
      <Hero />
      <About />
      <Education />
      <Experience />
      <Skills />
      <Testimonials />
      <Contact />
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </div>
  );
};

export default App;
