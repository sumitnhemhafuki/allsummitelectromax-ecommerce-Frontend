import ChildCard from "./ChildCard"
const Card = ({text="Hello",childContent="sumit"}) => {
  return (
     <>
        <div className="bg-grey-600 rounded-md inline-block p-4 m-5">
         {text}
         </div>
        <ChildCard childContent={childContent}/>
     
     </>   
  )
}

export default Card