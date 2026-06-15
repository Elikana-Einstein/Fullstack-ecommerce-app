
const NewsLetter = () => {
  return (
    <div className="flex flex-col items-center gap-4 mt-10">
        <h1 className="text-xl font-bold">Subscribe now & get 20% off</h1>
        <p className="text-sm text-gray-600">Sign up for our newsletter to receive updates and special offers.</p>
        <div className="flex gap-2">
            <input type="email" placeholder="Enter your email" className="border border-gray-800 w-full px-2" />
            <button className="bg-orange-600 p-2 rounded-sm cursor-pointer">Subscribe</button>
        </div>
    </div>
  )
}

export default NewsLetter