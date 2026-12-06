
//============= CARDS ================
function Cards(name,imageSrc,link,details,active){
    const cardOpenA =`<div class="Projects-card"><img class="Projects-card-img" src="`
    const cardOpenB =`" alt="" /><div class="Projects-card-cont"><a href="`
    const cardOpenYes =`" class="Projects-card-link">Visit</a><div class="Projects-card-nameA">`
    const cardOpenD =`</div>`
    const cardOpenE = `</div><div`
    const cardOpenF = ` class="cards-details">`
    const cardClose = `</div></div>`
    
    const cardOpenNo = `" class="Projects-card-link" onclick="event.preventDefault()">Visit</a><div class="Projects-card-nameA">`
    
    const CARDYes = cardOpenA+imageSrc+cardOpenB+link+cardOpenYes+name+cardOpenD+cardOpenE+cardOpenF+details+cardClose;
    const CARDNo = cardOpenA+imageSrc+cardOpenB+link+cardOpenNo+name+cardOpenD+cardOpenE+cardOpenF+details+cardClose;
    if (active === "yes") {
        document.getElementById("Projects-card-contB").innerHTML+=CARDYes;
    }
    else{
    document.getElementById("Projects-card-contB").innerHTML+=CARDNo;

    }
};

function EmptyCards(){
    const cardOpenA =`<div class="Projects-card">`
    const noPost = `<h3 id=no-post-cards>No post yet</h3>`
    const cardOpenB =`<div class="Projects-card-details">`
    const cardOpenC =`<div class="Projects-card-nameA">`
    const cardOpenD =`</div>`
    const cardOpenE = `</div>`
    const cardClose = `</div>`
    const CARD = cardOpenA+cardOpenB+cardOpenC+noPost+cardOpenD+cardOpenE+cardClose;
    document.getElementById("Projects-card-contB").innerHTML+=CARD;
};


//============ RECENT conntainer
function recentsCards(){
    const recentCont = `
            <h4 id="projects-type">My <span class="Buttons-clicked">Recent</span> Projects</h4>
                
                <div id="Projects-card-contA">
                    
                    <div id="Projects-card-contB"></div>
                    
                </div>
                
            </section>`
            
document.getElementById("project-projects-cont").innerHTML=recentCont;

Cards("Trip verse","ASSETS/tripverse.png","upcoming","Explore new horizons");
Cards("Shadow King","ASSETS/shadowking.png","upcoming","A story worth reading");
Cards("Style Vibe","ASSETS/stylevibe.png","upcoming","Modern fashion store");
Cards("Mind Hub","ASSETS/mindhub.png","upcoming","Ideas worth reading");
EmptyCards();
EmptyCards();
EmptyCards();
};


//============ WEBSITES conntainer
function websitesCards(){
    const recentCont = `
            <h4 id="projects-type">My <span class="Buttons-clicked">Website</span> Projects</h4>
                
                <div id="Projects-card-contA">
                    
                    <div id="Projects-card-contB"></div>
                    
                </div>
                
            </section>`
            
document.getElementById("project-projects-cont").innerHTML=recentCont;

EmptyCards();
EmptyCards();
EmptyCards();
EmptyCards();
};


//============ GAMES conntainer
function gamesCards(){
    const recentCont = `
            <h4 id="projects-type">My <span class="Buttons-clicked">Game</span> Projects</h4>
                
                <div id="Projects-card-contA">
                    
                    <div id="Projects-card-contB"></div>
                    
                </div>
                
            </section>`
            
document.getElementById("project-projects-cont").innerHTML=recentCont;

EmptyCards();
EmptyCards();
EmptyCards();
EmptyCards();
EmptyCards();
};


//============ APPS conntainer
function appsCards(){
    const recentCont = `
            <h4 id="projects-type">My <span class="Buttons-clicked">App</span> Projects</h4>
                
                <div id="Projects-card-contA">
                    
                    <div id="Projects-card-contB"></div>
                    
                </div>
                
            </section>`
            
document.getElementById("project-projects-cont").innerHTML=recentCont;

EmptyCards();
EmptyCards();
EmptyCards();
EmptyCards();
};


//============ OTHERS conntainer
function othersCards(){
    const recentCont = `
            <h4 id="projects-type">My <span class="Buttons-clicked">Other</span> Projects</h4>
                
                <div id="Projects-card-contA">
                    
                    <div id="Projects-card-contB"></div>
                    
                </div>
                
            </section>`
            
document.getElementById("project-projects-cont").innerHTML=recentCont;

EmptyCards();
EmptyCards();
EmptyCards();
};


recentsCards()