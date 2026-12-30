import { useState } from "react"
const LoginPage = () => {

    const [count,setCount] = useState(2);

    const handleClick = () => {
        setCount(count+1);
    };
    const handleDecrease = () => {
        setCount((prev)=> prev - 1);
    };

  return (
    <>
    <div>Count: {count}</div>
    <div className="flex gap-10">
        <button className="bg-primary" onClick={handleClick}>+</button>
        <button className="bg-primary" onClick={handleDecrease}>-</button>
    </div>
    </>
  )
}

export default LoginPage