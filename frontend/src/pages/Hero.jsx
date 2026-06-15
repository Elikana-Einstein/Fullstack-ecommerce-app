import HeroTop from '../components/HeroTop'
import HeroBottom from '../components/HeroBottom'
import { products } from '../assets/assets'
import ProductCard from '../components/ProductCard'
import CardSection from '../components/CardSection'
import NewsLetter from '../components/NewsLetter'

const Hero = () => {
  return (
    <div  className="px-4 sm:px-12 lg:px-24 xl:px-40 pt-2">
        <HeroTop/>
        <HeroBottom title={"LATEST COLLECTION"} desc={"Check out our latest collection of products."}/>
        
           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 py-10">
            { 
            products.slice(0,10).map((product)=>(
                <ProductCard key={product.id} product={product}/>
            ))
        }
            </div>
              <HeroBottom title={"BEST SELLER"} desc={"Check out our best-selling products."}/>
         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 py-10">
            { 
            products.slice(20,25).map((product)=>(
                <ProductCard key={product.id} product={product}/>
            ))
        }
            </div>
            <hr/>
            <CardSection/>
            <NewsLetter/>
    </div>

  )
}

export default Hero