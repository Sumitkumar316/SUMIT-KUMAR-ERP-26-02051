// Dynamically loads student skills from student.json when hosted on GitHub Pages
fetch("student.json")
    .then(response => response.json())
    .then(data => {
        const skillsList = document.getElementById("skills-list");
        if (skillsList && Array.isArray(data.skills)) {
            skillsList.innerHTML = "";
            data.skills.forEach(skill => {
                const li = document.createElement("li");
                li.textContent = skill;
                skillsList.appendChild(li);
            });
        }
    })
    .catch(() => {
        // Keeps default HTML skills if opened locally without a server
    });
