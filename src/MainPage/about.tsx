import { useNavigate } from "react-router";
import { MyCustomButton, BackButton } from "../components/buttons";

export function AboutUs() {

  const navigate = useNavigate()
  const backbtn = () => {
    navigate("/")
  }
  return (
    <section className="bg-slate-50 py-20 min-h-screen">
      
      {/* Top Buttons Row (Consistency with Home Page) */}
      <div className="container mx-auto px-6 mb-12 flex items-center relative">
        {/* Reusable Back Button */}
        <BackButton onClick={backbtn} />

        {/* Reusable Explore Button Centered */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <MyCustomButton text="Explore Dashboard" />
        </div>
      </div>

      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-blue-900 mb-8">Our Mission</h2>
        <p className="text-slate-600 text-lg max-w-3xl mb-16">
          We empower SMEs and coaching centers to automate HR operations, reduce errors, and focus on growth.
        </p>

        {/* Timeline Section */}
        <div className="border-l-4 border-blue-900 pl-8 space-y-10 mb-20">
          <TimelineItem 
            title="Industry Experience" 
            desc="Over a decade of providing cutting-edge HR-tech expertise to global businesses." 
          />
          <TimelineItem 
            title="Enterprise Security" 
            desc="Top-tier data encryption and secure cloud infrastructure to keep your records safe." 
          />
          <TimelineItem 
            title="24/7 Support" 
            desc="Our technical team is always available to ensure your payroll never stops." 
          />
        </div>

        {/* Team Section */}
        <h3 className="text-2xl font-bold text-slate-800 mb-8">Meet Our Experts</h3>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-md p-6 text-center border border-slate-100 hover:shadow-lg transition-shadow">
              <div className="h-24 w-24 mx-auto bg-blue-100 rounded-full mb-4 flex items-center justify-center text-blue-900 font-bold text-xl">
                SM
              </div>
              <p className="font-bold text-slate-800">Team Member {i + 1}</p>
              <p className="text-sm text-blue-600 font-medium uppercase tracking-wider">Expert Role</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Reusable Timeline Item Component
function TimelineItem({ title, desc }: any) {
  return (
    <div className="relative">
      {/* Dot on the timeline */}
      <div className="absolute -left-[42px] top-1 w-5 h-5 bg-blue-900 rounded-full border-4 border-white shadow-sm" />
      <h4 className="font-bold text-xl text-slate-800 mb-1">{title}</h4>
      <p className="text-slate-600 leading-relaxed">{desc}</p>
    </div>
  );
}