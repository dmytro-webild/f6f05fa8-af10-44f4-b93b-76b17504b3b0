import AboutTestimonial from '@/components/sections/about/AboutTestimonial';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqSimple from '@/components/sections/faq/FaqSimple';
import FeaturesRevealCardsBento from '@/components/sections/features/FeaturesRevealCardsBento';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import MetricsSimpleCards from '@/components/sections/metrics/MetricsSimpleCards';
import TestimonialColumnMarqueeCards from '@/components/sections/testimonial/TestimonialColumnMarqueeCards';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroBillboard
      tag="Expert Auto Care"
      title="Honest Repairs. Fair Prices. Fast Service."
      description="Top Tier Auto Center provides transparent, high-quality maintenance for all makes and models. Your trusted neighborhood mechanics."
      primaryButton={{
        text: "Book an Appointment",
        href: "#contact",
      }}
      secondaryButton={{
        text: "Call Now",
        href: "tel:5550123",
      }}
      imageSrc="http://img.b2bpic.net/free-photo/car-workshop-repairing-service_23-2150171295.jpg"
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="services" data-section="services">
    <SectionErrorBoundary name="services">
          <FeaturesRevealCardsBento
      tag="Our Expertise"
      title="Full-Service Auto Care"
      description="Comprehensive maintenance and repair services handled with precision and integrity."
      items={[
        {
          title: "Oil Changes",
          description: "Quick, clean oil changes using high-quality synthetic oils for your engine's longevity.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-tools-mechanic_23-2148557978.jpg",
        },
        {
          title: "Brake Service",
          description: "Expert brake pad replacement and rotor resurfacing to ensure your safety on the road.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/different-car-accessories-arrangement_23-2149030402.jpg",
        },
        {
          title: "Diagnostics",
          description: "State-of-the-art diagnostic testing to identify and resolve performance issues quickly.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/gear-icon-front-side_187299-39461.jpg",
        },
        {
          title: "A/C Repair",
          description: "Stay cool with our professional climate control repair and refrigerant recharge services.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/seasoned-mechanic-removing-layer-dirt-from-blower-fan-prevent-damaging-ventilation-system-adept-repairman-cleaning-hvac-system-parts-stop-risk-overheating-close-up_482257-67998.jpg",
        },
        {
          title: "Suspension Work",
          description: "Handling tune-ups for smooth driving, keeping your vehicle stable and secure.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-hydraulic-elements_23-2149333336.jpg",
        },
        {
          title: "Timing Belts",
          description: "Reliable timing belt replacements to prevent costly engine failure for your vehicle.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/urban-transport-concept_23-2148996486.jpg",
        },
        {
          title: "Spark Plugs",
          description: "Precision spark plug replacement for optimized fuel efficiency and engine power.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/hands-mechanic-servicing-car_1170-1272.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutTestimonial
      tag="Family Owned & Operated"
      quote="We believe in being the neighborhood mechanics you can actually trust. Transparency is our core value; we explain every repair before we start work, ensuring zero surprises."
      author="The Management Team"
      role="Top Tier Auto Center"
      textAnimation="fade-blur"
      imageSrc="http://img.b2bpic.net/free-photo/young-black-auto-mechanic-manager-discussing-about-car-breakdown-repair-workshop_637285-4241.jpg"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialColumnMarqueeCards
      tag="Our Happy Customers"
      title="Trusted by our community"
      description="See why our neighbors rely on us for fast, honest automotive services."
      testimonials={[
        {
          name: "John D.",
          role: "Sedan Owner",
          quote: "Honest pricing and fast turnaround. They explained everything perfectly.",
          imageSrc: "http://img.b2bpic.net/free-photo/customers-showroom-completing-credit-application-purchasing-new-car_482257-124090.jpg",
        },
        {
          name: "Sarah L.",
          role: "SUV Owner",
          quote: "I trust them with my Mercedes. Best experience at a shop so far.",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-with-thumbs-up_1149-1163.jpg",
        },
        {
          name: "Mike R.",
          role: "Luxury Sedan Owner",
          quote: "They fixed my A/C in an hour. Very clean waiting area and professional.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-girl-showing-thumbs-up-emotion-concept_169016-65501.jpg",
        },
        {
          name: "Elena K.",
          role: "Subaru Owner",
          quote: "Transparent and honest mechanics. No unnecessary upselling ever.",
          imageSrc: "http://img.b2bpic.net/free-photo/positive-excited-young-woman-showing-thumbs-up-having-fun_1262-14331.jpg",
        },
        {
          name: "David W.",
          role: "Daily Driver",
          quote: "Always professional, fast service and fair pricing. Highly recommended.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-man-choosing-car-car-showroom_1303-21762.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="metrics" data-section="metrics">
    <SectionErrorBoundary name="metrics">
          <MetricsSimpleCards
      tag="Our Commitment"
      title="Why Choose Us"
      description="Standard of excellence in our auto shop operations."
      metrics={[
        {
          value: "100%",
          description: "Transparency guaranteed",
        },
        {
          value: "Same-Day",
          description: "Service turnaround",
        },
        {
          value: "All Models",
          description: "European & Domestic",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqSimple
      tag="Questions?"
      title="Common Inquiries"
      description="Get answers about our shop, pricing, and services."
      items={[
        {
          question: "What makes you different from dealerships?",
          answer: "We offer personalized, transparent care with lower overhead and a focus on keeping your vehicle running longer without upselling.",
        },
        {
          question: "Do you service European vehicles?",
          answer: "Yes, our team is trained and experienced with all makes and models, including Mercedes, BMW, and Lexus.",
        },
        {
          question: "How do I schedule an appointment?",
          answer: "You can use the form below, call our number, or simply walk into our service center during business hours.",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Book Now"
      text="Need a reliable quote or immediate service? Our friendly team is ready to help."
      primaryButton={{
        text: "Call to Schedule",
        href: "tel:5550123",
      }}
      secondaryButton={{
        text: "Get a Quote",
        href: "#",
      }}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
