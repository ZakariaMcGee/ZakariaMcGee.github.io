const projects = [
    { title: "LAB Project Samples", desc: "Screenshot of LAB10", img: "images/project1.jpg" },
    { title: "LAB Project Samples", desc: "Screenshot of LAB10", img: "images/project2.jpg" },
    { title: "LAB Project Samples", desc: "Screenshot of LAB11", img: "images/project3.jpg" }
];

function showProjects() {
    const container = document.getElementById("project-list");
    for (let i = 0; i < projects.length; i++) {
        const p = projects[i];
        const div = document.createElement("div");
        div.innerHTML = "<img src='" + p.img + "' alt='Screenshot of " + p.title + "'><h3>" + p.title + "</h3><p>" + p.desc + "</p>";
        container.appendChild(div);
    }
}

function toggleTheme() {
    document.body.classList.toggle("dark-theme");
    if (document.body.classList.contains("dark-theme")) {
        localStorage.setItem("theme", "dark");
        document.getElementById("theme-toggle").textContent = "Light";
    } else {
        localStorage.setItem("theme", "light");
        document.getElementById("theme-toggle").textContent = "Dark";
    }
}

document.addEventListener("DOMContentLoaded", function() {
    showProjects();

    const btn = document.getElementById("menu-btn");
    const menu = document.getElementById("nav-menu");
    btn.addEventListener("click", function() {
        menu.classList.toggle("active");
    });

    const themeBtn = document.getElementById("theme-toggle");
    themeBtn.addEventListener("click", toggleTheme);
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-theme");
        themeBtn.textContent = "Light";
    }

    const form = document.getElementById("my-form");
    const feedback = document.getElementById("feedback");
    form.addEventListener("submit", function(e) {
        e.preventDefault();
        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let msg = document.getElementById("message").value;
        if (name === "" || email === "" || msg === "") {
            feedback.textContent = "Please fill out all fields.";
            feedback.style.color = "red";
        } else {
            feedback.textContent = "Message Sent!";
            feedback.style.color = "green";
        }
    });
});