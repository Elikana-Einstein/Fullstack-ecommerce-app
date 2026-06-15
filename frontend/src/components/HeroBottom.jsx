
const HeroBottom = ({title,desc}) => {
  return (
    <div className="flex flex-col gap-2 px-4 sm:px-12 lg:px-24 xl:px-40 justify-center items-center py-10 sm:py-20 bg-gray-100">
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="text-sm font-medium">{desc}</p>

        
    </div>
  )
}

export default HeroBottom