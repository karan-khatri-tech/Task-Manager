// Grow & Shrink Part

document.addEventListener('input',growShrink)

const textarea = document.querySelector('.input-task')
const originalHeight = textarea.offsetHeight;


function growShrink(event) {
    const textArea = event.target;

    textArea.style.height = "auto"; 
    const requiredHeight = textArea.scrollHeight 

    if(originalHeight > requiredHeight){
        textArea.style.height = originalHeight + "px"; 
    }else{
        textArea.style.height = requiredHeight + "px";
    }
}

// ADD TASK PART 

const button = document.querySelectorAll('.add-task')

button.forEach((button) => {
    button.addEventListener('click',addTask);
})

function addTask(event){
   const key = event.target
    const commonBox = key.parentElement
    const containerList = commonBox.querySelector('.container-list')
    const oldTask = containerList.firstElementChild || document.createElement('textarea')
    const newTask = document.createElement('textarea')
    if(oldTask.attributes.length){
        for(const attr of oldTask.attributes){
            newTask.setAttribute(attr.name, attr.value)
        }
    }else{
        newTask.setAttribute('type', 'text')
        newTask.setAttribute('class', 'input-task ' + commonBox.classList[1].toLowerCase() + '-input')
        newTask.setAttribute('draggable', 'true')
    }
    containerList.appendChild(newTask)
}

// Make DRAG/DROP

document.addEventListener("dragstart",dragEventOccur)
document.addEventListener("dragend",dragEndOccur)

let key1 = null;
let columns = document.querySelectorAll(".common-box");

function getTaskClass(containerList){
    if(containerList.classList.contains('todo-list')){
        return 'todo-input'
    }
    if(containerList.classList.contains('process-list')){
        return 'process-input'
    }
    return 'completed-input'
}

function getDragAfterElement(containerList, y){
    const draggableElements = [...containerList.querySelectorAll('.input-task:not(.dragging)')]

    return draggableElements.reduce((closest, child) => {
        const box = child.getBoundingClientRect()
        const offset = y - box.top - box.height / 2

        if(offset < 0 && offset > closest.offset){
            return { offset: offset, element: child }
        } else {
            return closest
        }
    }, { offset: Number.NEGATIVE_INFINITY, element: null }).element
}

function dragEventOccur(dragEvent) {
    if(dragEvent.target.classList.contains("input-task")){
        key1 = dragEvent.target;
        dragEvent.target.classList.add("dragging")
    }
}

function dragEndOccur(dragEnd){
    if(dragEnd.target.classList.contains("input-task")){
        dragEnd.target.classList.remove("dragging")
        key1 = null;
    }
}

columns.forEach((col)=>{
    col.addEventListener("dragover" , (e)=>{
        e.preventDefault()
        col.classList.add("drag-over")

        if(key1){
            const containerList = col.querySelector('.container-list')
            const afterElement = getDragAfterElement(containerList, e.clientY)

            if(afterElement == null){
                containerList.appendChild(key1)
            }else{
                containerList.insertBefore(key1, afterElement)
            }
        }
    })

      col.addEventListener("dragleave" , (e)=>{
        col.classList.remove("drag-over")
    })
    col.addEventListener("drop" , (e)=>{
        col.classList.remove("drag-over");

        if(key1){
           key1.className = 'input-task ' + getTaskClass(col.querySelector('.container-list'))
        }
    })
})



