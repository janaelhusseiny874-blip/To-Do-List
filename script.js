let button = document.querySelector("button")

function add() {
    let input = document.querySelector("input").value
    let taskList = document.querySelector(".task-list");

    taskList.innerHTML += `<div class="bg-secondary rounded p-2 w-75 d-flex justify-content-between">
                            <p class="m-0">${input}</p>
                            <input type="checkbox" class="ms-5" onclick="done(this)">
                        </div>`
    document.querySelector("input").value = ""
}
function done(el) {
    el.parentElement.querySelector("p").classList.toggle("line");
}

    button.addEventListener("click", add)