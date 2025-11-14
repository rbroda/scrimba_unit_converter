const unitInput = document.getElementById("unit-input");
const convertBtn = document.getElementById("convert-btn");

const lengthP = document.getElementById("length-p");
const volumeP = document.getElementById("volume-p");
const massP = document.getElementById("mass-p");

const metersToFeet = 3.281;
const feetToMeters = 0.3048;

const litersToGallons = 0.264;
const gallonsToLiters = 3.7854;

const kilogramsToPounds = 2.204;
const poundsToKilograms = 0.4536;

let amount = "";

convertBtn.addEventListener("click", () => {
  amount = Number(unitInput.value);
  convert(amount);
});

function onClick() {}

function convert(amount) {
  let feetTotal = amount * metersToFeet;
  let metersTotal = amount * feetToMeters;

  let gallonsTotal = amount * litersToGallons;
  let litersTotal = amount * gallonsToLiters;

  let poundsTotal = amount * kilogramsToPounds;
  let kilogramsTotal = amount * poundsToKilograms;

  lengthP.textContent = `${amount} meters = ${feetTotal.toFixed(
    3
  )} feet | ${amount} feet = ${metersTotal.toFixed(3)} meters`;
  volumeP.textContent = `${amount} liters = ${gallonsTotal.toFixed(
    3
  )} gallons | ${amount} gallons = ${litersTotal.toFixed(3)} liters`;
  massP.textContent = `${amount} kilograms = ${poundsTotal.toFixed(
    3
  )} pounds | ${amount} pounds = ${kilogramsTotal.toFixed(3)} kilograms`;
}
