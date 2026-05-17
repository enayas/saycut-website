import { useState, useEffect, useRef } from 'react';
import { submitEmail } from '../services/emailService';
import podcasterImg from '@assets/pexels-cottonbro-7086304_1768761029607.jpg';
import youtuberImg from '@assets/pexels-shvetsa-6593787_1768761029606.jpg';
import contentTeamImg from '@assets/pexels-ron-lach-9909081_1768761029606.jpg';
import heroVideo from '@assets/amjad_masad_1768768158588.mp4';
import logo from '@assets/SayCut Logo.png';
import { Link } from "react-router-dom";

export function LandingPage() {
  const [email, setEmail] = useState('');
  const [ctaEmail, setCtaEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCtaSubmitting, setIsCtaSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCtaSubmitted, setIsCtaSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [ctaError, setCtaError] = useState('');
  
  const howItWorksRef = useRef(null);
  const whoItsForRef = useRef(null);
  const ctaRef = useRef(null);
  const footerRef = useRef(null);
  const steps = [
    {
      number: '1',
      title: 'Record with voice commands',
      description: 'Hit record and create content. When you need an edit, just say it out loud: "start cut", "end cut", "restart from here", "fastforward 2x".'
    },
    {
      number: '2',
      title: 'Review your edits',
      description: 'See all detected commands on a visual timeline. Delete false positives, adjust cut points, and preview what the final edit will look like.'
    },
    {
      number: '3',
      title: 'Export or Download',
      description: 'Download your edited video directly as MP4, or export an EDL file for advanced editing in DaVinci Resolve or Premiere Pro.'
    },
    {
      number: '4',
      title: 'Publish',
      description: 'All the tedious cutting work is done. Review your final edit and publish to your platform of choice.'
    }
  ];

  const useCases = [
    {
      title: 'Podcasters & Interviewers',
      // description: 'Recording a 2-hour interview? Say "start cut" during rambling sections and "restart from here" after false starts. Turn hours of tedious editing into minutes.',
      image: podcasterImg
    },
    {
      title: 'YouTube Creators & Educators',
      // description: 'Making tutorials or vlogs? Mark your edits while you record—no need to re-watch everything later hunting for mistakes. Export and move on.',
      image: youtuberImg
    },
    {
      title: 'Fast-Moving Content Teams',
      // description: 'Daily uploads demand efficiency. Record, review once with voice commands, import to DaVinci Resolve, and publish. Stay ahead of deadlines.',
      image: contentTeamImg
    }
  ];

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.2
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const animatedElements = entry.target.querySelectorAll(
            '.fade-in-up, .fade-in-scale, .step-item, .step-number, .section-header, .cta-section, .footer-content'
          );
          animatedElements.forEach((el, index) => {
            setTimeout(() => {
              el.classList.add('visible');
            }, index * 100);
          });
          entry.target.classList.add('visible');
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    const refs = [howItWorksRef, whoItsForRef, ctaRef, footerRef];
    refs.forEach((ref) => {
      if (ref.current) {
        observer.observe(ref.current);
      }
    });

    return () => {
      refs.forEach((ref) => {
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      });
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }
    
    setIsSubmitting(true);
    setIsCtaSubmitted(true);
    
    try {
      await submitEmail(email, 'hero');
      setIsSubmitted(true);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCtaSubmit = async (e) => {
    e.preventDefault();
    setCtaError('');
    
    if (!ctaEmail || !ctaEmail.includes('@')) {
      setCtaError('Please enter a valid email address');
      return;
    }
    
    setIsCtaSubmitting(true);
    setIsSubmitted(true);
    
    try {
      await submitEmail(ctaEmail, 'cta');
      setIsCtaSubmitted(true);
    } catch (err) {
      setCtaError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsCtaSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-zinc-900">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center">
          <img src={logo} alt="SayCut" className="h-10 w-auto" />
        </div>
      </nav>

      <section className="pt-36 pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
            <div className="text-center md:text-left">
              <h1 className="hero-headline text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                SayCut
              </h1>
              <p className="hero-subheadline text-xl md:text-2xl text-gray-300 mb-4 font-light">
                Voice-controlled video editing for creators who value their time
              </p>
              <p className="hero-description text-lg text-gray-500">
                Record your content, speak your edits, and export a finished video in minutes—not hours.
              </p>
            </div>
            <div className="flex justify-center md:justify-end">
              <video
                src={heroVideo}
                autoPlay
                loop
                muted
                playsInline
                className="rounded-2xl shadow-2xl w-full max-w-md border border-zinc-800"
              />
            </div>
          </div>
          
          <div className="text-center max-w-md mx-auto">
            {isSubmitted ? (
              <div className="hero-cta">
                <div className="bg-zinc-900 border border-green-500/30 rounded-xl p-8">
                  <svg className="w-16 h-16 mx-auto mb-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h3 className="text-xl font-semibold mb-2">You're on the list!</h3>
                  <p className="text-gray-400">We'll notify you when SayCut is ready to launch.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="hero-cta">
                <p className="text-gray-400 mb-4">Be the first to know when we launch</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 px-5 py-4 rounded-lg bg-zinc-900 border border-zinc-700 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-animated bg-red-600 hover:bg-red-700 disabled:bg-red-800 disabled:cursor-not-allowed text-white text-lg font-semibold py-4 px-8 rounded-lg whitespace-nowrap transition-colors"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Joining...
                      </span>
                    ) : (
                      'Join the Waitlist'
                    )}
                  </button>
                </div>
                {error && (
                  <p className="mt-3 text-red-400 text-sm">{error}</p>
                )}
                <p className="hero-footnote mt-6 text-gray-600 text-sm">
                  No spam, ever. We'll only email you when SayCut launches.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      <section ref={whoItsForRef} className="py-20 border-t border-gray-900">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="section-header text-3xl md:text-4xl font-bold text-center mb-4 tracking-tight">
            Who it's for
          </h2>
          <p className="section-header text-gray-500 text-center mb-16 text-lg">
            Voice-controlled editing for creators who value their time.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {useCases.map((useCase, index) => (
              <div 
                key={index}
                className={`fade-in-scale feature-card bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 stagger-${index + 1}`}
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={useCase.image} 
                    alt={useCase.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-semibold text-center">{useCase.title}</h3>
                  {/* <p className="text-gray-400 leading-relaxed">{useCase.description}</p> */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section ref={howItWorksRef} className="py-20 border-t border-gray-900">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="section-header text-3xl md:text-4xl font-bold text-center mb-4 tracking-tight">
            How it works
          </h2>
          <p className="section-header text-gray-500 text-center mb-16 text-lg">
            A simple, hands-free process.
          </p>
          
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div 
                key={index}
                className={`step-item flex gap-6 items-start stagger-${index + 1}`}
              >
                <div className={`step-number flex-shrink-0 w-12 h-12 bg-zinc-900 border border-zinc-700 rounded-full flex items-center justify-center text-xl font-semibold stagger-${index + 1}`}>
                  {step.number}
                </div>
                <div className="pt-2">
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>



      <section ref={ctaRef} className="py-20 border-t border-gray-900">
        <div className="cta-section max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight">
            Ready to edit smarter?
          </h2>
          <p className="text-gray-500 text-lg mb-10">
            Stop wasting hours on tedious video editing. Start creating more.
          </p>
          
          <div className="max-w-md mx-auto">
            {isCtaSubmitted ? (
              <div className="bg-zinc-900 border border-green-500/30 rounded-xl p-8">
                <svg className="w-16 h-16 mx-auto mb-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="text-xl font-semibold mb-2">You're on the list!</h3>
                <p className="text-gray-400">We'll notify you when SayCut is ready to launch.</p>
              </div>
            ) : (
              <form onSubmit={handleCtaSubmit}>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={ctaEmail}
                    onChange={(e) => setCtaEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 px-5 py-4 rounded-lg bg-zinc-900 border border-zinc-700 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors"
                  />
                  <button
                    type="submit"
                    disabled={isCtaSubmitting}
                    className="btn-animated bg-red-600 hover:bg-red-700 disabled:bg-red-800 disabled:cursor-not-allowed text-white text-lg font-semibold py-4 px-8 rounded-lg whitespace-nowrap transition-colors"
                  >
                    {isCtaSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Joining...
                      </span>
                    ) : (
                      'Join the Waitlist'
                    )}
                  </button>
                </div>
                {ctaError && (
                  <p className="mt-3 text-red-400 text-sm">{ctaError}</p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>

      <footer ref={footerRef} className="py-10 border-t border-gray-900">
        <div className="footer-content max-w-6xl mx-auto px-6 text-center text-gray-600 text-sm">
          
          <p>SayCut — Voice-controlled video editing. Coming Soon.</p>

          <div className="mt-4 flex justify-center gap-6">
            <Link 
              to="/privacy" 
              className="hover:text-white transition"
            >
              Privacy Policy
            </Link>

            <Link 
              to="/terms" 
              className="hover:text-white transition"
            >
              Terms of Service
            </Link>
          </div>

          <p className="mt-4 text-gray-700">
            © 2026 SayCut. All rights reserved.
          </p>

        </div>
      </footer>
    </div>
  );
}
