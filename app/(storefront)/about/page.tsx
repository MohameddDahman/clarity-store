import Link from "next/link";
import Image from "next/image";

export default function About() {
  return (
    <main className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 md:px-8">
        <div className="max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-light tracking-tight text-gray-800 mb-6 md:mb-8">
            The Art of Stillness
          </h1>
          <p className="text-base md:text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Horologue was founded on the principle that time should not be
            measured in seconds lost, but in moments inhabited. We craft
            mechanical anchors for a world in constant motion.
          </p>
        </div>
      </section>

      {/* Craftsmanship Section */}
      <section className="py-16 md:py-24 px-6 md:px-8 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          {/* Image */}
          <div className="w-full md:w-7/12 h-72 md:h-[600px] overflow-hidden relative">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6RzH1V90whHy41eA6cTj0lGzuET_DjOjB3bOlOBxkR-N_kuigAEWO4b-sZh_89OWclvV9kqz9SCxB0F4pIWn-weRvncqcT2cRUZbWsoG1kHBchWLxWILznR5OxJFI3fSEcjEMf7H0dFW-rDiSxdNO_EQzNsVxRWs1EaM8mkGtgko8jrtVzqQA-3bIJ-uWBgs7-53vjynvnjuHA7c3BVoeO0eXgno5chQFkvNJXsXpYs6KkhVXdiRqrwt2s1_F4nmoVhPXh9ZnNUw"
              alt="Luxury watch movements"
              fill
              className="object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
            />
          </div>
          {/* Text */}
          <div className="w-full md:w-5/12 md:pl-12 flex flex-col justify-center">
            <span className="text-xs uppercase tracking-widest text-gray-400 mb-4 md:mb-6 block">
              The Atelier
            </span>
            <h2 className="text-3xl md:text-4xl font-light text-gray-800 mb-6 md:mb-8">
              Unyielding Precision
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed mb-6 md:mb-8">
              In our workshops, silence is the primary tool. Each movement is
              hand-assembled over hundreds of hours, ensuring that every
              friction point is polished to a mirror finish. We believe that
              what is hidden beneath the dial is as important as the face
              itself.
            </p>
            <div className="h-px w-12 bg-gray-800"></div>
          </div>
        </div>

        {/* Second Row */}
        <div className="flex flex-col md:flex-row gap-8 items-center mt-16 md:mt-24">
          <div className="w-full md:w-4/12 order-2 md:order-1">
            <h3 className="text-xl md:text-2xl font-light text-gray-800 mb-4 md:mb-6">
              Materials of Permanence
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              From ethically sourced surgical steel to custom-alloyed rose
              gold, our materials are selected for their ability to age with
              grace, developing a unique character over decades of wear.
            </p>
          </div>
          <div className="w-full md:w-8/12 h-56 md:h-[400px] overflow-hidden relative order-1 md:order-2">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBiRrvyvKxYLkQ7Q4Tv68X25_Fp5dRComi5_rZVb3ra44tSMy2DoNckGTdauWPtNjn8G8Nwh8CiKKnCUM8PY1zUDv2WJTo3y_vN-29IrEpA_I1kVA9-HeDE5gB342S_7hxTH3b39nIvU5AQ-HS8c2h7nWO5V76lM85lC01mGmyhANjvTjG6I5fauHA8KpGjt7j5QF9Vp3tR2Fhi9ik0hqJLaDxQuVJN4WD2EHxHe5XquA4HDPC88UpI1wI0Hsk9cirxr4-o2A-vf04"
              alt="Watchmaking tools"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-gray-50 py-16 md:py-24 px-6 md:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-xs uppercase tracking-widest text-gray-400 mb-6 md:mb-8 block">
            Our Philosophy
          </span>
          <h2 className="text-2xl md:text-3xl font-light italic text-gray-800 mb-8 md:mb-12">
            Ethereal Horology
          </h2>
          <p className="text-base md:text-lg text-gray-500 leading-loose mb-12 md:mb-16">
            Time is often treated as a resource to be spent or a deadline to
            be met. We view it as a landscape. Our watches do not merely tell
            you what time it is; they remind you where you are within the arc
            of your own journey. This is the essence of stillness—the luxury
            of being present.
          </p>
          <div className="flex justify-center gap-8 md:gap-12">
            {["Intention", "Heritage", "Continuity"].map((item, index) => (
              <div key={item} className="flex flex-col items-center">
                <span className="text-2xl md:text-3xl text-gray-300 mb-2">
                  0{index + 1}
                </span>
                <span className="text-xs uppercase tracking-widest text-gray-800">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collection Section */}
      <section className="py-16 md:py-24 px-6 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-full md:w-1/2">
              <h2 className="text-2xl md:text-3xl font-light text-gray-800 mb-6 md:mb-8">
                The Collection
              </h2>
              <p className="text-sm text-gray-500 mb-8 md:mb-12 max-w-md">
                Discover our curated selection of timepieces, each a testament
                to the philosophy of quiet luxury and enduring design.
              </p>
              <Link
                href="/"
                className="inline-block bg-gray-800 text-white px-8 md:px-10 py-4 text-xs uppercase tracking-widest hover:opacity-90 transition-all duration-300"
              >
                Explore Pieces
              </Link>
            </div>
            <div className="w-full md:w-1/2 bg-white p-6 md:p-8 shadow-sm">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJS0A7n3z0C34NST55djyXLG-utDJvNc96QhZ6ZuzyFWCSD6ytnnHtAI6ECBobac24v5_yngOsEtQp-yyTetsVrrfGZb-LIhvuq8CCHnaxH4AGztuJYUXO_CoIiNf0HNeeNZz-H3VXuCECE25hEnQFyXr3zbX7vWjDye9hAyuUo20vNEp4L7qAlm5OMTUWn3hLnJc4l9oCsuD0B0EBJJXAjJCgYsRwC48xsdzP0jaP2jJ9RX4u-KH5AIw9zceQWAVVQccc80HqwUc"
                alt="Featured timepiece"
                width={500}
                height={500}
                className="w-full h-auto grayscale"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200">
        <div className="flex flex-col items-center justify-center py-12 md:py-16 px-6 md:px-8 gap-6 md:gap-8">
          <p className="text-xl font-bold tracking-widest text-gray-800">
            CLARITY
          </p>
          <div className="flex flex-wrap justify-center gap-6 md:gap-12">
            {["Provenance", "Shipping", "Sustainability", "Privacy"].map(
              (item) => (
                <Link
                  key={item}
                  href="#"
                  className="text-sm text-gray-500 hover:text-gray-800 transition-colors"
                >
                  {item}
                </Link>
              )
            )}
          </div>
          <p className="text-xs text-gray-400 text-center">
            © 2024 CLARITY. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>
    </main>
  );
}