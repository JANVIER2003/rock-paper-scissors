 let wins = Number(localStorage.getItem("wins")) || 0;
    let losses = Number(localStorage.getItem("losses")) || 0;
    let ties = Number(localStorage.getItem("ties")) || 0;
    function computerChoose(){
      let computerMove="";
     let randomNumber = Math.random();
     if(randomNumber>=0&&randomNumber<1/3){
      computerMove='Rock';
     }
     else if(randomNumber>=1/3&&randomNumber<2/3){
      computerMove='Paper';
     }
     else if(randomNumber>=2/3&&randomNumber<1){
      computerMove='Scissors';
     }
     return computerMove;
    }
    function playing(playerChoice){
      let computerMove=computerChoose();
      let results="";
      if(playerChoice===computerMove){
        results="Tie"
        ties +=1;
      }
      else if((computerMove==='Rock'&&playerChoice==='Scissors'||   
         (computerMove==='Scissors'&&playerChoice==='Paper')||
         computerMove==='Paper'&&playerChoice==='Rock')){
            results="Loss";
            losses +=1;
        }
        else{
          results="Win";
          wins +=1;
        }
         localStorage.setItem("wins", wins);
      localStorage.setItem("losses", losses);
      localStorage.setItem("ties", ties);

      document.querySelector(".js-results").innerHTML =results
      document.querySelector(".imageResults").innerHTML =`  YOU${getImage(playerChoice)}${getImage(computerMove)}computer`
      document.querySelector(".js-count").innerHTML=`Wins:${wins},Losses:${losses},Ties${ties}`
    }
    function resetScore(){
      wins=0;
      losses=0;
      ties=0;
     alert('reset succiful')
    }
    function getImage(choice){
  if(choice==='Rock') return '<img class="imageResults" src="image/rock-emoji.png" alt="Rock">';
  if(choice==='Paper') return '<img class="imageResults" src="image/paper-emoji.png" alt="Paper">';
  if(choice==='Scissors') return '<img class="imageResults" src="image/scissors-emoji.png" alt="Scissors">';
}
