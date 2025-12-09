emp1 = "12345678" 
emp_1 = "teste"

function redirecionar(){
    let user = document.getElementById("user").value
    let password = String(document.getElementById("password").value)
    let res = document.getElementById("res")

    if (user!== emp_1 || password !== emp1){
        res.textContent = "O usuário ou a senha estão incorretos"
        res.style.color = "red"
    }

    else{
        window.location = "fill.html"
    }
}