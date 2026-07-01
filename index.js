let input = document.getElementById("input");
let btn = document.getElementById("btn-add");
let text = document.getElementById("list");

btn.addEventListener("click", () => {
    if (input.value == "") {
        return;
    }
    let li = document.createElement("li");
    let del = document.createElement("button");
    let check = document.createElement("input");
    check.type = "checkbox";
    del.innerText = "Delete";
    li.innerText = input.value;

    li.prepend(check);   // Add checkbox inside li
    li.append(del);      // Add button inside li
    text.append(li);     // Add li to the list
    check.addEventListener("change", () => {
        li.remove();
    });
    del.addEventListener("click", () => {
        li.remove();
    });
    input.value = "";
    input.focus();
});