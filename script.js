const tableBody = document.getElementById("studentTableBody");

function displayStudents(){
    tableBody.innerHTML = "";

    students.forEach(function(student, index) {
        let total = student.midterm + student.final;

        let grade = calculateGrade(total);

        const row = document.createElement("tr");

        const idCell = document.createElement("td");

        idCell.textContent = student.id;
        row.appendChild(idCell);

        const nameCell = document.createElement("td");
        nameCell.textContent = student.name;
        row.appendChild(nameCell);

        const midtermCell = createScoreCell(
            student.midterm,
            index,
            "midterm"
        );
        row.appendChild(midtermCell);

        const finalCell = createScoreCell(
            student.final,
            index,
            "final"
        );
        row.appendChild(finalCell);

        const totalCell = document.createElement("td");
        totalCell.textContent = total;
        row.appendChild(totalCell);

        const gradeCell = document.createElement("td");
        gradeCell.textContent = grade;
        row.appendChild(gradeCell);

        tableBody.appendChild(row);
    });
}

function createScoreCell(score, studentIndex, scoreType) {

    const cell = document.createElement("td");
    cell.textContent = score;
    cell.classList.add("editable-score");

    cell.addEventListener("click", function(){

        editScore(
            cell,
            studentIndex,
            scoreType
        );
    });

    return cell;
}

function editScore(cell, studentIndex, scoreType) {
    if(cell.querySelector("input")){
        return;
    }

    const currentScore = students[studentIndex][scoreType];

    const input = document.createElement("input");
    input.type = "number";
    input.min = "0";
    input.max = "50";
    input.value = currentScore;
    input.classList.add("score-input");

    cell.innerHTML = "";

    cell.appendChild(input);

    input.focus();
    input.select();


    input.addEventListener("keydown", function(event){

        if (event.key === "Enter"){
            saveScore(
                input,
                studentIndex,
                scoreType
            );
        }

        else if (event.key === "Escape"){

            cancleEdit(
                cell,
                currentScore
            );
        }
    });
}

function saveScore(input, studentIndex, scoreType){
    const newScore = Number(input.value);

    if (
        input.value === "" ||
        newScore < 0 ||
        newScore > 50
    ) {
        alert("Score must be between 0 and 50.");
        return;
    }

    students[studentIndex][scoreType] = newScore;

    displayStudents();
}

function cancleEdit(cell, previousScore){
    cell.textContent = previousScore;
    cell.classList.add("editable-score");
}

function calculateGrade(total){
    if(total >= 80){
        return "A";
    }

    else if(total >= 70){
        return "B";
    }

    else if(total >= 60){
        return "C";
    }

    else if(total >= 500){
        return "D";
    }

    else {
        return "F";
    }
}

displayStudents();