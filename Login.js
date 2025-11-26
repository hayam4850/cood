const loginForm = document.getElementById('loginForm');
const title = document.getElementById('loginTitle');
const box = document.getElementById('box');

title.onclick = () => {
    loginForm.classList.add('active');
    title.classList.add('top');
    box.classList.add('active');
};

function loginUser(){
    let fields = ["username", "email", "password"];
    let valid = true;

    fields.forEach(id => {
        let input = document.getElementById(id);
        if(input.value.trim() === ""){
            input.classList.add('error');
            valid = false;
        } else {
            input.classList.remove('error');
        }
    });

    if(valid){
        window.location.href = "2.html";
    }
}

box.addEventListener("mousemove", () =>{
    if (!loginForm.classList.contains("active")){
        box.classList.remove("active");
        title.classList.remove("top");
    }
});

