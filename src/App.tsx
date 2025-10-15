import { useState } from 'react';
import { Star } from 'lucide-react';
import LeadForm from './components/LeadForm';

function App() {
  const [showLeadForm, setShowLeadForm] = useState(false);

  if (showLeadForm) {
    return <LeadForm />;
  }
  const reviews = [
    {
      platform: 'Trustpilot',
      rating: '4.8/5',
      reviewCount: '2,800+ reviews',
      stars: 5,
      text: 'I was able to pick the perfect plan and policy that fit my family\'s needs.',
      author: 'Melissa Lonn.',
      date: 'August 2025',
      logo: 'trustpilot'
    },
    {
      platform: 'Trustpilot',
      rating: '4.8/5',
      reviewCount: '2,800+ reviews',
      stars: 5,
      text: 'Extremely easy and fast. I got the same coverage in minutes with zero hassle.',
      author: 'Heather Belder.',
      date: 'April 2025',
      logo: 'trustpilot'
    },
    {
      platform: 'Trustpilot',
      rating: '4.8/5',
      reviewCount: '2,800+ reviews',
      stars: 5,
      text: 'Great experience! The process took minutes and the options were crystal clear.',
      author: 'Rodney Shields',
      date: 'May 2025',
      logo: 'trustpilot'
    }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-3 md:py-4">
          <div className="flex items-center justify-between">
            <div className="text-[#0C3C3C] font-bold text-base md:text-xl tracking-wide whitespace-nowrap">
              Resilience Enterprises
            </div>

            <nav className="flex items-center gap-4 md:gap-6">
              <button onClick={() => scrollToSection('reviews')} className="hidden md:block text-[#0C3C3C] text-[14px] font-medium hover:underline underline-offset-4 transition-all">
                Reviews
              </button>
              <button onClick={() => scrollToSection('benefits')} className="hidden md:block text-[#0C3C3C] text-[14px] font-medium hover:underline underline-offset-4 transition-all">
                Benefits
              </button>
              <button onClick={() => scrollToSection('lock-in')} className="hidden md:block text-[#0C3C3C] text-[14px] font-medium hover:underline underline-offset-4 transition-all">
                Lock In Your Price Today
              </button>
              <button onClick={() => setShowLeadForm(true)} className="bg-[#4AFFA5] text-[#0F3D3E] font-semibold text-sm px-4 py-2 rounded-lg hover:bg-[#3CD98C] transition-all">
                Apply Now
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="px-6 md:px-8 py-8 md:py-12">
          <div className="w-full max-w-[1200px] mx-auto">
            <div className="relative bg-[#0B6652] rounded-3xl overflow-hidden flex items-center justify-between md:px-12 lg:px-16 py-10 md:py-16 lg:py-20">
              <div className="relative z-10 w-full max-w-full md:max-w-[50%] lg:max-w-[45%] px-6 md:px-0 text-center md:text-left flex flex-col items-center md:items-start">
                <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
                  <div className="hidden md:flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={13} fill="#4AFFA5" stroke="#4AFFA5" />
                    ))}
                  </div>
                  <span className="text-white text-[14px] md:text-sm font-medium tracking-[0.3px]">
                    4.8 stars with 2800+ reviews on Trustpilot
                  </span>
                </div>

                <h1 className="text-white text-[30px] md:text-4xl lg:text-5xl xl:text-6xl leading-[1.15] mb-4" style={{ fontFamily: 'Georgia, serif' }}>
                  Get life insurance in 10 minutes
                </h1>

                <p className="text-white text-[14px] md:text-sm font-semibold tracking-[2px] mb-6 md:mb-8">
                  NO MEDICAL EXAMS • NO BLOOD TESTS
                </p>

                <button onClick={() => setShowLeadForm(true)} className="bg-[#4AFFA5] text-black font-bold text-sm md:text-sm tracking-wider py-3.5 md:py-4 px-10 md:px-10 rounded-lg hover:bg-[#3CD98C] transition-all hover:scale-[1.02] mb-5 md:mb-12 w-full max-w-[320px]">
                  CHECK MY PRICE
                </button>

                <div className="flex flex-col items-center md:items-start gap-2">
                  <div className="flex items-center gap-2">
                    <Star size={14} fill="#90EE90" stroke="#90EE90" className="opacity-100" style={{ filter: 'drop-shadow(0 0 2px rgba(144, 238, 144, 0.3))' }} />
                    <span className="text-[#E0E0E0] text-[14px] md:text-[16px] font-bold tracking-[0.3px] uppercase">
                      All Carrier Flexibility
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star size={14} fill="#90EE90" stroke="#90EE90" className="opacity-100" style={{ filter: 'drop-shadow(0 0 2px rgba(144, 238, 144, 0.3))' }} />
                    <span className="text-[#E0E0E0] text-[14px] md:text-[16px] font-bold tracking-[0.3px] uppercase">
                      Rates Rise Every Day
                    </span>
                  </div>
                  <div className="hidden md:flex items-center gap-2">
                    <Star size={14} fill="#90EE90" stroke="#90EE90" className="opacity-100" style={{ filter: 'drop-shadow(0 0 2px rgba(144, 238, 144, 0.3))' }} />
                    <span className="text-[#E0E0E0] text-[14px] md:text-[16px] font-bold tracking-[0.3px] uppercase">
                      Trusted Provider — Forbes Advisor
                    </span>
                  </div>
                </div>
              </div>

              <div className="hidden md:block absolute right-0 top-0 bottom-0 w-[50%] rounded-r-3xl overflow-hidden">
                <div
                  className="w-full h-full bg-cover bg-center bg-no-repeat"
                  style={{
                    backgroundImage: 'url(https://images.pexels.com/photos/4545161/pexels-photo-4545161.jpeg?auto=compress&cs=tinysrgb&w=800)',
                    backgroundPosition: 'center right'
                  }}
                >
                  <div className="absolute inset-0 bg-[#0B6652]/10"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="reviews" className="bg-white py-16 md:py-24">
          <div className="max-w-[1200px] mx-auto px-4 md:px-8">
            <h2
              className="text-[#1A1A1A] text-[36px] md:text-[48px] font-bold leading-[1.2] text-center mb-12 md:mb-16"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              See why customers love us
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7">
              {reviews.map((review, index) => (
                <div
                  key={index}
                  className="bg-white rounded-[20px] p-10 flex flex-col justify-between"
                  style={{
                    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.08)'
                  }}
                >
                  <div>
                    <div className="mb-6">
                      <div className="mb-4 flex justify-center md:justify-start">
                        <svg className="h-[24px] w-auto" viewBox="0 0 272 92" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M115.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18c0-12.86 9.99-22.18 22.25-22.18s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44s-12.51 5.46-12.51 13.44c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z" fill="#EA4335"/>
                          <path d="M163.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18c0-12.85 9.99-22.18 22.25-22.18s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44s-12.51 5.46-12.51 13.44c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z" fill="#FBBC05"/>
                          <path d="M209.75 26.34v39.82c0 16.38-9.66 23.07-21.08 23.07-10.75 0-17.22-7.19-19.66-13.07l8.48-3.53c1.51 3.61 5.21 7.87 11.17 7.87 7.31 0 11.84-4.51 11.84-13v-3.19h-.34c-2.18 2.69-6.38 5.04-11.68 5.04-11.09 0-21.25-9.66-21.25-22.09 0-12.52 10.16-22.26 21.25-22.26 5.29 0 9.49 2.35 11.68 4.96h.34v-3.61h9.25zm-8.56 20.92c0-7.81-5.21-13.52-11.84-13.52-6.72 0-12.35 5.71-12.35 13.52 0 7.73 5.63 13.36 12.35 13.36 6.63 0 11.84-5.63 11.84-13.36z" fill="#4285F4"/>
                          <path d="M225 3v65h-9.5V3h9.5z" fill="#34A853"/>
                          <path d="M262.02 54.48l7.56 5.04c-2.44 3.61-8.32 9.83-18.48 9.83-12.6 0-22.01-9.74-22.01-22.18 0-13.19 9.49-22.18 20.92-22.18 11.51 0 17.14 9.16 18.98 14.11l1.01 2.52-29.65 12.28c2.27 4.45 5.8 6.72 10.75 6.72 4.96 0 8.4-2.44 10.92-6.14zm-23.27-7.98l19.82-8.23c-1.09-2.77-4.37-4.7-8.23-4.7-4.95 0-11.84 4.37-11.59 12.93z" fill="#EA4335"/>
                          <path d="M35.29 41.41V32H67c.31 1.64.47 3.58.47 5.68 0 7.06-1.93 15.79-8.15 22.01-6.05 6.3-13.78 9.66-24.02 9.66C16.32 69.35.36 53.89.36 34.91.36 15.93 16.32.47 35.3.47c10.5 0 17.98 4.12 23.6 9.49l-6.64 6.64c-4.03-3.78-9.49-6.72-16.97-6.72-13.86 0-24.7 11.17-24.7 25.03 0 13.86 10.84 25.03 24.7 25.03 8.99 0 14.11-3.61 17.39-6.89 2.66-2.66 4.41-6.46 5.1-11.65l-22.49.01z" fill="#4285F4"/>
                        </svg>
                      </div>

                      <div className="flex items-center gap-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="#FBBC04"/>
                          </svg>
                        ))}
                      </div>

                      <div className="text-[#666] text-[15px] font-semibold">
                        4.8/5   2,800+ reviews
                      </div>
                    </div>

                    <p
                      className="text-[#164E44] text-[20px] leading-[1.5] mb-6 text-left"
                      style={{ fontFamily: 'Georgia, serif' }}
                    >
                      "{review.text}"
                    </p>
                  </div>

                  <div className="mt-auto">
                    <p className="text-[#1A1A1A] font-bold text-sm leading-snug">{review.author}</p>
                    <p className="text-[#999] text-sm mt-1">{review.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="benefits" className="bg-[#FAF9F6] py-16 md:py-24">
          <div className="max-w-[1200px] mx-auto px-4 md:px-8">
            <h2
              className="text-[#1A1A1A] text-[36px] md:text-[48px] font-bold leading-[1.2] text-center mb-12 md:mb-16"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              The best no-exam life insurance
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-6 mb-10 md:mb-12">
              <div className="bg-white rounded-[20px] p-8 md:p-10 flex flex-col items-center text-center" style={{ boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)' }}>
                <div className="mb-6">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" stroke="#007C70" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M14 2V8H20" stroke="#007C70" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M9 13H15" stroke="#007C70" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M9 17H15" stroke="#007C70" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <p className="text-[#1A1A1A] text-[18px] font-semibold leading-[1.4]">
                  Get covered in 10 minutes
                </p>
              </div>

              <div className="bg-white rounded-[20px] p-8 md:p-10 flex flex-col items-center text-center" style={{ boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)' }}>
                <div className="mb-6">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2C9.87827 2 7.84344 2.84285 6.34315 4.34315C4.84285 5.84344 4 7.87827 4 10C4 12.5 5.5 16.5 12 22C18.5 16.5 20 12.5 20 10C20 7.87827 19.1571 5.84344 17.6569 4.34315C16.1566 2.84285 14.1217 2 12 2Z" stroke="#007C70" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" stroke="#007C70" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M8.5 10.5L9.5 11.5L11.5 9.5" stroke="#007C70" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <p className="text-[#1A1A1A] text-[18px] font-semibold leading-[1.4]">
                  Up to $3 million in coverage
                </p>
              </div>

              <div className="bg-white rounded-[20px] p-8 md:p-10 flex flex-col items-center text-center" style={{ boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)' }}>
                <div className="mb-6">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" stroke="#007C70" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M14 2V8H20" stroke="#007C70" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M12 18C13.6569 18 15 16.6569 15 15C15 13.3431 13.6569 12 12 12C10.3431 12 9 13.3431 9 15C9 16.6569 10.3431 18 12 18Z" stroke="#007C70" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M12 12V10" stroke="#007C70" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M10.5 13.5L9 12" stroke="#007C70" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M13.5 13.5L15 12" stroke="#007C70" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <p className="text-[#1A1A1A] text-[18px] font-semibold leading-[1.4]">
                  No waiting periods, no medical exams
                </p>
              </div>

              <div className="bg-white rounded-[20px] p-8 md:p-10 flex flex-col items-center text-center" style={{ boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)' }}>
                <div className="mb-6">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17 18L18.29 19.29C18.3834 19.383 18.4943 19.4563 18.6161 19.5056C18.7379 19.5549 18.8684 19.5793 19 19.5773C19.1312 19.5785 19.2613 19.5535 19.3827 19.5039C19.5041 19.4543 19.6143 19.381 19.707 19.288C19.7997 19.195 19.8731 19.0841 19.9224 18.9623C19.9717 18.8405 19.9961 18.71 19.9941 18.5788C19.9953 18.4476 19.9703 18.3175 19.9207 18.1961C19.8711 18.0747 19.7978 17.9645 19.7048 17.8718L17.6848 15.8518" stroke="#007C70" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M7 18L5.71 19.29C5.61657 19.383 5.50571 19.4563 5.38389 19.5056C5.26207 19.5549 5.13162 19.5793 5 19.5773C4.86883 19.5785 4.73868 19.5535 4.61729 19.5039C4.49589 19.4543 4.38566 19.381 4.293 19.288C4.20034 19.195 4.12687 19.0841 4.07757 18.9623C4.02827 18.8405 4.00394 18.71 4.00594 18.5788C4.00474 18.4476 4.02969 18.3175 4.07931 18.1961C4.12893 18.0747 4.20219 17.9645 4.2952 17.8718L6.3152 15.8518" stroke="#007C70" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M12 5V3" stroke="#007C70" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M12 8C13.1046 8 14 7.10457 14 6C14 4.89543 13.1046 4 12 4C10.8954 4 10 4.89543 10 6C10 7.10457 10.8954 8 12 8Z" stroke="#007C70" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M18 8C18.2652 8 18.5196 8.10536 18.7071 8.29289C18.8946 8.48043 19 8.73478 19 9V15.3" stroke="#007C70" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M6 8C5.73478 8 5.48043 8.10536 5.29289 8.29289C5.10536 8.48043 5 8.73478 5 9V15.3" stroke="#007C70" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M14 8.6V18H10V8.6" stroke="#007C70" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <p className="text-[#1A1A1A] text-[18px] font-semibold leading-[1.4]">
                  Your best price from multiple carriers
                </p>
              </div>
            </div>

            <div className="flex justify-center">
              <button onClick={() => setShowLeadForm(true)} className="bg-[#004E45] text-white font-bold text-sm tracking-wider py-4 px-12 rounded-lg hover:bg-[#003A33] transition-all hover:scale-[1.02]">
                CHECK MY PRICE
              </button>
            </div>
          </div>
        </section>

        <section id="lock-in" className="px-4 md:px-8 py-8 md:py-12">
          <div className="w-full max-w-[1200px] mx-auto">
            <div className="relative bg-[#0B6652] rounded-3xl overflow-hidden flex flex-col md:flex-row items-center justify-between">
              <div className="relative z-10 w-full md:w-[55%] px-6 md:px-16 lg:px-20 py-12 md:py-20">
                <h2
                  className="text-white text-3xl md:text-4xl lg:text-5xl leading-[1.15] mb-5 md:mb-6"
                  style={{ fontFamily: 'Georgia, serif' }}
                >
                  Lock in your best price today
                </h2>

                <p className="text-white text-[15px] md:text-[16px] leading-[1.6] mb-8 md:mb-10 opacity-95">
                  Life insurance prices raise every single day you wait. Your life insurance price will increase 10% every 6 months you wait to start coverage.
                  With Resilience Enterprises, getting covered only takes 10 minutes.
                </p>

                <button onClick={() => setShowLeadForm(true)} className="bg-[#4AFFA5] text-black font-bold text-xs md:text-sm tracking-wider py-3 md:py-4 px-8 md:px-10 rounded-lg hover:bg-[#3CD98C] transition-all hover:scale-[1.02]">
                  CHECK MY PRICE
                </button>
              </div>

              <div className="w-full md:w-[45%] md:absolute md:right-0 md:top-0 md:bottom-0 h-[300px] md:h-full rounded-b-3xl md:rounded-l-none md:rounded-r-3xl overflow-hidden">
                <div
                  className="w-full h-full bg-cover bg-center bg-no-repeat"
                  style={{
                    backgroundImage: 'url(https://images.pexels.com/photos/4545163/pexels-photo-4545163.jpeg?auto=compress&cs=tinysrgb&w=800)',
                    backgroundPosition: 'center center'
                  }}
                >
                  <div className="absolute inset-0 bg-[#0B6652]/5"></div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
