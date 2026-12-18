const favoriteCards = [...document.querySelectorAll(".favorite-card")];
const likeButtons = [...document.querySelectorAll(".like-button")];
const likeCount = document.querySelector("#like-count");
const surpriseButton = document.querySelector("#surprise-button");
const recommendation = document.querySelector("#recommendation");

function updateLikeCount() {
    const count = likeButtons.filter((button) => button.getAttribute("aria-pressed") === "true").length;
    likeCount.textContent = count;
}

function showHeartBurst(button) {
    const bounds = button.getBoundingClientRect();
    const symbols = ["♥", "♡", "✦", "♥", "♡"];

    symbols.forEach((symbol, index) => {
        const particle = document.createElement("span");
        particle.className = "heart-particle";
        particle.setAttribute("aria-hidden", "true");
        particle.textContent = symbol;
        particle.style.left = `${bounds.left + bounds.width / 2}px`;
        particle.style.top = `${bounds.top + bounds.height / 2}px`;
        particle.style.setProperty("--drift", `${(index - 2) * 18}px`);
        particle.style.setProperty("--size", `${0.8 + (index % 3) * 0.2}rem`);
        document.body.append(particle);
        particle.addEventListener("animationend", () => particle.remove(), { once: true });
    });
}

likeButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const isLiked = button.getAttribute("aria-pressed") === "true";
        button.setAttribute("aria-pressed", String(!isLiked));
        button.querySelector(".like-label").textContent = isLiked ? "すき！" : "すき！した";
        updateLikeCount();

        if (!isLiked) {
            showHeartBurst(button);
        }
    });
});

surpriseButton.addEventListener("click", () => {
    const currentRecommendation = favoriteCards.find((card) => card.classList.contains("is-recommended"));
    const choices = favoriteCards.filter((card) => card !== currentRecommendation);
    const selectedCard = choices[Math.floor(Math.random() * choices.length)] ?? favoriteCards[0];
    const title = selectedCard.querySelector(".card-title").textContent;
    const description = selectedCard.querySelector(".card-text").textContent;

    favoriteCards.forEach((card) => card.classList.remove("is-recommended"));
    selectedCard.classList.add("is-recommended");
    recommendation.textContent = `今日のおすすめは「${title}」！ ${description}`;
    recommendation.hidden = false;
});
