function checkFuel() {
  const fuelInput = document.getElementById("fuelInput");
  const result = document.getElementById("result");
  const fuelBar = document.getElementById("fuelBar");

  const fuel = Number(fuelInput.value);

  if (fuelInput.value === "" || isNaN(fuel) || fuel < 0 || fuel > 100) {
    result.innerHTML = "❌ Please enter a valid number between 0 and 100";
    result.className = "result invalid";
    fuelBar.style.width = "0%";
    fuelBar.style.background = "#9ca3af";
    return;
  }

  fuelBar.style.width = fuel + "%";

  if (fuel <= 20) {
    result.innerHTML = "🔴 Low Fuel! Please refill your tank.";
    result.className = "result low";
    fuelBar.style.background = "#ef4444";
  } else if (fuel <= 50) {
    result.innerHTML = "🟡 Medium Fuel. Refill soon.";
    result.className = "result medium";
    fuelBar.style.background = "#f59e0b";
  } else {
    result.innerHTML = "🟢 Fuel is enough. You are good to go!";
    result.className = "result high";
    fuelBar.style.background = "#22c55e";
  }
}