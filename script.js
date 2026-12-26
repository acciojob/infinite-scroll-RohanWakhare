//your code here!
const list = document.querySelector("ul");

let count = 0;

function addItems(number) {
    for (let i = 0; i < number; i++) {
        count++;

        const li = document.createElement("li");
        li.textContent = `Item ${count}`;

        list.appendChild(li);
    }
}

// Add 10 items initially
addItems(10);

// Add 2 items when scrolling reaches the bottom
window.addEventListener("scroll", function () {
    if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5
    ) {
        addItems(2);
    }
});
