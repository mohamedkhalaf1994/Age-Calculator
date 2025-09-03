const btnEl = document.getElementById("calculat");
const birthValue = document.getElementById("birthday");
const year = document.getElementById('year');
const month = document.getElementById('month');
let day = document.getElementById('day');
const ageDeti = document.getElementById("ageDeti");
btnEl.addEventListener('click', calculateAge);

function calculateAge(){

    if(birthValue.value === ''){

        alert ('Please enter your date of birth');
        
    }
    const currentDate = new Date ();
    const  birthday = new Date (birthValue.value);
    let ageYear = currentDate.getFullYear() - birthday.getFullYear();
    let ageMonth = currentDate.getMonth() - birthday.getMonth();
    let ageDay = currentDate.getDate() - birthday.getDate();

    if(ageDay < 0){

        ageMonth--;
    const correctDay = new Date (currentDate.getFullYear(), currentDate.getMonth(),0);
     ageDay += correctDay.getDate();
     
    }
    if(ageMonth < 0){
        ageYear--;
        ageMonth += 12;
    }
    

    
    year.textContent = ageYear;
    month.textContent = ageMonth;
    day.textContent = ageDay;
    birthValue.value = '';
    


}


