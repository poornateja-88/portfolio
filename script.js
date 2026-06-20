const words = [
    "Full Stack Developer",
    "AI Enthusiast",
    "Problem Solver"
];

let i = 0;

setInterval(() => {
    document.getElementById("typing").innerHTML = words[i];
    i = (i + 1) % words.length;
}, 2000);

function toggleMenu() {
    document.getElementById("mobile-menu")
    .classList.toggle("active");
}