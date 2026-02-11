const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");

noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * window.innerWidth - 100;
    const y = Math.random() * window.innerHeight - 50;

    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});

yesBtn.addEventListener("click", () => {
    document.body.innerHTML = `
        <div style="
            display:flex;
            justify-content:center;
            align-items:center;
            height:100vh;
            flex-direction:column;
            color:white;
            text-align:center;
            font-family:Courier New;
            background:linear-gradient(#ff4d6d,#ff758f);
        ">
            <h1 style="font-size:3rem;">YOU SAID YES!!! 💍💖</h1>
            <p style="font-size:1.5rem;">You just made me the happiest person alive ❤️</p>
        </div>
    `;

    createHearts();
});

function createHearts() {
    for (let i = 0; i < 50; i++) {
        const heart = document.createElement("div");
        heart.innerHTML = "💖";
        heart.style.position = "absolute";
        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.top = Math.random() * window.innerHeight + "px";
        heart.style.fontSize = Math.random() * 30 + 20 + "px";
        document.body.appendChild(heart);
    }
}
