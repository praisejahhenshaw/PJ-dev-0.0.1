

//============= INJECTIONS ================

function readMoreContent() {
    const readMoreCont = document.getElementById("read-more-content");
    readMoreCont.innerHTML = readMoreText;
}


//============= FUNCTIONS ================

function openReadMore(){
        const extraTexts = document.getElementById("about-txtB");
        extraTexts.style.display="block";
};

function closeReadMore(){
        const extraTexts = document.getElementById("about-txtB");
        extraTexts.style.display="none";
};
