import {assets} from '../assets/assets'
const Footer = () => {
  return (
    <div className="flex justify-between align-top px-4 sm:px-12 lg:px-24 xl:px-40 my-10">
        <div>
            <img src={assets.logo} alt="" className="w-32" />
            <p></p>
        </div>
        <div className="flex flex-col">
            <h1>COMPANY</h1>
            <ul className="flex flex-col text-gray-700 text-sm gap-2">
                <a href="">Home</a>
                <a href="">About us</a>
                <a href="">Delivery</a>
                <a href="">Privacy policy</a>
            </ul>
        </div>
        <div className='flex flex-col'>
            <h1 className='font-bold '>GET IN TOUCH</h1>
            <p className='text-lg text-gray-700'>+254 713 569665</p>
            <p className='text-gray-700'>elikana.kinyua@students.jkuat.ac.ke</p>
        </div>
    </div>
  )
}

export default Footer