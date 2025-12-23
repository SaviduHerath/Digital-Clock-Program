

function updateClock(){
    const now = new Date();
    const hours = now.getHours();
    const meridiem = hours>= 12 ? "PM" : "AM";
    
    const minutes = now.getMinutes().toString().padStart(2,0);
    const second = now.getSeconds().toString().padStart(2,0);
    

    const timeString = `${hours}:${minutes}:${second} ${meridiem}`;
    document.getElementById("clock").textContent = timeString;
}

updateClock();
setInterval(updateClock,1000)


//
    