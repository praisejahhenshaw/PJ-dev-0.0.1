
//=============== HTML ====================

const logoCont = `
        <a href="index.html" id="navlogo">
            <img src="ASSETS/PJdev-logo.png" alt="PJ" id="logo"/>
            <p id="logoname"><span class="pj">PJ </span>dev</p>
        </a>`

const sectionNavBtnA = `
        <nav id="nav-button-contA">
            <a  href="index.html" class="navbtnA">Home</a>
            <a  href="about.html" class="navbtnA">About</a>
            <a  href="expertise.html" class="navbtnA">Expertise</a>
            <a  href="projects.html" class="navbtnA">Projects</a>
            <a  href="Services.html" class="navbtnA">Services</a>
        </nav>`

const sectionNavBtnB = `
        <nav id="nav-button-contB">
            <a  href="contact.html" class="navbtnB">contact</a>
            <a  href="more.html" class="navbtnB">More</a>
        </nav>`
        
//============== INJECTIONS ================

function headerAndNav() {
    const header = document.getElementById("header-cont");
    header.innerHTML = logoCont;

    header.innerHTML += sectionNavBtnA;
    
    header.innerHTML += sectionNavBtnB;
}
