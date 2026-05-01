// 🌙 DARK MODE
function toggleDarkMode() {
    document.body.classList.toggle("dark");
}


// 🟢 OPEN ANALYSIS WINDOW
async function openAnalysis() {
    const product = document.getElementById("productInput").value;
    const users = document.getElementById("targetUsers").value;
    const problem = document.getElementById("customProblem").value;

    try {
        const res = await fetch("http://localhost:5000/analyze", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ product, users, problem })
        });

        const data = await res.json();

        localStorage.setItem("analysisResult", data.result);
        window.open("analysis.html", "_blank");

    } catch (err) {
        alert("Error connecting to AI backend");
        console.error(err);
    }
}


// 🔵 OPEN COMPARISON WINDOW
async function openComparison() {
    const p1 = document.getElementById("product1").value;
    const p2 = document.getElementById("product2").value;

    try {
        const res = await fetch("http://localhost:5000/compare", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ p1, p2 })
        });

        const data = await res.json();

        localStorage.setItem("compareResult", data.result);
        window.open("compare.html", "_blank");

    } catch (err) {
        alert("Error connecting to AI backend");
        console.error(err);
    }
}