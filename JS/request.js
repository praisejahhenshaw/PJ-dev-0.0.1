
function goback(){
    window.history.back();
};

const servType = window.localStorage.getItem("service");
const selected = document.getElementById('service-req');
document.getElementById("service-req").innerHTML = servType;
document.getElementById("service-hidden").value = servType || "";


