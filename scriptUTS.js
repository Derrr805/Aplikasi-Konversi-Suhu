// Mengambil elemen-elemen DOM
const inputTemperature = document.getElementById("inputTemperature");
const convertBtn = document.getElementById("convertBtn");
const unitFrom = document.getElementById("unitFrom");
const unitTo = document.getElementById("unitTo");
const resultDiv = document.getElementById("result");

// Fungsi untuk konversi suhu
function convertTemperature() {
    const temperature = parseFloat(inputTemperature.value);
    const fromUnit = unitFrom.value;
    const toUnit = unitTo.value;

    if (isNaN(temperature)) {
        resultDiv.textContent = "Harap masukkan suhu yang valid!";
        return;
    }

    let result;

    // Jika konversi dari Celsius ke Fahrenheit
    if (fromUnit === "C" && toUnit === "F") {
        result = (temperature * 9/5) + 32;
        resultDiv.textContent = `${temperature}°C = ${result.toFixed(2)}°F`;
    }
    // Jika konversi dari Fahrenheit ke Celsius
    else if (fromUnit === "F" && toUnit === "C") {
        result = (temperature - 32) * 5/9;
        resultDiv.textContent = `${temperature}°F = ${result.toFixed(2)}°C`;
    }
    else {
        resultDiv.textContent = "Pilih satuan yang berbeda!";
    }
}

// Event listener untuk tombol konversi
convertBtn.addEventListener("click", convertTemperature);
