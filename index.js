const prompt = require("prompt-sync")();
let userArray = [];

function listArray (arr){
    let count = 0;
    for(let i =0; i<  arr.length; i++){
        console.log(`${++count}. ${arr[i]}`)
    }
}


let functionArray = ["Add task","View task","Delete task"]

let game_on = true;
try{

    while(true){
        console.log("commands:")
        listArray(functionArray);
        let userInput = Number(prompt("Enter command: "))

        switch (userInput) {
            case 1:
                let addTask = prompt("Enter task: ")
                userArray.push(addTask);
                break;
            case 2:
                listArray(userArray);
                break;
            case 3:
                console.log("Existing list: ")
                listArray(userArray);
                let deleteTask = Number(prompt("Enter index number to delete the following task: "));
                userArray[--deleteTask] = ""
                console.log("Updated list: ")
                listArray(userArray);
                break;
        }
        let ans = prompt("Do you wish to continue if yes click 1 if no click 0: ")

        if (ans === 0){
            break;
        }

        console.log("\n".repeat(100))

    }



}catch(err){
    console.error(err.toString());
}
1