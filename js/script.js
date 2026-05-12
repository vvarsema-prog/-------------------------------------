let addtask = () => {
    let task = document.getElementById("task").value;

    let li = document.createElement("li");
    let spanfortext = document.createElement("text");
    let spanfordone = document.createElement("done");
    let spanfordelete = document.createElement("del");
    let div = document.createElement("div");

    spanfortext.textContent = task;

    spanfordone.textContent = "√";
    spanfordone.classList.add("done");
    spanfordone.setAttribute("onclick", "done(this)");

    spanfordelete.textContent = "x";
    spanfordelete.classList.add("del");
    spanfordelete.setAttribute("onclick", "del(this)");


    li.appendChild(spanfortext);
    li.classList.add("flex")

    div.appendChild(spanfordone);
    div.appendChild(spanfordelete);

    li.appendChild(div);
    document.getElementById("list").appendChild(li);
    document.getElementById("task").value = "";

    
    const inputVal = document.getElementById("dateInput").value;
const listContainer = document.getElementById("timer");

if (inputVal !== "") {
    
    tasksArray.push(inputVal);

    
    const lastTask = tasksArray[tasksArray.length - 1];

   
    listContainer.style.display = "block";

    
    const li = document.createElement("li");
    li.innerText = lastTask;
    listContainer.appendChild(li);

    
    document.getElementById("dateInput").value = "";
    
    
}
    const tasksArray = [];


    
}



    

let name = window.prompt("შეიყვანე სახელი");

document.getElementById("title").textContent = name;
document.getElementById("add").addEventListener('click',addtask);


let done = (icondone) => {
    
    icondone.parentNode.parentNode.firstChild.style.textDecoration = "line-through";
    
    icondone.style.visibility = "hidden";
}






