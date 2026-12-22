import { useState } from "react";

const Login =()=> {
    const [userName,setUsername] =useState("");
    const [password,setpassword] = useState("");
    const handleSubmit =(e) => {
        e.preventDefault();
        const LogininDataPacket ={
            userName:userName,
            password :password,
        };
        console.log("Login Successfully", LogininDataPacket);
        
    };

  return (

    <>
    
      <form onSubmit={handleSubmit}>

        <input type="text" name="username" value={userName} placeholder="Enter your name"  className="border"  onChange={(e)=> setUsername(e.target.value)} />

        <input type="password" name="password" value={password}  placeholder="Enter Password" className="border" onChange={(e)=> setpassword(e.target.value)} />

        <button type="submit">login</button>
        </form>
        </>
)
     }

export default Login;