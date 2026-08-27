console.log("About Us page loaded.");

const searchInput = document.getElementById("searchInput");
const books = document.querySelectorAll(".book-item");

searchInput.addEventListener("input", function () {

    const searchValue = searchInput.value.toLowerCase();

    books.forEach(book => {

        const title = book.querySelector("h3").textContent.toLowerCase();

        if (title.includes(searchValue)) {
            book.style.display = "";
        } else {
            book.style.display = "none";
        }

    });

});


const buttons = document.querySelectorAll(".add-cart");

buttons.forEach(button => {

    button.addEventListener("click", () => {
        alert("Book added to cart!");
    });

});