/*
 * TO DO APP
 * 
 * by lumipate
 * start date: 3 feb 2026
 * end date  : 
 * 
*/

/*
FUTURE FEATURES 🞎 ❌
- complex tasks 📝 🗎 🖹 
- edit tasks ✎ 🖉
- later add pomodoro timer ☕⛾

*/


/* 
Mini-projeto:
To-Do List (Versão 1.0 - Sem persistência):
- Crie um novo respositório com o nome to-do-list;
- No final, hospede esse repositório no github pages;
- Crie a estrutura HTML e CSS (sempre semânticos) da sua to-do-list (Exemplos no mercado:
Trello, Clickup, Jira)
- Adicionar itens à lista visualmente (Os itens seriam novas tarefas que o utilizador possa criar),
- Risque os itens completados (pode utilizar classe CSS),
- Permita que o utilizador apague itens da lista.
*/

// console.clear();

// REQUIREMENTS AND IMPORTS

// import fs from "node:fs";

// import promptSync from "prompt-sync";
// const prompt = promptSync({ sigint: true });


// CONSTANTS
const taskList = [];



//some cleanup
const form = document.querySelector('form');

// form.addEventListener('submit', function (action)) {
//     action.preventDefault();
// }

form.addEventListener('submit', action => action.preventDefault());


// CONSTANTS 
const add_task_button = document.querySelector('#add-task-button');
const activeTaskList = document.querySelector('#active-task-list');
const activeTask = document.querySelector('li');

// EVENT LISTENERS
add_task_button.addEventListener('click', () => addTask());
// activeTaskList.addEventListener('mouseover', () => hoverActiveTask());



// TESTS
console.log('== Starting Mini To Do ==')
const testString = document.createTextNode('test string');
// add_task_button.addEventListener('click', () => console.log('button clicked'));

// PREPARING NEW TASK

function drawNewTask(){
    const taskCard = document.querySelector("#active");
    cont.innerHTML = `<h1>TO DO LIST</h1>
    <h2>Welcome back ${userName}<br>`;
}

// CRUD

function isValidTask(newTaskObject){
    const minLength = 3;
    const maxLength = 32;
    const valid = (newTaskObject.data.length <= maxLength) && (newTaskObject.data.length >= minLength); 
    !valid && alert('task name must be between 3 and 32 characters')
    !valid && console.log('error adding new task')
    return valid;    
}

function addTask() {
    const taskInput = document.getElementById('task-name-input');
    const taskInText = taskInput.value;
    const newLi = document.createElement('li');
    const newTaskObj = document.createTextNode(taskInText);
    const validInput = isValidTask(newTaskObj);

    console.log(`
> addTask initiated:
taskInput:      ${taskInput}
taskInText:     ${taskInText}
newTaskObj:     ${newTaskObj}
newTaskData:    ${newTaskObj.data}
valid input:    ${validInput}
`)

    if (validInput) {
        newLi.appendChild(newTaskObj);
        activeTaskList.appendChild(newLi);
        form.reset();
        console.log('>> task added successfully')
    }

    


}


function removeTask(idLabel) {

}

// function hoverActiveTask(){
//     const prevStyle = activeTask.style;
//     activeTask.style.color = 'var(--important)';
//     activeTask.style.fontWeight = '900';

// }

// mark done just moves it between lists
// function markTaskDone() {
//    activeTask.style =   


// }

// function addTask(){
//
// }


/*

function paintBgRed(id) {
    const element=document.querySelector(`#${id}`)
    element.innerText = 'clicked!';
    element.style.backgroundColor='red';
}

function onEnter(id) {
    const element = document.querySelector(`#${id}`)
    element.innerText = 'hovered?'
}


function onExit(id) {
    const element = document.querySelector(`#${id}`)
    element.innerText = 'interaja... de novo'
    element.style.backgroundColor='green'
}

const area2 = document.querySelector('#area2');

area2.addEventListener('click', () => paintBgRed('area2'));
area2.addEventListener('mouseenter', () => onEnter('area2'));
area2.addEventListener('mouseout', () => onExit());

*/
