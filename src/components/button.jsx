export default function Button(props){
    return(
         <button className="button" onClick={register}>{props.text}
         
         </button>  
    )

}

function register(){
    const username = document.getElementById("username").value
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    
    if (username.length === 0){
        alert("Username cannot be empty!")
        
    } else if(username.length < 6){
        alert("Username lenght mus be at least 6 characters!")
    }
    if (confirmPassword !==password){
        alert("Password do not match!")
    }

    if (username === "" || password === "" || confirmPassword === ""){
        alert("Please fill in all fields!");
    }
}