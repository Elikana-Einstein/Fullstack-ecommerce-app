
const Card = ({image, name, description}) => {
  return (
    <div>
        <img src={image} alt="" />
        <h2>{name}</h2>
        <p>{description}</p>
    </div>
  )
}

export default Card