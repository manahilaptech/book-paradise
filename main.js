// main.js
document.getElementById('myButton').addEventListener('click', function() {
    alert('Button Clicked!');
});


// Modal Script
const buttons = document.querySelectorAll("[data-target]");
const closeModals = document.querySelectorAll(".close-modal");
const overlay = document.getElementById("overlay");

// Open popup
buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const modal = document.querySelector(btn.dataset.target);
        modal.classList.add("active");
        overlay.classList.add("active");
    });
});

// Close popup with X
closeModals.forEach((btn) => {
    btn.addEventListener("click", () => {
        const modal = btn.closest(".modal");
        modal.classList.remove("active");
        overlay.classList.remove("active");
    });
});

// Close popup by clicking outside
window.onclick = function(event) {
    if (event.target === overlay) {
        const modals = document.querySelectorAll(".modal");
        modals.forEach((modal) => modal.classList.remove("active"));
        overlay.classList.remove("active");
    }
};

// Contact Form Validation
function validate() {
    var name = document.getElementById("name").value;
    var subject = document.getElementById("subject").value;
    var phone = document.getElementById("phone").value;
    var email = document.getElementById("email").value;
    var message = document.getElementById("message").value;
    var error_message = document.getElementById("error_message");

    error_message.style.padding = "10px";

    if (name.length < 3) {
        error_message.innerHTML = "Please Enter a valid Name (Minimum 3 characters)";
        return false;
    }

    if (subject.length < 10) {
        error_message.innerHTML = "Please Enter Correct Subject (Minimum 10 characters)";
        return false;
    }

    if (isNaN(phone) || phone.length !== 10) {
        error_message.innerHTML = "Please Enter a valid Phone Number (10-digit)";
        return false;
    }

    if (message.length <= 140) {
        error_message.innerHTML = "Please enter more than 140 Characters";
        return false;
    }

    if (message.length >= 500) {
        error_message.innerHTML = "Please enter less than 500 Characters";
        return false;
    }

    alert("Form submitted successfully! Thank you for contacting us.");
    return true;
}// Modal Script
const buttons = document.querySelectorAll("[data-target]");
const closeModals = document.querySelectorAll(".close-modal");
const overlay = document.getElementById("overlay");

// Open popup
buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const modal = document.querySelector(btn.dataset.target);
        modal.classList.add("active");
        overlay.classList.add("active");
    });
});

// Close popup with X
closeModals.forEach((btn) => {
    btn.addEventListener("click", () => {
        const modal = btn.closest(".modal");
        modal.classList.remove("active");
        overlay.classList.remove("active");
    });
});

// Close popup by clicking outside
window.onclick = function(event) {
    if (event.target === overlay) {
        const modals = document.querySelectorAll(".modal");
        modals.forEach((modal) => modal.classList.remove("active"));
        overlay.classList.remove("active");
    }
};

// Contact Form Validation
function validate() {
    var name = document.getElementById("name").value;
    var subject = document.getElementById("subject").value;
    var phone = document.getElementById("phone").value;
    var email = document.getElementById("email").value;
    var message = document.getElementById("message").value;
    var error_message = document.getElementById("error_message");

    error_message.style.padding = "10px";

    if (name.length < 3) {
        error_message.innerHTML = "Please Enter a valid Name (Minimum 3 characters)";
        return false;
    }

    if (subject.length < 10) {
        error_message.innerHTML = "Please Enter Correct Subject (Minimum 10 characters)";
        return false;
    }

    if (isNaN(phone) || phone.length !== 10) {
        error_message.innerHTML = "Please Enter a valid Phone Number (10-digit)";
        return false;
    }

    if (message.length <= 140) {
        error_message.innerHTML = "Please enter more than 140 Characters";
        return false;
    }

    if (message.length >= 500) {
        error_message.innerHTML = "Please enter less than 500 Characters";
        return false;
    }

    alert("Form submitted successfully! Thank you for contacting us.");
    return true;
}

function filter() {
    var input = document.getElementById("search");
    var filterValue = input.value.toUpperCase();
    var productList = document.getElementById("product-list");
    var products = productList.getElementsByClassName("col-4");

    for (let i = 0; i < products.length; i++) {
        let h4 = products[i].getElementsByTagName("h4")[0];
        if (h4.innerHTML.toUpperCase().indexOf(filterValue) > -1) {
            products[i].style.display = "";
        } else {
            products[i].style.display = "none";
        }
    }
}

function sortlist() {
    let productList = document.getElementById("product-list");
    let products = Array.from(productList.getElementsByClassName("col-4"));
    let switching = true;

    while (switching) {
        switching = false;
        for (let i = 0; i < products.length - 1; i++) {
            let shouldSwitch = false;
            let priceA = parseFloat(products[i].getElementsByClassName("price")[0].innerHTML);
            let priceB = parseFloat(products[i + 1].getElementsByClassName("price")[0].innerHTML);
            if (priceA > priceB) {
                shouldSwitch = true;
                break;
            }
        }
        if (shouldSwitch) {
            productList.insertBefore(products[i + 1], products[i]);
            switching = true;
        }
    }
}