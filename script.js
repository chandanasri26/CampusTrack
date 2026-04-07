
const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("regEmail").value.trim();
        const password = document.getElementById("regPassword").value;
        const role = document.getElementById("role").value;

        if (role === "student" && !email.endsWith("@mlrit.ac.in")) {
            alert("Students must use campus email");
            return;
        }

        let users = JSON.parse(localStorage.getItem("users")) || [];

        const exists = users.find(u => u.email === email);

        if (exists) {
            alert("User already registered");
            return;
        }

        users.push({ name, email, password, role });

        localStorage.setItem("users", JSON.stringify(users));

        alert("Registration successful");

        window.location.href = "index.html";

    });

}


const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const msg = document.getElementById("msg");

        let users = JSON.parse(localStorage.getItem("users")) || [];

        const user = users.find(
            u => u.email === email && u.password === password
        );

        if (!user) {

            if (msg) {
                msg.textContent = "Invalid email or password";
            }

            return;

        }

        const token = btoa(email + ":" + Date.now());

        localStorage.setItem("token", token);
        localStorage.setItem("role", user.role);
        localStorage.setItem("loggedInUser", email);

        if (user.role === "admin") {
            window.location.href = "admin.html";
        } else {
            window.location.href = "dashboard.html";
        }

    });

}

const role = localStorage.getItem("role");
const roleDisplay = document.getElementById("roleDisplay");

if (role && roleDisplay) {
    roleDisplay.innerText = "Logged in as: " + role;
}


function logout() {

    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    window.location.href = "index.html";

}


const itemForm = document.getElementById("itemForm");

if (itemForm) {

    itemForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const title = document.getElementById("title").value.trim();
        const description = document.getElementById("description").value.trim();
        const date = document.getElementById("date").value;
        const location = document.getElementById("location").value.trim();
        const category = document.getElementById("category").value;
        const tags = document.getElementById("tags").value.trim();
        const status = document.getElementById("status").value;

        const imageInput = document.getElementById("image");

        let imageURL = "";

        if (imageInput.files.length > 0) {
            imageURL = URL.createObjectURL(imageInput.files[0]);
        }

        let items = JSON.parse(localStorage.getItem("items")) || [];

        items.push({
            title,
            description,
            date,
            location,
            category,
            tags,
            status,
            imageURL,
            approved: false
        });

        localStorage.setItem("items", JSON.stringify(items));

        alert("Item Submitted Successfully. Waiting for admin approval.");

        itemForm.reset();

    });

}


function displayItems() {

    const itemsList = document.getElementById("itemsList");

    if (!itemsList) return;

    itemsList.innerHTML = "";

    let items = JSON.parse(localStorage.getItem("items")) || [];

    const searchValue = document.getElementById("searchInput")?.value.toLowerCase() || "";
    const selectedCategory = document.getElementById("filterCategory")?.value || "all";

    items.forEach((item, index) => {

        // SHOW ONLY APPROVED ITEMS
        if (!item.approved) return;

        if (

            (item.title.toLowerCase().includes(searchValue) ||
                item.description.toLowerCase().includes(searchValue) ||
                item.tags.toLowerCase().includes(searchValue))

            &&

            (selectedCategory === "all" || item.category === selectedCategory)

        ) {

            const div = document.createElement("div");

            div.className = "card";

            div.innerHTML = `
    <h3> ${ item.title }</h3 >
<p>${item.description}</p>
<p><b>Date:</b> ${item.date}</p>
<p><b>Location:</b> ${item.location}</p>
<p><b>Category:</b> ${item.category}</p>
<p><b>Tags:</b> ${item.tags}</p>
<p><b>Status:</b> ${item.status}</p>
${ item.imageURL ? `<img src="${item.imageURL}" width="120">` : "" }
`;

            itemsList.appendChild(div);

        }

    });

}

const searchInput = document.getElementById("searchInput");
const filterCategory = document.getElementById("filterCategory");

if (searchInput) {
    searchInput.addEventListener("keyup", displayItems);
}

if (filterCategory) {
    filterCategory.addEventListener("change", displayItems);
}

function deleteItem(index) {

    if (!confirm("Are you sure you want to delete this item?")) return;

    let items = JSON.parse(localStorage.getItem("items")) || [];

    items.splice(index, 1);

    localStorage.setItem("items", JSON.stringify(items));

    location.reload();

}

document.addEventListener("DOMContentLoaded", function () {

    const itemsList = document.getElementById("itemsList");

    if (itemsList) {
        displayItems();
    }

});
