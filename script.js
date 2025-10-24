const input=document.getElementById("todo_item");
const tasks=document.getElementById("tasks")
const soundEffect = new Audio('strike.mp3');
const soundEffect2 = new Audio('add.mp3');
let list1=[]
function addTask(){
    if(input.value===''){
        window.alert("Please enter a task");
    }
    else{
        const li1=document.createElement("li");
        li1.innerHTML=input.value;
        li1.style="flex: 1 1 20%;margin-left: 80px;padding:5px"
        document.getElementById('tasks').appendChild(li1);
        soundEffect2.play();
        li1.onclick=function delTask(task1){
                        li1.style="text-decoration:line-through;margin-left: 80px;padding:5px";
                        soundEffect.play();
                        document.getElementById('tasks').deleteChild(task1);
                        
        
      }
    }
}    

