// 🌙 Dark Mode Toggle
const toggleBtn = document.createElement("button");
toggleBtn.innerText = "🌙 Dark Mode";
toggleBtn.style.margin = "10px";
document.body.prepend(toggleBtn);

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});


// 📩 Contact Form Message
document.addEventListener("DOMContentLoaded", function () {
    let form = document.getElementById("contactForm");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();
            document.getElementById("msg").innerText = "Message sent successfully!";
        });
    }
});


// 🔍 Simple Search Filter (for sections)
function searchPlace() {
    let input = document.getElementById("search").value.toLowerCase();
    let sections = document.querySelectorAll("section");

    sections.forEach(sec => {
        if (sec.innerText.toLowerCase().includes(input)) {
            sec.style.display = "block";
        } else {
            sec.style.display = "none";
        }
    });
}


// 🎯 Smooth Scroll Effect
document.querySelectorAll("a").forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        if (this.hash !== "") {
            e.preventDefault();
            const target = document.querySelector(this.hash);
            if (target) {
                target.scrollIntoView({ behavior: "smooth" });
            }
        }
    });
});


// ✨ Fade-in Animation on Scroll
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});

document.querySelectorAll("section").forEach(sec => {
    sec.classList.add("hidden");
    observer.observe(sec);
});