// ============================================================
// 1. DATA TYPES, ARRAY & OBJECT
// ============================================================

// Boolean Data Type
let isCalculated = false;

// Array containing Objects
let tipsList = [
  { status: "Underweight", msg: "Eat nutritious foods to build health." },
  { status: "Normal", msg: "Great job! Keep maintaining your lifestyle." },
  { status: "Overweight", msg: "Try doing 30 minutes of light exercise daily." }
];


// ============================================================
// 2. FUNCTION & OPERATORS
// ============================================================

function calculateBMI(w, h) {
  let heightInMeters = h / 100; // Division Operator
  let bmi = w / (heightInMeters * heightInMeters); // Multiplication & Division
  return bmi.toFixed(1);
}


// ============================================================
// 3. DOM SELECTION & EVENT LISTENER
// ============================================================

let button = document.getElementById("btn");

button.addEventListener("click", function () {

  // Variables (String and Numbers)
  let name = document.getElementById("nameInput").value;
  let height = Number(document.getElementById("heightInput").value);
  let weight = Number(document.getElementById("weightInput").value);
  let resultDiv = document.getElementById("result");

  // IF / ELSE Validation
  if (name === "" || height <= 0 || weight <= 0) {
    alert("Please enter a valid name, height, and weight!");
    return;
  }

  // Calculate BMI using our function
  let bmiValue = calculateBMI(weight, height);
  let category = "";


  // ============================================================
  // 4. IF, ELSE IF & NESTED IF
  // ============================================================

  if (bmiValue < 18.5) {
    category = "Underweight";
  } 
  else if (bmiValue >= 18.5 && bmiValue <= 24.9) {
    category = "Normal";
  } 
  else {
    category = "Overweight";

    // Nested IF check
    if (bmiValue > 30) {
      console.log("High risk detected!");
    }
  }


  // ============================================================
  // 5. FOR LOOP (Finding matching tip from Array)
  // ============================================================

  let myTip = "";
  for (let i = 0; i < tipsList.length; i++) {
    if (tipsList[i].status === category) {
      myTip = tipsList[i].msg;
      break;
    }
  }


  // ============================================================
  // 6. WHILE LOOP (Simple counter example)
  // ============================================================

  let count = 0;
  while (count < 1) {
    console.log("Calculation complete for: " + name);
    count++;
  }

  // Update Boolean
  isCalculated = true;


  // ============================================================
  // 7. DOM MANIPULATION (Display Result)
  // ============================================================

  resultDiv.innerHTML = 
    "<b>Hello " + name + "!</b><br>" +
    "Your BMI: <b>" + bmiValue + "</b> (" + category + ")<br>" +
    "<i>Tip: " + myTip + "</i>";

  resultDiv.style.display = "block";
});