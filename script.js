// Book Now Button Function
function bookNow() {
    alert("Welcome to AK HOTEL!\nYour table booking request has been received.");
}

// Smooth Scroll Effect
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});