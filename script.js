                       //ACCESS TO HTML PARTS
let btn = document.querySelector("#btn")
let pop = document.querySelector("#pop")
let final = document.querySelector("#result")
                      // ONCLICK EVENT FOR BTN 
btn.onclick = function(){
                       //ACCESS TO INPUT-FIELD
  let input = document.querySelector("#input-val").value;
                       //CONVERTING STRING TO INTEGER
  let finalinput = Number(input);
                      //IF-ELSE CONDITION
  if(input.trim()===""){
    pop.innerHTML="please enter salary"
    final.innerHTML="";
  }
  else{
    pop.innerHTML="";
    if(finalinput<=150000){
      final.innerHTML="salary after deductions is "+ finalinput;
    }
    else if(finalinput >150000 || finalinput<=300000){
  final.innerHTML="salary after deductions is "+ 80/100*finalinput; 
    }
    else if(finalinput>300000){
final.innerHTML="salary after deductions is "+ 70/100*finalinput;
    }
  }
 
  
    
}