const prompt = require("prompt-sync")();



// declaration
let commands = ["Add Task", "View Task","Delete Task"];
let taskArray = [];

function errorChecker(number){
    if(isNaN(number) || number <= 0){
        throw new Error("Index Number entered is not correct")
    }
    return number;
}
function addTask(){
    let userTask = prompt("Enter the task: ")
    taskArray.push(userTask);
    console.log("Task added! ")
}
function viewTask(){
    for(let i = 0; i < taskArray.length; i++){
        console.log(`${i + 1}. ${taskArray[i]}`)
    }
}
function deleteTask(){
    viewTask();
    let deleteNumber = Number(prompt("Enter the index number: "));
    errorChecker(deleteNumber);
    taskArray.splice(deleteNumber - 1, 1)
    viewTask();

}


function taskPerform(userInput){

    switch (userInput){
        case 1:
            addTask();
            break;
        case 2:
            viewTask();
            break;
        case 3:
            deleteTask()
            break;
        default:
            throw new Error("Command index entered is not correct")

    }
}



// main block
try{
    while(true){
        console.clear()
        console.log("commands: ")
        for(let i =0 ; i < commands.length; i++){
            console.log(`${i + 1}. ${commands[i]}`)
        }
        let userInput = Number(prompt("Enter the required command's index to perform it's action: "));

        taskPerform(errorChecker(userInput));

        let user_choice = prompt("Do you want to proceed \nyes or no?: ")
        if (user_choice.toLowerCase() === "no"){
            break;
        }
    }
}catch(err) {
    console.error(err.toString());
}