import { Candy, Sparkles, Rocket, Send } from 'lucide-react'
import { useState, useRef } from 'react'
import HCaptcha from '@hcaptcha/react-hcaptcha'

function App() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    degree: '',
    selectedPackage: '',
    portfolioGoal: ''
  })
  const [captchaToken, setCaptchaToken] = useState<string>('')
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const captchaRef = useRef<HCaptcha>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!captchaToken) {
      alert('Please complete the captcha verification.')
      return
    }
    
    const form = new FormData()
    form.append('access_key', 'f52f384d-5875-425f-979a-97ead0d84fca')
    form.append('name', formData.fullName)
    form.append('email', formData.email)
    form.append('degree', formData.degree)
    form.append('package', formData.selectedPackage)
    form.append('portfolio_goal', formData.portfolioGoal)
    form.append('h-captcha-response', captchaToken)
    form.append('subject', 'New CandiProfiles PH Inquiry')
    form.append('from_name', 'CandiProfiles PH Website')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: form
      })
      
      const data = await response.json()
      
      if (data.success) {
        setShowSuccessModal(true)
        setFormData({ fullName: '', email: '', degree: '', selectedPackage: '', portfolioGoal: '' })
        setCaptchaToken('')
        captchaRef.current?.resetCaptcha()
      } else {
        alert('Oops! Something went wrong. Please try again or contact us directly.')
      }
    } catch (error) {
      console.error('Form submission error:', error)
      alert('Oops! Something went wrong. Please try again or contact us directly.')
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const onCaptchaVerify = (token: string) => {
    setCaptchaToken(token)
  }

  const onCaptchaExpire = () => {
    setCaptchaToken('')
  }

  const onCaptchaError = (err: string) => {
    console.error('hCaptcha error:', err)
    setCaptchaToken('')
  }

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen font-sans">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 lg:py-32">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Make your first impression a{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-bubblegum to-pink-600">
              treat
            </span>
            .
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-10 leading-relaxed">
            We transform resumes into high-performance React portfolios that recruiters love.
          </p>
          <button 
            onClick={scrollToContact}
            className="bg-bubblegum text-white px-10 py-4 rounded-2xl text-lg font-semibold hover-bounce shadow-lg hover:shadow-bubblegum/50 inline-flex items-center gap-2"
          >
            <Sparkles size={24} />
            Start My Sweet Profile
          </button>
        </div>
      </section>

      {/* Package Cards */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-16">
          Pick Your <span className="text-bubblegum">Flavor</span>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Gumdrop Basic */}
          <div className="glass rounded-3xl p-8 shadow-xl hover-bounce">
            <div className="inline-block bg-gradient-to-r from-mint to-green-300 text-gray-800 px-4 py-2 rounded-xl text-sm font-semibold mb-4">
              Gumdrop Basic
            </div>
            <div className="text-5xl font-bold text-gray-900 mb-2">₱1,499</div>
            <p className="text-gray-600 mb-6">Perfect for getting started</p>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <Sparkles className="text-mint mt-1 flex-shrink-0" size={20} />
                <span className="text-gray-700">Custom Subdomain Hosting</span>
              </li>
              <li className="flex items-start gap-3">
                <Sparkles className="text-mint mt-1 flex-shrink-0" size={20} />
                <span className="text-gray-700">5 Portfolio Sections</span>
              </li>
              <li className="flex items-start gap-3">
                <Sparkles className="text-mint mt-1 flex-shrink-0" size={20} />
                <span className="text-gray-700">Mobile-Ready Design</span>
              </li>
            </ul>

          </div>

          {/* Lollipop Pro */}
          <div className="glass rounded-3xl p-8 shadow-xl hover-bounce border-2 border-bubblegum relative overflow-hidden">
            <div className="absolute top-4 right-4 bg-bubblegum text-white px-3 py-1 rounded-full text-xs font-bold">
              POPULAR
            </div>
            <div className="inline-block bg-gradient-to-r from-bubblegum to-pink-400 text-white px-4 py-2 rounded-xl text-sm font-semibold mb-4">
              Lollipop Pro
            </div>
            <div className="text-5xl font-bold text-gray-900 mb-2">₱3,499</div>
            <p className="text-gray-600 mb-6">Stand out from the crowd</p>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <Sparkles className="text-bubblegum mt-1 flex-shrink-0" size={20} />
                <span className="text-gray-700">Custom .com Domain</span>
              </li>
              <li className="flex items-start gap-3">
                <Sparkles className="text-bubblegum mt-1 flex-shrink-0" size={20} />
                <span className="text-gray-700">SEO Optimization</span>
              </li>
              <li className="flex items-start gap-3">
                <Sparkles className="text-bubblegum mt-1 flex-shrink-0" size={20} />
                <span className="text-gray-700">1-on-1 Consultation</span>
              </li>
              <li className="flex items-start gap-3">
                <Sparkles className="text-bubblegum mt-1 flex-shrink-0" size={20} />
                <span className="text-gray-700">Everything in Gumdrop Basic</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* How It Works - Taste Test */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-4">
          The <span className="text-skyblue">Taste Test</span>
        </h2>
        <p className="text-center text-gray-600 text-xl mb-16">How we create your sweet portfolio</p>
        
        <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {/* Step 1 */}
          <div className="text-center">
            <div className="glass rounded-3xl w-24 h-24 mx-auto mb-6 flex items-center justify-center shadow-lg">
              <Candy className="text-bubblegum" size={48} />
            </div>
            <div className="text-bubblegum font-bold text-lg mb-3">Step 1</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Pick a Template Flavor</h3>
            <p className="text-gray-600">
              Choose from our delicious collection of modern portfolio designs
            </p>
          </div>

          {/* Step 2 */}
          <div className="text-center">
            <div className="glass rounded-3xl w-24 h-24 mx-auto mb-6 flex items-center justify-center shadow-lg">
              <Sparkles className="text-skyblue" size={48} />
            </div>
            <div className="text-skyblue font-bold text-lg mb-3">Step 2</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Add Your Ingredients</h3>
            <p className="text-gray-600">
              Share your skills, projects, and achievements with us
            </p>
          </div>

          {/* Step 3 */}
          <div className="text-center">
            <div className="glass rounded-3xl w-24 h-24 mx-auto mb-6 flex items-center justify-center shadow-lg">
              <Rocket className="text-mint" size={48} />
            </div>
            <div className="text-mint font-bold text-lg mb-3">Step 3</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">We Bake and Deploy</h3>
            <p className="text-gray-600">
              Your stunning portfolio goes live in 3-5 business days
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-4">
          Sweet <span className="text-mint">Reviews</span>
        </h2>
        <p className="text-center text-gray-600 text-xl mb-16">What our clients are saying</p>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Testimonial 1 */}
          <div className="glass rounded-3xl p-6 shadow-xl hover-bounce">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-bubblegum to-pink-400 rounded-full flex items-center justify-center mr-4">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Maria Santos</h4>
                <p className="text-gray-600 text-sm">BS Computer Science, 2024</p>
              </div>
            </div>
            <div className="flex text-bubblegum mb-3">
              {[...Array(5)].map((_, i) => (
                <Sparkles key={i} size={16} fill="currentColor" />
              ))}
            </div>
            <p className="text-gray-700 italic">
              "My portfolio looks absolutely delicious! I got 3 interview calls within a week. The Gumdrop Basic package was perfect for my needs."
            </p>
          </div>

          {/* Testimonial 2 */}
          <div className="glass rounded-3xl p-6 shadow-xl hover-bounce">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-mint to-green-300 rounded-full flex items-center justify-center mr-4">
                <span className="text-white font-bold text-lg">J</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Juan dela Cruz</h4>
                <p className="text-gray-600 text-sm">BS Information Technology, 2024</p>
              </div>
            </div>
            <div className="flex text-bubblegum mb-3">
              {[...Array(5)].map((_, i) => (
                <Sparkles key={i} size={16} fill="currentColor" />
              ))}
            </div>
            <p className="text-gray-700 italic">
              "The Lollipop Pro package gave me everything I needed - custom domain, SEO, and amazing support. Landed my dream job at a top tech company!"
            </p>
          </div>

          {/* Testimonial 3 */}
          <div className="glass rounded-3xl p-6 shadow-xl hover-bounce">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-skyblue to-blue-300 rounded-full flex items-center justify-center mr-4">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Ana Reyes</h4>
                <p className="text-gray-600 text-sm">BS Software Engineering, 2024</p>
              </div>
            </div>
            <div className="flex text-bubblegum mb-3">
              {[...Array(5)].map((_, i) => (
                <Sparkles key={i} size={16} fill="currentColor" />
              ))}
            </div>
            <p className="text-gray-700 italic">
              "From resume to stunning portfolio in just 3 days! The team was so sweet and professional. Highly recommend to all fresh grads!"
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="container mx-auto px-4 py-20">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-4">
            Send a <span className="text-bubblegum">Sweet Message</span>
          </h2>
          <p className="text-center text-gray-600 text-lg mb-10">
            Let's start building your dream portfolio together
          </p>
          
          <form onSubmit={handleSubmit} className="glass rounded-3xl p-8 md:p-12 shadow-xl">
            <div className="space-y-6">
              <div>
                <label htmlFor="fullName" className="block text-gray-700 font-semibold mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-bubblegum bg-white/50"
                  placeholder="Juan Dela Cruz"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-bubblegum bg-white/50"
                  placeholder="juan@example.com"
                />
              </div>

              <div>
                <label htmlFor="degree" className="block text-gray-700 font-semibold mb-2">
                  Degree/Major
                </label>
                <input
                  type="text"
                  id="degree"
                  name="degree"
                  value={formData.degree}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-bubblegum bg-white/50"
                  placeholder="BS Computer Science"
                />
              </div>

              <div>
                <label htmlFor="selectedPackage" className="block text-gray-700 font-semibold mb-2">
                  Choose Your Package
                </label>
                <select
                  id="selectedPackage"
                  name="selectedPackage"
                  value={formData.selectedPackage}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-bubblegum bg-white/50"
                >
                  <option value="">Select a package...</option>
                  <option value="gumdrop-basic">Gumdrop Basic - ₱1,499</option>
                  <option value="lollipop-pro">Lollipop Pro - ₱3,499</option>
                </select>
              </div>

              <div>
                <label htmlFor="portfolioGoal" className="block text-gray-700 font-semibold mb-2">
                  Portfolio Goal
                </label>
                <textarea
                  id="portfolioGoal"
                  name="portfolioGoal"
                  value={formData.portfolioGoal}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-bubblegum bg-white/50 resize-none"
                  placeholder="I want to showcase my projects and land a job as a frontend developer..."
                />
              </div>

              <div className="flex justify-center">
                <HCaptcha
                  ref={captchaRef}
                  sitekey="50b2fe65-b00b-4b9e-ad62-3ba471098be2"
                  reCaptchaCompat={false}
                  onVerify={onCaptchaVerify}
                  onExpire={onCaptchaExpire}
                  onError={onCaptchaError}
                  theme="light"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-bubblegum text-white py-4 rounded-2xl font-semibold hover-bounce shadow-lg hover:shadow-bubblegum/50 inline-flex items-center justify-center gap-2 text-lg"
              >
                <Send size={20} />
                Send Message
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-12 mt-20 border-t border-gray-200">
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Candy className="text-bubblegum" size={32} />
            <h3 className="text-2xl font-bold text-gray-900">CandiProfiles PH</h3>
          </div>
          <p className="text-gray-600 mb-4">
            Turning fresh grad resumes into sweet portfolios since 2025
          </p>
          <p className="text-gray-500 text-sm">
            © 2025 CandiProfiles PH. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="glass rounded-3xl p-8 md:p-12 max-w-md w-full text-center shadow-2xl border border-white/20">
            <div className="mb-6">
              <div className="w-20 h-20 bg-gradient-to-r from-bubblegum to-pink-400 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Sparkles className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Sweet Success! 🍭</h3>
              <p className="text-gray-600 leading-relaxed">
                Thank you for your sweet message! We'll get back to you soon with all the delicious details.
              </p>
            </div>
            <button
              onClick={() => setShowSuccessModal(false)}
              className="bg-bubblegum text-white px-8 py-3 rounded-2xl font-semibold hover-bounce shadow-lg hover:shadow-bubblegum/50 transition-all duration-200"
            >
              Got it!
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
