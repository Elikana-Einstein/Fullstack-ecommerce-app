import { assets } from "../assets/assets"

const CardSection = () => {
    const cardData =[
        {
            image:assets.exchange_icon,
            name:"Easy Exchange Policy",
            description:"We offer a hassle-free exchange policy for all our products."

        },
        {
            image:assets.quality_icon,
            name:"7 days Return Policy",
            description:"We provide 7 days free return policy"
        },
        {
            image:assets.support_img,
            name:"Best Customer Support",
            description:"We provide 24/7 customer support"
        }
    ]
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-10 py-10">
        {cardData.map((card,index)=>(
            <div key={index} className="flex flex-col items-center gap-4">
                <img src={card.image} alt={card.name} className="w-16 h-16"/>
                <h2 className="font-bold text-lg">{card.name}</h2>
                <p className="text-sm text-gray-600 text-center">{card.description}</p>
            </div>
        ))}
    </div>
  )
}

export default CardSection