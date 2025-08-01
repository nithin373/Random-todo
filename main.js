function login(){
    // store the username
    const username = usernameInput.value
    console.log(username);

   // store data permanently
   localStorage.setItem("username",username) 
    // redirect to dashboard
    window.location = "dashboard.html"
     
}