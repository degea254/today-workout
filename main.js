import dayjs from "https://cdn.jsdelivr.net/npm/dayjs@1/+esm";
import { weeklyWorkout } from "./data.js";

// Current date
const today = dayjs();

let dayOfWeek = "Monday";
// let dayOfWeek = today.format("dddd");

console.log("Today's date:", today.format("YYYY-MM-DD"));
console.log("Day of the week:", dayOfWeek);

document.getElementById("dayOfWeek").textContent = dayOfWeek;

const workout = weeklyWorkout[dayOfWeek];

if (workout) {
    document.getElementById("workout-details").innerHTML = "";

    const detailsDiv = document.getElementById("workout-details");

    detailsDiv.innerHTML = `

            <div class="title">
                <h3>${workout.title}</h3>
                 <p> The workout will take approximatly ${workout.duration} </p>
            </div>
            
            <div class="work">
                <div class= "equipment">
                    <h3>Equipments required are:</h3>
                    <ul>
                        ${workout.equipment.map((equip) => `<li>${equip}</li>`).join("")}
                    </ul>
                </div>

                <div class= "muscles">
                    <h3>Target muscles are :</h3>
                    <ul>
                        ${workout.muscles.map((muscle) => `<li>${muscle}</li>`).join("")}
                    </ul>
                </div>

                <div class="notes">
                    <p>${workout.notes}</p>
                </div>
            </div>    
            

            <ul>
            ${workout.items.map((item) => `<li>${item}</li>`).join("")}
            </ul>  

  `;

    const allListItems = detailsDiv.querySelectorAll("li");
    allListItems.forEach((li) => {
        if (li.innerText.toLowerCase().includes("rest")) {
            li.classList.add("rest-item");
        }
    });

} else {
    document.getElementById("workout-details").textContent =
        "No workout scheduled for today.";
}
