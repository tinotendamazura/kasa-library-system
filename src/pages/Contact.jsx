import React from 'react';
import { Fade } from 'react-awesome-reveal';

const Contact = () => {
  // Leadership Data based on your diagram
  const leadership = {
    top: [
      { name: "Benjie Tasiyana", position: "KASA President", image: "/benjie.jpeg" },
      { name: "Praise Shumba", position: "KASA Vice President", image: "/praise.jpeg" }
    ],
    middle: [
      { name: "Miriam Poruzere", position: "Secretary", image: "/miriam.jpeg" }
    ],
    bottom: [
      { name: "Tinotenda K. Mazura", position: "Ministries Leader", image: "/tinotenda.jpeg" },
      { name: "Lindiwe Gutukunuhwa", position: "Social Coordinator", image: "/lindiwe.jpeg" },
      { name: "Peace Mafa", position: "Social Coordinator", image: "/peace.jpeg" },
      { name: "Nyasha Mhere", position: "Treasurer", image: "/nyasha.jpeg" },
      { name: "Dayana Vaddi", position: "Treasurer", image: "/dayana.jpeg" }
    ]
  };

  const LeaderCard = ({ leader, small = false }) => (
    <div className="flex flex-col items-center">
      <div className={`overflow-hidden rounded-full border-2 border-neutral-200 shadow-sm mb-3 ${small ? 'h-24 w-24' : 'h-32 w-32'}`}>
        <img 
          src={leader.image} 
          alt={leader.name} 
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
          onError={(e) => { e.target.src = "https://via.placeholder.com/150?text=KASA"; }}
        />
      </div>
      <h4 className={`font-bold text-neutral-900 tracking-tight ${small ? 'text-sm' : 'text-base'}`}>{leader.name}</h4>
      <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.15em]">{leader.position}</p>
    </div>
  );

  return (
    <div className="bg-neutral-50 min-h-screen text-neutral-900 font-sans">
      
      {/* HEADER SECTION */}
      <section className="bg-neutral-50 pt-12 md:pt-16 pb-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Fade triggerOnce>
            <div className="flex items-center justify-center gap-6 text-xs uppercase text-neutral-500 tracking-widest mb-4">
              <span>GET IN TOUCH</span>
              <span className="inline-block w-20 border-t border-neutral-300" aria-hidden="true" />
              <span>KASA LEADERSHIP</span>
            </div>
            <div className="text-center">
              <h2 className="font-extrabold text-4xl md:text-5xl lg:text-6xl leading-tight text-neutral-900 uppercase mb-8">
                Contact & Leadership
              </h2>
            </div>
          </Fade>
        </div>
      </section>

      {/* LEADERSHIP STRUCTURE SECTION - Based on your Diagram */}
      <section className="pb-24 bg-neutral-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-neutral-200/70 shadow-sm p-8 md:p-12">
            <h2 className="text-2xl font-semibold text-neutral-900 mb-12 tracking-tight uppercase text-center">
              Leadership Structure
            </h2>

            <div className="relative flex flex-col items-center gap-12">
              {/* Executive Tier (President & VP) */}
              <div className="flex flex-col md:flex-row gap-12 md:gap-24">
                {leadership.top.map((leader, idx) => (
                  <LeaderCard key={idx} leader={leader} />
                ))}
              </div>

              {/* Connector line from Top to Secretary */}
              <div className="hidden md:block w-px h-12 bg-neutral-200"></div>

              {/* Secretary Tier */}
              <div className="flex justify-center">
                {leadership.middle.map((leader, idx) => (
                  <LeaderCard key={idx} leader={leader} />
                ))}
              </div>

              {/* Horizontal line for Bottom Row */}
              <div className="hidden md:block w-full max-w-4xl h-px bg-neutral-200 relative">
                <div className="absolute left-1/2 -top-12 w-px h-12 bg-neutral-200"></div>
              </div>

              {/* Operations Tier (Ministries, Social, Treasurers) */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-8 w-full">
                {leadership.bottom.map((leader, idx) => (
                  <LeaderCard key={idx} leader={leader} small={true} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT DETAILS SECTION */}
      <section className="pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-neutral-200/70 shadow-sm p-8 md:p-12">
            <h2 className="text-2xl font-semibold text-neutral-900 mb-8 tracking-tight uppercase">
              Direct Contacts
            </h2>
            
            <div className="space-y-6">
                <div className="p-6 bg-neutral-50 border border-neutral-200 rounded-2xl hover:shadow-xl hover:shadow-black/10 transform hover:-translate-y-1 transition duration-300">
                    <p className="font-bold text-xl text-neutral-900 uppercase tracking-tight">
                      Church Pastor: Pastor Nageswar Rao
                    </p>
                    <p className="text-lg text-neutral-600 mt-1">Contact: +91 89852 47075</p>
                </div>
                
                <div className="p-6 bg-neutral-50 border border-neutral-200 rounded-2xl hover:shadow-xl hover:shadow-black/10 transform hover:-translate-y-1 transition duration-300">
                    <p className="font-bold text-xl text-neutral-900 uppercase tracking-tight">
                      Head Elder: Elder Thomas Kolli
                    </p>
                    <p className="text-lg text-neutral-600 mt-1">Contact: +91 99088 57545</p>
                </div>
                
                <div className="p-6 bg-neutral-900 border border-neutral-800 rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-black/30 transform hover:-translate-y-1 transition duration-300 text-white">
                    <p className="font-bold text-xl uppercase tracking-tight">
                      Librarian / Book Borrowing (WhatsApp)
                    </p>
                    <p className="text-lg text-neutral-300 mt-1">Contact: +91 91339 83654</p>
                </div>
            </div>
            
            <div className="my-12 border-t border-neutral-100" />

            <h2 className="text-2xl font-semibold text-neutral-900 mb-6 tracking-tight uppercase">
              Location & Details
            </h2>
            <div className="space-y-4 text-neutral-600">
                <div className="flex flex-col sm:flex-row sm:justify-between">
                    <p className="font-bold text-neutral-900 uppercase text-xs tracking-widest">Local Church:</p>
                    <p className="text-neutral-700">Kakinada Seventh-day Adventist Church, Ashok Nagar</p>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between">
                    <p className="font-bold text-neutral-900 uppercase text-xs tracking-widest">Location Address:</p>
                    <p className="text-neutral-700 text-right">
                      Gandhi Nagar, Elwinpeta, Kakinada (533004), <br /> 
                      Andhra Pradesh, India
                    </p>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="bg-neutral-900 text-neutral-100 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs uppercase tracking-[0.3em] text-neutral-400">
            Available for student support & prayer
          </p>
          <a 
            href="tel:+919133983654" 
            className="px-8 py-3 rounded-full bg-white text-neutral-900 font-bold text-xs uppercase tracking-widest shadow-sm hover:shadow-md hover:-translate-y-[1px] transition"
          >
            Call Us Now
          </a>
        </div>
      </section>
    </div>
  );
};

export default Contact;