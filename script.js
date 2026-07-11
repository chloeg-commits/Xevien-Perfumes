// Greeting Message

let greeting = document.getElementById("greeting");

if(greeting){

let hour = new Date().getHours();

if(hour < 12){

greeting.innerHTML = "Good Morning! Welcome to Xevien Perfumes.";

}

else if(hour < 18){

greeting.innerHTML = "Good Afternoon! Welcome to Xevien Perfumes.";

}

else{

greeting.innerHTML = "Good Evening! Welcome to Xevien Perfumes.";

}

}

// Contact Form Validation

let form = document.getElementById("contactForm");

if(form){

form.addEventListener("submit", function(event){

event.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let message = document.getElementById("message").value;

let output = document.getElementById("formMessage");

if(name === "" || email === "" || message === ""){

output.innerHTML = "Please fill in all fields.";

}

else{

output.innerHTML = "Your message has been sent successfully!";

form.reset();

}

});

}