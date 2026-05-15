const roleSelect = document.getElementById("roleSelect");
const studentQuestions = document.getElementById("studentQuestions");
const lecturerQuestions = document.getElementById("lecturerQuestions");
const form = document.getElementById("surveyForm");
const message = document.getElementById("message");
roleSelect.addEventListener("change",function(){
    const role = roleSelect.value;
    if (role=== "student"){
        studentQuestions.style.display = "block";
        lecturerQuestions.style.display="none";
    }
else if (role==="lecturer"){
    lecturerQuestions.style.display="block";
    studentQuestions.style.display="none";
}
else {
    studentQuestions.style.display="none";
    lecturerQuestions.style.display="none";
}
});
form.addEventListener("submit",function(e){
    e.preventDefault();
    message.textContent=
    "Thank you for submitting your anonymous feedback.";
    form.reset();
    studentQuestions.style.display="none";
    lecturerQuestions.style.display="none";
});
