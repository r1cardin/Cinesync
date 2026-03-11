
import Input from "./input";
import Button from "./button";  

export default function Register(props){
    return(
    <div className="register">
        <h1 className="title">Register</h1> 
        <Input 
            id="username"
            placeholder="Username"
        />
        <Input 
            id="password"
            placeholder="Password"
        
        />
        <Input 
            id="confirmPassword"
            placeholder="Confirm Password"  
        />
        <Button 
            text="Register"
        />
    </div>
    )
}


