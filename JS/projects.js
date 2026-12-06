
//============= CARDS ================
function Cards(name,imageSrc,link,details){
    const cardOpenA =`<div class="Projects-card"><img class="Projects-card-img" src="`
    const cardOpenB =`" alt="" /><div class="Projects-card-cont"><a href="`
    const cardOpenC =`" class="Projects-card-link">Visit</a><div class="Projects-card-nameA">`
    const cardOpenD =`</div>`
    const cardOpenE = `</div><div`
    const cardOpenF = ` class="cards-details">`
    const cardClose = `</div></div>`
    const CARD = cardOpenA+imageSrc+cardOpenB+link+cardOpenC+name+cardOpenD+cardOpenE+cardOpenF+details+cardClose;
    document.getElementById("Projects-card-contB").innerHTML+=CARD;
};

function EmptyCards(){
    const cardOpenA =`<div class="Projects-card">`
    const noPost = `</h3 id=no-post-cards>No post yet</h3>`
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

Cards("shadowman","ASSETS/test1.png","the shadow","its all about gaming, you got me right?");
Cards("ShadowRun","ASSETS/test1.png","the shadow","its all about gaming, you got me right?");
Cards("ShadowRun","ASSETS/test1.png","the shadow","its all about gaming, you got me right?");
Cards("ShadowRun","ASSETS/test1.png","the shadow","its all about gaming, you got me right?");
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