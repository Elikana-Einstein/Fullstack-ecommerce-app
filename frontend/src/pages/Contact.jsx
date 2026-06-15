import { assets } from '../assets/assets'

const Contact = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-8 lg:px-12 xl:px-40 py-12">

        {/* Heading */}
        <div className="flex items-center gap-4 mb-12">
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900 whitespace-nowrap">Contact Us</h1>
          <hr className="w-full border-gray-200" />
        </div>

        {/* Image + Info */}
        <div className="flex flex-col lg:flex-row gap-12 mb-24">
          <img
            src={assets.contact_img}
            alt="Contact"
            className="w-full lg:w-1/2 object-cover rounded-lg"
          />
          <div className="flex flex-col justify-center gap-6 lg:w-1/2">
            <div>
              <h3 className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-3">Our Store</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                54709 Willms Station<br />
                Suite 350, Washington, USA
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-3">Get In Touch</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Tel: +1 (555) 000-0000<br />
                Email: support@forever.com
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-3">Careers</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">
                Learn more about our teams and current job openings.
              </p>
              <button className="text-sm border border-gray-900 text-gray-900 px-6 py-2.5 rounded-full hover:bg-gray-900 hover:text-white transition-all duration-200">
                Explore Jobs
              </button>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="bg-gray-50 rounded-2xl px-8 py-14 flex flex-col items-center text-center gap-5">
          <h2 className="text-2xl font-semibold tracking-tight text-gray-900">
            Subscribe & get <span className="underline underline-offset-4 decoration-gray-300">20% off</span>
          </h2>
          <p className="text-sm text-gray-500 max-w-sm">
            Join our newsletter and be the first to know about new collections, exclusive deals, and style updates.
          </p>
          <div className="flex w-full max-w-md mt-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 border border-gray-200 border-r-0 rounded-l-full px-5 py-3 text-sm text-gray-700 placeholder-gray-400 outline-none focus:border-gray-400 bg-white transition-all"
            />
            <button className="bg-gray-900 text-white text-sm px-6 py-3 rounded-r-full hover:bg-gray-700 transition-all whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Contact