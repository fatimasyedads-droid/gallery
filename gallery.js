let clue = prompt("I wake the car without driving it — what am I?");

if (clue == "Ignition") {
    alert("Welcome to the Gallery");
} else {
    alert("Error:Huh You lost-Oops");
    document.body.innerHTML = "<h1 style='text-align:center;margin-top:200px;'>Access Denied</h1>";
}

