import { assets } from "../assets/assets"

const About = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-8 lg:px-12 xl:px-40 py-12">

        {/* Heading */}
        <div className="flex items-center gap-4 mb-12">
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900 whitespace-nowrap">About Us</h1>
          <hr className="w-full border-gray-200" />
        </div>

        {/* Image + Text */}
        <div className="flex flex-col lg:flex-row gap-12 mb-20">
          <img
            src={assets.about_img}
            alt="About Us"
            className="w-full/2 lg:w-1/2 object-cover rounded-lg"
          />
          <div className="flex flex-col justify-center gap-5 lg:w-1/2">
            <p className="text-gray-500 text-sm leading-relaxed">
            </p>
            <p className="text-gray-500 text-sm leading-relaxed">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
            </p>
            <div>
              <h4 className="text-sm font-semibold tracking-widest text-gray-900 uppercase mb-2">Our Mission</h4>
              <p className="text-gray-500 text-sm leading-relaxed">
                Our mission is to deliver quality products that inspire confidence and comfort in every individual, making style accessible to everyone.
              </p>
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-xl font-semibold tracking-tight text-gray-900 whitespace-nowrap">Why Choose Us</h2>
            <hr className="w-full border-gray-200" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                title: "Quality Assurance",
                desc: "Every product goes through strict quality checks to ensure you receive nothing but the best."
              },
              {
                title: "Convenience",
                desc: "Shop from the comfort of your home with a seamless browsing and checkout experience."
              },
              {
                title: "Customer Service",
                desc: "Our dedicated support team is always here to help you with any questions or concerns."
              }
            ].map((item) => (
              <div
                key={item.title}
                className="border border-gray-200 rounded-lg px-6 py-8 hover:border-gray-400 hover:shadow-sm transition-all"
              >
                <h3 className="text-sm font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

export default About