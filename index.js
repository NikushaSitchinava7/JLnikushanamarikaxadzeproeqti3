let cardsbody = document.querySelector(".cardsbody");
let DestinationInp = document.getElementById("DestinationInp");
let CountryInp = document.getElementById("CountryInp");
let StartDateInp = document.getElementById("StartDateInp");
let EndDateInp = document.getElementById("EndDateInp");
let TravelTypeSelect = document.getElementById("TravelTypeSelect");
let BudgetInp = document.getElementById("BudgetInp");
let NumberofTravelersInp = document.getElementById("NumberofTravelersInp");
let AccommodationSelect = document.getElementById("AccommodationSelect");
let Description = document.getElementById("Description");
let notFound = document.getElementById("notFound").style.display = "none";
let problem = document.querySelector(".problem");
problem.classList.add("noproblem");


function Show(){
    let StaticDiv = document.querySelector(".staticsDiv");
    if(StaticDiv) StaticDiv.classList.toggle("hide");
}

let SearchBtn = document.querySelector(".SearchBtn");
if (SearchBtn) {
  SearchBtn.addEventListener("click", () => {
    let SearchSection = document.querySelector(".search-section");
    SearchSection.classList.toggle("hideSearch");
  });
}

let TravelStorage = JSON.parse(localStorage.getItem("travelInfo"))||[];

TravelStorage.forEach(item => {
    let card = document.createElement("div");
    card.classList.add("card");
    
    card.innerHTML = `
      <div class="cardinps">
        <input type="text" placeholder="Enter Destination.." class="inp CardDes">
        <input type="text" placeholder="Enter Country.." class="inp CardCountry">
        <h1>Start Date</h1>
        <input type="date" class="inp CardSdate">
        <h1>End Date</h1>
        <input type="date" class="inp CardEdate">
        <p class="TravelP"></p>
        <select class="select1 CardTSelect">
            <option value="Adventure">Adventure</option>
            <option value="Beach">Beach</option>
            <option value="City">City</option>
            <option value="Cultural">Cultural</option>
            <option value="Business">Business</option>
        </select>
        <p class="BudgetP"></p>
        <input type="number" placeholder="Enter Budget.." class="inp CardBudget">
        <input type="number" placeholder="Enter Number of Travels.." class="inp CardTravelNum">
        <select class="select1 CardAccom">
            <option value="Hotel">Hotel</option>
            <option value="Apartment">Apartment</option>
            <option value="Hostel">Hostel</option>
            <option value="Resort">Resort</option>
        </select>
      </div>
      <textarea placeholder="Enter Description..." class="inp CardTextarea"></textarea>
      <div class="btns">
           <button class="btndet">Details</button>
           <button class="btnedit">Edit</button>
           <button class="btndel">Delete</button>
      </div>
    `;

    let CardDes = card.querySelector(".CardDes");
    let CardCountry = card.querySelector(".CardCountry");
    let CardSdate = card.querySelector(".CardSdate");
    let CardEdate = card.querySelector(".CardEdate");
    let CardTSelect = card.querySelector(".CardTSelect");
    let CardBudget = card.querySelector(".CardBudget");
    let CardTravelNum = card.querySelector(".CardTravelNum");
    let CardAccom = card.querySelector(".CardAccom");
    let CardTextarea = card.querySelector(".CardTextarea");
    let btndet = card.querySelector(".btndet");
    let btndel=card.querySelector(".btndel")
    let confirmAndCancelDiv = document.createElement("div")

    CardDes.disabled = true 
    CardCountry.disabled = true 
    CardSdate.disabled = true 
    CardEdate.disabled = true 
    CardTSelect.disabled = true 
    CardBudget.disabled = true 
    CardTravelNum.disabled = true 
    CardAccom.disabled = true 
    CardTextarea.disabled = true 

    CardDes.value = item.Destination;
    CardCountry.value = item.Country;
    CardSdate.value = item.StartDate;
    CardEdate.value = item.EndDate;
    CardTSelect.value = item.Traveltype;
    CardBudget.value = item.Budget;
    CardTravelNum.value = item.TravelNum;
    CardAccom.value = item.Accom;
    CardTextarea.value = item.Descriptions;


    btndet.addEventListener("click", () =>{
      detale(item)
    })

    btndel.onclick = () => {
            if (btndel.textContent === "Delete") {
              confirmAndCancelDiv.innerHTML = `<div class="cardConfirm">
                <p>Are you sure you want to delete this trip?</p>
                <div class="btns cardbtns">
                <button class="btnComfirm">Confirm</button>
                <button class="cancel">cancel</button>
                </div>
                </div>`
                confirmAndCancelDiv.classList.add("confirmAndCancelDiv")

                confirmAndCancelDiv.style.display = "block";

                let btnComfirm = confirmAndCancelDiv.querySelector(".btnComfirm")
                let cancel = confirmAndCancelDiv.querySelector(".cancel")

                    
                  btnComfirm.onclick = () => {
                  let index = TravelStorage.findIndex(s => s.id === item.id)
                  if(index !== -1){
                    TravelStorage.splice(index, 1)
                    card.remove()
                    localStorage.setItem("travelInfo", JSON.stringify(TravelStorage))
                    statics()
                  }
                }

                
              cancel.onclick = () => {
            confirmAndCancelDiv.style.display = "none";
             };

              card.appendChild(confirmAndCancelDiv)
            }
    }

    let btnedit = card.querySelector(".btnedit");

    btnedit.addEventListener("click",()=>{
      if(btnedit.textContent==="Edit"){
          btnedit.textContent="Save";
          CardDes.disabled = false 
          CardCountry.disabled = false 
          CardSdate.disabled = false 
          CardEdate.disabled = false 
          CardTSelect.disabled = false 
          CardBudget.disabled = false 
          CardTravelNum.disabled = false 
          CardAccom.disabled = false 
          CardTextarea.disabled = false 
      }else{
          btnedit.textContent="Edit";
          CardDes.disabled = true 
          CardCountry.disabled = true 
          CardSdate.disabled = true 
          CardEdate.disabled = true 
          CardTSelect.disabled = true 
          CardBudget.disabled = true 
          CardTravelNum.disabled = true 
          CardAccom.disabled = true 
          CardTextarea.disabled = true 

          let NewDes=CardDes.value;
          let NewCountry=CardCountry.value;
          let NewSDate=CardSdate.value;
          let NewEdate=CardEdate.value;
          let NewTSelect=CardTSelect.value;
          let NewBudget=CardBudget.value;
          let NewTravelNum=CardTravelNum.value;
          let NewAccom=CardAccom.value;
          let NewTextarea=CardTextarea.value;
           

       let index = TravelStorage.findIndex(s => s.id === item.id)
       if(index !== -1){
        TravelStorage[index].Destination = NewDes
        TravelStorage[index].Country = NewCountry
        TravelStorage[index].StartDate=NewSDate
        TravelStorage[index].EndDate=NewEdate
        TravelStorage[index].Traveltype=NewTSelect
        TravelStorage[index].Budget=NewBudget
        TravelStorage[index].TravelNum=NewTravelNum
        TravelStorage[index].Accom=NewAccom
        TravelStorage[index].Descriptions=NewTextarea
        localStorage.setItem("travelInfo", JSON.stringify(TravelStorage))
        statics()
        bonus()
       }
          
      }
    })

    cardsbody.appendChild(card);
});

function addtrip(){
  if(DestinationInp.value !== "" && 
  CountryInp.value !== "" &&
  StartDateInp.value !== "" &&
  EndDateInp.value !== "" &&
  TravelTypeSelect.value !== "Travel Type" &&
  BudgetInp.value !== "" &&
  NumberofTravelersInp.value !== "" &&
  AccommodationSelect.value !== "Accommodation" &&
  Description.value !== "" &&
  BudgetInp.value > -1 &&
  NumberofTravelersInp.value > 0 &&
  StartDateInp.value < EndDateInp.value &&
  Description.value.length > 30){
    DestinationInp.classList.remove("inpincorrect");
    CountryInp.classList.remove("inpincorrect");
    StartDateInp.classList.remove("inpincorrect");
    EndDateInp.classList.remove("inpincorrect");
    TravelTypeSelect.classList.remove("selectincorrect");
    BudgetInp.classList.remove("inpincorrect");
    NumberofTravelersInp.classList.remove("inpincorrect");
    AccommodationSelect.classList.remove("selectincorrect");
    Description.classList.remove("inpincorrect");
    statics()
    let card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <div class="cardinps">
        <input type="text" placeholder="Enter Destination.." class="inp CardDes">
        <input type="text" placeholder="Enter Country.." class="inp CardCountry">
        <h1>Start Date</h1>
        <input type="date" class="inp CardSdate">
        <h1>End Date</h1>
        <input type="date" class="inp CardEdate">
        <p class="TravelP"></p>
        <select class="select1 CardTSelect">
            <option value="Adventure">Adventure</option>
            <option value="Beach">Beach</option>
            <option value="City">City</option>
            <option value="Cultural">Cultural</option>
            <option value="Business">Business</option>
        </select>
        <p class="BudgetP"></p>
        <input type="number" placeholder="Enter Budget.." class="inp CardBudget">
        <input type="number" placeholder="Enter Number of Travels.." class="inp CardTravelNum">
        <select class="select1 CardAccom">
            <option value="Hotel">Hotel</option>
            <option value="Apartment">Apartment</option>
            <option value="Hostel">Hostel</option>
            <option value="Resort">Resort</option>
        </select>
      </div>
      <textarea placeholder="Enter Description..." class="inp CardTextarea"></textarea>
      <div class="btns">
           <button class="btndet">Details</button>
           <button class="btnedit">Edit</button>
           <button class="btndel">Delete</button>
      </div>
    `;

    let CardDes = card.querySelector(".CardDes");
    let CardCountry = card.querySelector(".CardCountry");
    let CardSdate = card.querySelector(".CardSdate");
    let CardEdate = card.querySelector(".CardEdate");
    let CardTSelect = card.querySelector(".CardTSelect");
    let CardBudget = card.querySelector(".CardBudget");
    let CardTravelNum = card.querySelector(".CardTravelNum");
    let CardAccom = card.querySelector(".CardAccom");
    let CardTextarea = card.querySelector(".CardTextarea");
    let btndet = card.querySelector(".btndet");
    let btndel = card.querySelector(".btndel");
    let tripvitareba = card.querySelector(".tripvitareba");
    let confirmAndCancelDiv = document.createElement("div")

    CardDes.disabled = true 
    CardCountry.disabled = true 
    CardSdate.disabled = true 
    CardEdate.disabled = true 
    CardTSelect.disabled = true 
    CardBudget.disabled = true 
    CardTravelNum.disabled = true 
    CardAccom.disabled = true 
    CardTextarea.disabled = true 

    CardDes.value = DestinationInp.value;
    CardCountry.value = CountryInp.value;
    CardSdate.value = StartDateInp.value;
    CardEdate.value = EndDateInp.value;
    CardTSelect.value = TravelTypeSelect.value;
    CardBudget.value = BudgetInp.value;
    CardTravelNum.value = NumberofTravelersInp.value;
    CardAccom.value = AccommodationSelect.value;
    CardTextarea.value = Description.value;


    let TravelArr= {
      id: Date.now(),
      Destination:CardDes.value,
      Country:CardCountry.value,
      StartDate:CardSdate.value,
      EndDate:CardEdate.value,
      Traveltype:CardTSelect.value,
      Budget: CardBudget.value,
      TravelNum:CardTravelNum.value,
      Accom:CardAccom.value,
      Descriptions:CardTextarea.value
    };

    btndet.addEventListener("click", () =>{
       detale(TravelArr)
    })
   
    let btnedit = card.querySelector(".btnedit");

    btnedit.addEventListener("click",()=>{
      if(btnedit.textContent==="Edit"){
          btnedit.textContent="Save";
          CardDes.disabled = false 
          CardCountry.disabled = false 
          CardSdate.disabled = false 
          CardEdate.disabled = false 
          CardTSelect.disabled = false 
          CardBudget.disabled = false 
          CardTravelNum.disabled = false 
          CardAccom.disabled = false 
          CardTextarea.disabled = false 
      }else{
          btnedit.textContent="Edit";
          CardDes.disabled = true 
          CardCountry.disabled = true 
          CardSdate.disabled = true 
          CardEdate.disabled = true 
          CardTSelect.disabled = true 
          CardBudget.disabled = true 
          CardTravelNum.disabled = true 
          CardAccom.disabled = true 
          CardTextarea.disabled = true 

          let NewDes=CardDes.value;
          let NewCountry=CardCountry.value;
          let NewSDate=CardSdate.value;
          let NewEdate=CardEdate.value;
          let NewTSelect=CardTSelect.value;
          let NewBudget=CardBudget.value;
          let NewTravelNum=CardTravelNum.value;
          let NewAccom=CardAccom.value;
          let NewTextarea=CardTextarea.value;
           

       let index = TravelStorage.findIndex(s => s.id === TravelStorage.id)
       if(index !== -1){
        TravelStorage[index].Destination = NewDes
        TravelStorage[index].Country = NewCountry
        TravelStorage[index].StartDate=NewSDate
        TravelStorage[index].EndDate=NewEdate
        TravelStorage[index].Traveltype=NewTSelect
        TravelStorage[index].Budget=NewBudget
        TravelStorage[index].TravelNum=NewTravelNum
        TravelStorage[index].Accom=NewAccom
        TravelStorage[index].Descriptions=NewTextarea
        localStorage.setItem("travelInfo", JSON.stringify(TravelStorage))
        statics()
        bonus()
       }
          
      }
    })

    btndel.onclick = () => {
            if (btndel.textContent === "Delete") {
              confirmAndCancelDiv.innerHTML = `<div class="cardConfirm">
                <p>Are you sure you want to delete this trip?</p>
                <div class="btns cardbtns">
                <button class="btnComfirm">Confirm</button>
                <button class="cancel">cancel</button>
                </div>
                </div>`
                confirmAndCancelDiv.classList.add("confirmAndCancelDiv")

                confirmAndCancelDiv.style.display = "block";

                let btnComfirm = confirmAndCancelDiv.querySelector(".btnComfirm")
                let cancel = confirmAndCancelDiv.querySelector(".cancel")

                    
                  btnComfirm.onclick = () => {
                  let index = TravelStorage.findIndex(s => s.id === TravelArr.id)
                  if(index !== -1){
                    TravelStorage.splice(index, 1)
                    card.remove()
                    localStorage.setItem("travelInfo", JSON.stringify(TravelStorage))
                    statics()
                  }
                }

                
              cancel.onclick = () => {
            confirmAndCancelDiv.style.display = "none";
             };

              card.appendChild(confirmAndCancelDiv)
            }
    }

    TravelStorage.push(TravelArr)
    localStorage.setItem("travelInfo",JSON.stringify(TravelStorage))
    cardsbody.appendChild(card);
    notFound.style.display = "none";
    bonus()
    statics()
  }else {
    error()
  }
}







function error() {
problem.classList.remove("noproblem")
DestinationInp.classList.remove("inpincorrect");
CountryInp.classList.remove("inpincorrect");
StartDateInp.classList.remove("inpincorrect");
EndDateInp.classList.remove("inpincorrect");
TravelTypeSelect.classList.remove("selectincorrect");
BudgetInp.classList.remove("inpincorrect");
NumberofTravelersInp.classList.remove("inpincorrect");
AccommodationSelect.classList.remove("selectincorrect");
Description.classList.remove("inpincorrect");
    switch (true) {
      case DestinationInp.value === "":
        problem.textContent = "Destination not specified";
        DestinationInp.classList.add("inpincorrect")
        setTimeout(() => {
          problem.classList.add("noproblem")  
        }, 3000);
        break;
      case CountryInp.value === "":
        problem.textContent = "Country not specified";
        CountryInp.classList.add("inpincorrect")
        setTimeout(() => {
          problem.classList.add("noproblem")  
        }, 3000);
        break;
      case StartDateInp.value === "":
        problem.textContent = "Start Date not specified";
        StartDateInp.classList.add("inpincorrect")
        setTimeout(() => {
          problem.classList.add("noproblem")  
        }, 3000);
        break;
      case EndDateInp.value === "":
        problem.textContent = "End Date not specified";
        EndDateInp.classList.add("inpincorrect")
        setTimeout(() => {
          problem.classList.add("noproblem")  
        }, 3000);
        break;
      case TravelTypeSelect.value === "Travel Type":
        problem.textContent = "Travel Type not chosen";
        TravelTypeSelect.classList.add("selectincorrect")
        setTimeout(() => {
          problem.classList.add("noproblem")  
        }, 3000);
        break;
      case BudgetInp.value === "":
        problem.textContent = "Budget not specified";
        BudgetInp.classList.add("inpincorrect")
        setTimeout(() => {
          problem.classList.add("noproblem")  
        }, 3000);
        break;
      case NumberofTravelersInp.value === "":
        problem.textContent = "Number of Travelers not specified";
        NumberofTravelersInp.classList.add("inpincorrect")
        setTimeout(() => {
          problem.classList.add("noproblem")  
        }, 3000);
        break;
      case AccommodationSelect.value === "Accommodation":
        problem.textContent = "Accommodation not chosen";
        AccommodationSelect.classList.add("selectincorrect")
        setTimeout(() => {
          problem.classList.add("noproblem")  
        }, 3000);
        break;
      case Description.value === "":
        problem.textContent = "Description not written";
        Description.classList.add("inpincorrect")
        setTimeout(() => {
          problem.classList.add("noproblem")  
        }, 3000);
        break;
      case !(BudgetInp.value > -1):
        problem.textContent = "Budget lower than 0";
        BudgetInp.classList.add("inpincorrect")
        setTimeout(() => {
          problem.classList.add("noproblem")  
        }, 3000);
        break;
      case !(NumberofTravelersInp.value > 0):
        problem.textContent = "Travelers are 0";
        NumberofTravelersInp.classList.add("inpincorrect")
        setTimeout(() => {
          problem.classList.add("noproblem")  
        }, 3000);
        break;
      case !(StartDateInp.value < EndDateInp.value):
        problem.textContent = "EndDate earlier than StartDate";
        StartDateInp.classList.add("inpincorrect")
        setTimeout(() => {
          problem.classList.add("noproblem")  
        }, 3000);
        break;
      case !(Description.value.length > 30):
        problem.textContent = "Description not over 30";
        Description.classList.add("inpincorrect")
        setTimeout(() => {
          problem.classList.add("noproblem")  
        }, 3000);
        break;
    }
}



function draggLeElement(){
const draggleElement = document.getElementById("draggLeElement");
if (!draggleElement) return;

let intherX = 0;
let intherY = 0;
let mouseEvent = false;

let event = {
   mouse: {
     down: "mousedown",
     move: "mousemove",
     up: "mouseup",
   },
   touch: {
     down: "touchstart",
     move: "touchmove",
     up: "touchend"
   }
};

let DeviceType = "";

const touchDeviceType = () => {
   try {
     document.createEvent("TouchEvent");
     DeviceType = "touch";
     return true;
   } catch(e) {
     DeviceType = "mouse";
     return false;
   }
};

const isTouch = touchDeviceType();

draggleElement.addEventListener(event[DeviceType].down, (e) => {
  if (e.target.tagName === "INPUT" || e.target.tagName === "BUTTON") {
    return;
  }

  e.preventDefault();
  intherX = !isTouch ? e.clientX : e.touches[0].clientX; 
  intherY = !isTouch ? e.clientY : e.touches[0].clientY; 

  mouseEvent = true;
}, { passive: false });

document.addEventListener(event[DeviceType].move, (e) => {
  if (mouseEvent) {
    e.preventDefault();
    let newX = !isTouch ? e.clientX : e.touches[0].clientX; 
    let newY = !isTouch ? e.clientY : e.touches[0].clientY; 

    draggleElement.style.top = (draggleElement.offsetTop - (intherY - newY)) + "px";
    draggleElement.style.left = (draggleElement.offsetLeft - (intherX - newX)) + "px";

    intherX = newX;
    intherY = newY;
  }
}, { passive: false });

document.addEventListener(event[DeviceType].up, () => {
   mouseEvent = false;
});
}
draggLeElement()
   
function detale(info){
    let detaleDiv = document.createElement("div")
    let detaleBackgroundDiv = document.createElement("div")
    detaleBackgroundDiv.classList.add("background")

    detaleDiv.innerHTML = `
    <div class="detale-Container"> 
    <p>Destination: ${info.Destination}</p>
    <p>Country: ${info.Country}</p>    
    <p>Start Date: ${info.StartDate}</p>
    <p>End Date:  ${info.EndDate}</p>
    <p>Travel Type:  ${info.Traveltype}</p>
    <p>Enter Budget:  ${info.Budget}</p>
    <p>Number of Travels:  ${info.TravelNum}</p>
    <p>Accommodation:  ${info.Accom}</p>
    <p>Descriptions</p>
    <p class = "desclamazi">${info.Descriptions}</p> 
    <button class="CloseDetaleDiv">close Detale</button>
    </div>`
    
    document.body.appendChild(detaleBackgroundDiv)
    document.body.appendChild(detaleDiv)

    const CloseDetaleDiv = detaleDiv.querySelector(".CloseDetaleDiv")

    CloseDetaleDiv.addEventListener("click", () =>{
        detaleDiv.remove()
        detaleBackgroundDiv.remove()
    })
}
function statics(){
   let totalTrips = document.getElementById("totalTrips")
   totalTrips.textContent = TravelStorage.length

   const AverageBudget = document.getElementById("AverageBudget")

   let total = 0;
   for(let i = 0; i < TravelStorage.length; i++){
     let AverageBudget = TravelStorage[i].Budget
     if(AverageBudget.length > 0){
      total += parseFloat(AverageBudget)
     }
     
   }
   AverageBudget.textContent = total

   const Travelers = document.getElementById("TotalTravelers")

   let trevelersTotal = 0;
   for(let a = 0; a < TravelStorage.length; a++){
    let TotalTravelers = TravelStorage[a].TravelNum;
    if(TotalTravelers > 0){
      trevelersTotal += parseFloat(TotalTravelers)
    }
   }

   Travelers.textContent = trevelersTotal

   let mostTypecount = 0

   const MostPopularType = document.getElementById("MostPopularType")

   const TravelTypeSelect = document.querySelector(".TravelTypeSelect");
   let card = document.querySelectorAll(".card")
   card.forEach(card =>{
     let CardTSelect = card.querySelector(".CardTSelect")

     if(CardTSelect.value === "City" || CardTSelect.value === "Beach"){
        mostTypecount++
     }
   })

   MostPopularType.textContent = mostTypecount

}
statics()
function filter(){
    const travelTypeFilter = document.getElementById("TravelTypeFilter");
   
    if (!travelTypeFilter) return;

    travelTypeFilter.addEventListener("change", () =>{
    const selectedValue = travelTypeFilter.value;
    let card = document.querySelectorAll(".card");
    card.forEach(card =>{
      let CardTSelect = card.querySelector(".CardTSelect");
      if(CardTSelect && CardTSelect.value === selectedValue){
        card.style.display = "block"
      }else{
        card.style.display = "none"
      }
    })
   })

   const BudgetFilter = document.getElementById("BudgetFilter");

  if (!BudgetFilter) return;

 BudgetFilter.addEventListener("input", () => {
  const selectedValue = BudgetFilter.value;
  let card = document.querySelectorAll(".card");
  card.forEach((card) => {
    let CardBudget = card.querySelector(".CardBudget");

    if (selectedValue === "") {
      card.style.display = "block";
    } else if (selectedValue === "under-500"){
      if (CardBudget && Number(CardBudget.value) < 500) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    } else if (selectedValue === "500-1000") {
      if (CardBudget && Number(CardBudget.value) >= 500 && Number(CardBudget.value) < 1000) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    } else if (selectedValue === "1000-2000") {
      if (CardBudget && Number(CardBudget.value) > 1000 && Number(CardBudget.value) <= 2000) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    } else if (selectedValue === "2000-plus"){
      if (CardBudget && Number(CardBudget.value) > 2000) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    }
     });
  });

  const TravelersFilter = document.getElementById("TravelersFilter");

  if(!TravelersFilter) return;

  TravelersFilter.addEventListener("input", () => {
    let travelTypeFilterValue = TravelersFilter.value
    let card = document.querySelectorAll(".card");

    card.forEach(card =>{
      let CardTravelNum = card.querySelector(".CardTravelNum")
      if(travelTypeFilterValue === ""){
          card.style.display = "block";
      }else if(travelTypeFilterValue === "1"){
        if(CardTravelNum && Number(CardTravelNum.value) === 1){
          card.style.display = "block";
        }else{
          card.style.display = "none";
        }
      }else if(travelTypeFilterValue === "2"){
        if(CardTravelNum && Number(CardTravelNum.value) === 2){
           card.style.display = "block";
        }else{
           card.style.display = "none";
        }
      }else if(travelTypeFilterValue === "3-5"){
        if(CardTravelNum  && Number(CardTravelNum.value) >= 3 && Number(CardTravelNum.value) <= 5){
           card.style.display = "block";
        }else{
          card.style.display = "none";
        }
      }else if(travelTypeFilterValue === "6-plus"){
        if(CardTravelNum && Number(CardTravelNum.value) >= 6){
           card.style.display = "block";
        }else{
          card.style.display = "none";
        }
      }
    })
  })
const Sortfilter = document.getElementById("Sortfilter");

if (!Sortfilter) return;

Sortfilter.addEventListener("change", () => {

    let Sortfiltervalue = Sortfilter.value;
    let cards = [...document.querySelectorAll(".card")];

    if (Sortfiltervalue === "") {

        cards.forEach(card => {
            card.style.display = "block";
        });

    } else if (Sortfiltervalue === "Budget: Low → High") {
        cards.sort((a, b) => {
            let A = Number(a.querySelector(".CardBudget").value);
            let B = Number(b.querySelector(".CardBudget").value);

            return A - B;
        });

        cards.forEach(card => {
            cardsbody.appendChild(card);
        });
    } else if (Sortfiltervalue === "Budget: High → Low") {
        cards.sort((a, b) => {
            let A = Number(a.querySelector(".CardBudget").value);
            let B = Number(b.querySelector(".CardBudget").value);

            return B-A;
        });

        cards.forEach(card => {
            cardsbody.appendChild(card);
        });
    }else if (Sortfiltervalue === "Travelers: Low → High") {
        cards.sort((a, b) => {
            let A = Number(a.querySelector(".CardTravelNum").value);
            let B = Number(b.querySelector(".CardTravelNum").value);

            return A-B;
        });

        cards.forEach(card => {
            cardsbody.appendChild(card);
        });
    }else if (Sortfiltervalue === "Destination: A → Z") {
        cards.sort((a, b) => {
            let A = a.querySelector(".CardDes").value.toLowerCase();
            let B = b.querySelector(".CardDes").value.toLowerCase();

            return A.localeCompare(B);
        });

        cards.forEach(card => {
            cardsbody.appendChild(card);
        });
    }

});



}
filter()
function search(){
  searchButton.addEventListener("click", () =>{

  let searchButton = document.getElementById("searchButton")
  let searchInput = document.getElementById("searchInput").value.toLowerCase()
  let cards = document.querySelectorAll(".card")

  let notFound = document.getElementById("notFound")

  let count = 0;


  
  cards.forEach(card =>{
    let CardDes = card.querySelector(".CardDes").value.toLowerCase()
    let CardCountry = card.querySelector(".CardCountry").value.toLowerCase()

    if(CardDes.includes(searchInput) || CardCountry.includes(searchInput)){
      card.style.display = "block";
      count++
    }else{
      card.style.display = "none"
    }
  })

  if(count > 0){
    notFound.style.display = "none"
  }else{
    notFound.style.display = "block"
  }
 })
}
search()
function bonus(){
    let cards=document.querySelectorAll(".card");
      
    cards.forEach(card=>{
        let text=card.querySelector(".BudgetP")
        let CardBudget=card.querySelector(".CardBudget");
        if(Number(CardBudget.value)<500){
           text.textContent="Low Budget"
        }else if(Number(CardBudget.value)>= 500  &&  Number(CardBudget.value)<=1000){
            text.textContent="Medium Budget"
        }else if(Number(CardBudget.value)>1000  &&  Number(CardBudget.value)<=2000){
            text.textContent="High Budget"
        }else{
            text.textContent="Luxury"
        }
        text.style.color="#007bff"
        })


    cards.forEach(card=>{
         let TravelTypeSel=card.querySelector(".CardTSelect");
         let TravelP=card.querySelector(".TravelP");

         if(TravelTypeSel.value==="Adventure"){
            TravelP.textContent="🏔️"
         }else if(TravelTypeSel.value==="Beach"){
            TravelP.textContent="🏖️"
         }else if(TravelTypeSel.value==="City"){
            TravelP.textContent="🏙️"
         }else if(TravelTypeSel.value==="Cultural"){
            TravelP.textContent="🏛️"
         }else if(TravelTypeSel.value==="Business"){
            TravelP.textContent="💼"
         }
    })
}




bonus()