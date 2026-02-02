let task = [];
function addTask() {
    const course = document.getElementById("course"). Value;
    const task = document.getElementById("task"). value;
    const duedate = document.getElementById("dueDate"). value;
    if (!course || !task || !dueDate) {
        alert("Please fill all fields");
        return;
    }
    const newTask = { course, task dueDate };
    tasks.push(newTask);
    displayTask();
}
function displayTask() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    task.forEach((t,index) =>{
        const li = document.getElementById("li");
        li.innerHTML = 
        li.textContent = ${t.course} -${t.task} (Due: ${t.dueDate});    
        <button class ="delete-btn" onclick="deleteTask(${index})">X</button>    
        
        list.appendChild(li);



    });

}
let grades =[];

function addGrade() {
    const course = document.getElementById("gpaCourse").value;
    const credits = parseFloat(document.getElementById("credits").value);
    const grade = parseFloat(document.getElementById("grade").value);
    
    if (!course || !credits || isNaN(grade)){
        alert("Fill all GPA fields");
        return;
    }
    grades.push({credits, grade });
    calculateGPA();
}
function calculateGPA() {
    let totalPoints = 0;
    let totalCredits = 0;

    grades.forEach(g => {
        totalPoints += g.grade * g.credits;
        totalCredits += g.credits;

    });
    const gpa = totalCredits=== 0 ? 0 : (totalPoints / totalCredits);
    document.getElementById("gpa").textContent = gpa.toFixed(2);
}
function loadTask() {
    const saved = localStorage.getItem("task");
    if (saved) {
        task = JSON.parse(saved);
        displayTask();
    }
}
loadTask();

function savedGrades() {
    localStorage.setItem("grades", JSON.stringify(grades));
}

function loadGrades() {
    const saved = localStorage.getItem("grades");
    if (saved) {
        grades = JSON.parse(saved);
        calculateGPA();
    }
}

loadGrades();

grades.push({ credits, grade });
savedGrades();
calculateGPA;