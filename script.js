const new_student = document.getElementById("new_student");
const full_names = document.getElementById("full_names")
const Class = document.getElementById("class");
const combination = document.getElementById("combination");
const save = document.getElementById("save");
const cancel = document.getElementById("cancel");
const cover = document.getElementById("cover");
const form = document.querySelector("form");
const table = document.getElementById("table");
const heading = document.getElementById("heading");

new_student.addEventListener('click', function (){
    cover.style.visibility = "visible";
    form.style.visibility = "visible";
})

cancel.addEventListener('click', function (){
    form.style.visibility = "hidden";
    cover.style.visibility = "hidden";
    form.reset();
})

form.addEventListener('submit', (e) =>{
    e.preventDefault();
});
save.addEventListener('click', function (){

    
    const capture_full_names = full_names.value;
    const capture_class = Class.value;
    const capture_comb = combination.value;

    const tr = document.createElement("tr");
    table.append(tr);
    tr.classList.add("row")

    const td_one = document.createElement("td");
    tr.append(td_one);
    td_one.classList.add("table_detail")

    const td_two = document.createElement("td");
    tr.append(td_two);
    td_two.classList.add("table_detail")
    
    const td_three = document.createElement("td");
    tr.append(td_three);
    td_three.classList.add("table_detail")

    td_one.innerText = capture_full_names;
    td_two.innerText = capture_class;
    td_three.innerText = capture_comb;

    form.reset();
    form.style.visibility = "hidden";
    cover.style.visibility = "hidden";

    heading.style.borderRadius = "10px 10px 0px 0px";

});