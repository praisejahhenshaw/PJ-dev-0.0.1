
headerAndNav()


function navigate(sectionName) {
  switch (sectionName) {
    case "more-open":
        openReadMore()
      break;
      
    case "more-close":
        closeReadMore()
      break;
      
    case "expertise-level-open":
        openExpertiseBlock()
      break;
      
    case "expertise-level-close":
        closeExpertiseBlock()
      break;
      
    case "recent-projects":
        recentsCards()
      break;
      
    case "websites-projects":
        websitesCards()
      break;
      
    case "games-projects":
        gamesCards()
      break;
      
    case "apps-projects":
        appsCards()
      break;
      
    case "others-projects":
        othersCards()
      break;
  }
}




document.addEventListener("click", function(event) {
    const button = event.target.closest("[data-section]");

  if (!button) return;

  navigate(button.dataset.section);
}); 

