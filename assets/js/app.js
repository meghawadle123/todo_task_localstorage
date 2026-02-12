
let todoarr;
if(localStorage.getItem("todoarr")){
	todoarr=JSON.parse(localStorage.getItem("todoarr"))
}else{
	todoarr=[]
}

let todoform=document.getElementById("todoform");
let todoitemcontrol=document.getElementById("todoitem");
let addbtn=document.getElementById("addbtn");
let updatebtn=document.getElementById("updatebtn");

function snackbar(msg,iconvalue){
Swal.fire({
title:msg,
timer:3000,
icon:iconvalue
})
}

function creatlist(arr){
let result=`<ul class="list-group">`
arr.forEach((ele)=>{
	result+=`<li id="${ele.todoId}" class="list-group-item d-flex justify-content-between align-items-center">
							<strong>${ele.todoItem}</strong>
							<div>
								<i onclick="onedit(this)" class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
								<i onclick="onremove(this)" class="fa-solid fa-trash fa-2x text-danger"></i>
							</div>
						</li>`
});
let todocontainer=document.getElementById("todocontainer");
todocontainer.innerHTML=result;
}
creatlist(todoarr);

function todosubmithandler(ele){
ele.preventDefault();
let todoObj={
	todoItem:todoitemcontrol.value,
	todoId:Date.now().toString()
}
todoform.reset();
todoarr.push(todoObj);

localStorage.setItem("todoarr",JSON.stringify(todoarr));
let li=document.createElement("li");
li.className=`list-group-item d-flex justify-content-between align-items-center`;
li.id=todoObj.todoId;
li.innerHTML=`<strong>${todoObj.todoItem}</strong>
							<div>
								<i onclick="onedit(this)" class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
								<i onclick="onremove(this)" class="fa-solid fa-trash fa-2x text-danger"></i>
							</div>`
let ul=document.querySelector("#todocontainer ul");
ul.append(li);
snackbar(`the new todo item ${todoObj.todoItem} added succesfully`, "success");
}

todoform.addEventListener("submit",todosubmithandler);

function onremove(ele){
let remove_id=ele.closest("li").id;
let getConfirm=confirm(`are u wanrt remove ${remove_id}`);
if(getConfirm){
	let getindex=todoarr.findIndex((t)=>t.todoId===remove_id);
	//let removedObj=todoarr[getindex]; 
	todoarr.splice(getindex,1);
}
localStorage.setItem("todoarr",JSON.stringify(todoarr));
ele.closest("li").remove();
//snackbar(`The todo item ${removedObj.todoItem} removed succesfully`, "error");
}

let edit_id
function onedit(ele){
	 edit_id=ele.closest("li").id;
	 localStorage.setItem("edit_id",edit_id)
	let edit_obj=todoarr.find(t=>t.todoId===edit_id);
	//localStorage.setItem("todoarr",JSON.stringify(todoarr))
    todoitemcontrol.value=edit_obj.todoItem;
	updatebtn.classList.remove("d-none");
	addbtn.classList.add("d-none");

}

function ontodoupdate(){
let update_id=localStorage.getItem("edit_id");
localStorage.removeItem("edit_id");
let update_obj={
	todoId:update_id,
	todoItem:todoitemcontrol.value
}
todoform.reset();
let getindex=todoarr.findIndex(t=>t.todoId===update_id);
todoarr[getindex]=update_obj;
updatebtn.classList.add("d-none");
addbtn.classList.remove("d-none");
let li=document.getElementById(update_id).firstElementChild;
li.innerText=update_obj.todoItem;
}
updatebtn.addEventListener("click",ontodoupdate);