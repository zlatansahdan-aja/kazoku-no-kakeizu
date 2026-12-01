
const family = {
    ayah: {
        title: "父のプロフィール",
        japanese: "わたしの父です。",
        romaji: "Watashi no chichi desu.",
        meaning: "Ini adalah ayah saya."
    },

    ibu: {
        title: "母のプロフィール",
        japanese: "わたしの母です。",
        romaji: "Watashi no haha desu.",
        meaning: "Ini adalah ibu saya."
    },

    kakak: {
        title: "姉のプロフィール",
        japanese: "わたしの姉です。",
        romaji: "Watashi no ane desu.",
        meaning: "Ini adalah kakak perempuan saya."
    },

    saya: {
        title: "私のプロフィール",
        japanese: "わたしです。",
        romaji: "Watashi desu.",
        meaning: "Ini adalah saya."
    }
};

const cards = document.querySelectorAll(".person");

cards.forEach(function(card) {
    card.addEventListener("click", function() {
        const member = card.dataset.member;
        const profile = family[member];

        document.querySelectorAll(".person").forEach(function(item) {
            item.classList.remove("active");
        });

        card.classList.add("active");

        document.getElementById("profile-title").textContent =
            profile.title;

        document.getElementById("profile-japanese").textContent =
            profile.japanese;

        document.getElementById("profile-romaji").textContent =
            profile.romaji;

        document.getElementById("profile-meaning").textContent =
            profile.meaning;
    });
});
