let btn = document.getElementById("btn");
let input = document.getElementById("input");
let List = document.getElementById("List");

btn.addEventListener("click", () => {
  let inputValue = input.value;

  if (inputValue === "") {
    alert("Please write your task");
  } else {
    let li = document.createElement("li");
    li.innerText = inputValue;
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.style.background = "red";
    deleteBtn.style.color = "white";
    deleteBtn.style.padding = "10px";
    deleteBtn.style.borderRadius = "10px";
    deleteBtn.style.marginLeft = "20px";
    deleteBtn.style.marginTop = "10px";
    deleteBtn.addEventListener("click", () => {
      li.remove();
    });
    List.appendChild(li);
    List.appendChild(deleteBtn);
    input.value = "";
    List.style.padding = "20px";
    List.style.background = "green";
  }
});
