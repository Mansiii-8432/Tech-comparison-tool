// Predefined tech stack data
const techData = {
    react: {
        name: "React",
        pros: ["Easy to learn", "Fast rendering", "Large community support"],
        cons: ["Needs extra libraries", "SEO needs configuration"],
        bestFor: "small to medium frontend projects"
    },
    angular: {
        name: "Angular",
        pros: ["Complete framework", "Structured codebase", "Enterprise ready"],
        cons: ["Steep learning curve", "Heavy framework"],
        bestFor: "large enterprise applications"
    },
    node: {
        name: "Node.js",
        pros: ["Fast performance", "Same language frontend & backend", "Scalable"],
        cons: ["Callback complexity", "Not ideal for CPU intensive tasks"],
        bestFor: "real-time applications"
    },
    django: {
        name: "Django",
        pros: ["Secure by default", "Rapid development", "Built-in admin panel"],
        cons: ["Monolithic structure", "Less flexible"],
        bestFor: "secure backend systems"
    },
    spring: {
        name: "Spring Boot",
        pros: ["Highly scalable", "Enterprise grade security", "Strong ecosystem"],
        cons: ["Complex configuration", "Verbose code"],
        bestFor: "enterprise backend applications"
    }
};

// Wait for DOM load
document.addEventListener("DOMContentLoaded", () => {
    const compareBtn = document.getElementById("compareBtn");
    compareBtn.addEventListener("click", compareTech);
});

function compareTech() {
    const t1 = document.getElementById("tech1").value;
    const t2 = document.getElementById("tech2").value;

    if (!t1 || !t2 || t1 === t2) {
        alert("Please select two different technologies");
        return;
    }

    const tech1 = techData[t1];
    const tech2 = techData[t2];

    const resultSection = document.getElementById("result");
    const finalSection = document.getElementById("finalResult");
    resultSection.classList.add("hidden");
    finalSection.classList.add("hidden");

    document.getElementById("card1").innerHTML = generateCard(tech1);
    document.getElementById("card2").innerHTML = generateCard(tech2);

    finalSection.innerHTML = `<strong>Final Recommendation:</strong><br>
        ${tech1.name} is suitable for ${tech1.bestFor}.<br>
        ${tech2.name} is suitable for ${tech2.bestFor}.`;

    setTimeout(() => {
        resultSection.classList.remove("hidden");
        finalSection.classList.remove("hidden");
    }, 120);
}

function generateCard(tech) {
    return `
        <h2>${tech.name}</h2>
        <h3>Pros</h3>
        <p>${tech.pros.join(", ")}</p>
        <h3>Cons</h3>
        <p>${tech.cons.join(", ")}</p>
    `;
}
