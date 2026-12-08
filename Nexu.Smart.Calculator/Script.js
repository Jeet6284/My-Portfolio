
const navButtons = document.querySelectorAll(".nav");
const pages = document.querySelectorAll(".page");

navButtons.forEach(button => {
    button.addEventListener("click", () => {
        navButtons.forEach(btn => btn.classList.remove("active"));
        pages.forEach(page => page.classList.remove("active"));

        button.classList.add("active");

        document.getElementById(button.dataset.page)
            .classList.add("active");
    });
});


// 2. COMMON FUNCTIONS

function numberValue(id) {
    return Number(document.getElementById(id).value);
}

function showResult(id, message) {
    document.getElementById(id).innerHTML = message;
}

function validNumbers(values) {
    return values.every(value => Number.isFinite(value) && value >= 0);
}

function money(value) {
    return "₹" + value.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function parseDate(id) {
    const value = document.getElementById(id).value;

    if (!value) return null;

    const [year, month, day] = value.split("-").map(Number);
    return new Date(Date.UTC(year, month - 1, day));
}


// 3. BASIC CALCULATOR

const basicDisplay = document.getElementById("basicDisplay");

document.querySelectorAll(".keypad button").forEach(button => {

    button.addEventListener("click", () => {

        const value = button.dataset.value;
        const action = button.dataset.action;

        if (action === "clear") {
            basicDisplay.value = "0";
            return;
        }

        if (action === "delete") {
            basicDisplay.value =
                basicDisplay.value.slice(0, -1) || "0";
            return;
        }

        if (action === "calculate") {
            try {
                const expression = basicDisplay.value;

                if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
                    throw new Error("Invalid");
                }

                const result = Function(
                    '"use strict"; return (' + expression + ')'
                )();

                if (!Number.isFinite(result)) {
                    throw new Error("Invalid");
                }

                basicDisplay.value = String(
                    Number(result.toPrecision(12))
                );

            } catch {
                basicDisplay.value = "Error";
            }

            return;
        }

        if (basicDisplay.value === "Error") {
            basicDisplay.value = "0";
        }

        if (basicDisplay.value === "0" && /[0-9.]/.test(value)) {
            basicDisplay.value = value;
        } else {
            basicDisplay.value += value;
        }
    });

});


// 4. SCIENTIFIC CALCULATOR

document.querySelectorAll("[data-sci]").forEach(button => {

    button.addEventListener("click", () => {

        const display = document.getElementById("sciDisplay");
        const value = button.dataset.sci;

        if (value === "^2") {
            display.value += "^2";
        } else {
            display.value += value;
        }

        display.focus();
    });

});

document.getElementById("sciCalculate").addEventListener("click", () => {

    try {

        let expression =
            document.getElementById("sciDisplay").value.toLowerCase();

        if (!expression) throw new Error("Expression डालें");

        expression = expression.replace(/\s/g, "");

        const allowed =
            /^[0-9+\-*/().,^a-z]+$/;

        if (!allowed.test(expression)) {
            throw new Error("Invalid Expression");
        }

        const functions = ["sin", "cos", "tan", "log", "sqrt", "abs"];

        functions.forEach(name => {
            const pattern = new RegExp("\\b" + name + "\\(", "g");
            expression = expression.replace(pattern, "Math." + name + "(");
        });

        expression = expression
            .replace(/\bpi\b/g, "Math.PI")
            .replace(/\be\b/g, "Math.E")
            .replace(/\^/g, "**");

        const safeExpression = expression.replace(
            /Math\.(sin|cos|tan)\(/g,
            "Math.$1(Math.PI/180*"
        );

        const finalExpression = safeExpression.replace(
            /Math\.log\(/g,
            "Math.log10("
        );

        // केवल गणितीय expression evaluate करें
        const result = Function(
            '"use strict"; return (' + finalExpression + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid Result");
        }

        showResult(
            "sciResult",
            "Result: " + Number(result.toPrecision(12))
        );

    } catch (error) {
        showResult("sciResult", "Error: " + error.message);
    }

});


// 5. GST CALCULATOR

document.getElementById("gstCalculate").addEventListener("click", () => {

    const amount = numberValue("gstAmount");
    const rate = numberValue("gstRate");
    const type = document.getElementById("gstType").value;

    if (!Number.isFinite(amount) || amount < 0) {
        return showResult("gstResult", "सही Amount डालें");
    }

    let base, gst, total;

    if (type === "exclusive") {
        base = amount;
        gst = amount * rate / 100;
        total = amount + gst;
    } else {
        total = amount;
        base = amount / (1 + rate / 100);
        gst = total - base;
    }

    showResult("gstResult", `
        Original Amount: ${money(base)}<br>
        GST (${rate}%): ${money(gst)}<br>
        <strong>Final Amount: ${money(total)}</strong>
    `);

});


// 6. EMI CALCULATOR

document.getElementById("emiCalculate").addEventListener("click", () => {

    const principal = numberValue("loanAmount");
    const annualRate = numberValue("interest");
    const years = numberValue("years");

    if (
        !validNumbers([principal, annualRate, years]) ||
        principal <= 0 || years <= 0
    ) {
        return showResult("emiResult", "सही Loan Details डालें");
    }

    const months = years * 12;
    const monthlyRate = annualRate / 12 / 100;

    let emi;

    if (monthlyRate === 0) {
        emi = principal / months;
    } else {
        emi = principal * monthlyRate *
            Math.pow(1 + monthlyRate, months) /
            (Math.pow(1 + monthlyRate, months) - 1);
    }

    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    showResult("emiResult", `
        Monthly EMI: <strong>${money(emi)}</strong><br>
        Total Interest: ${money(totalInterest)}<br>
        Total Payment: ${money(totalPayment)}<br>
        Loan Duration: ${months} Months
    `);

});


// 7. AGE CALCULATOR

document.getElementById("ageCalculate").addEventListener("click", () => {

    const birth = parseDate("birthDate");
    const today = new Date();
    const current = new Date(Date.UTC(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    ));

    if (!birth) {
        return showResult("ageResult", "Date of Birth चुनें");
    }

    if (birth > current) {
        return showResult("ageResult", "Future Date मान्य नहीं है");
    }

    let years = current.getUTCFullYear() - birth.getUTCFullYear();
    let months = current.getUTCMonth() - birth.getUTCMonth();
    let days = current.getUTCDate() - birth.getUTCDate();

    if (days < 0) {
        months--;

        const previousMonthDays = new Date(Date.UTC(
            current.getUTCFullYear(),
            current.getUTCMonth(),
            0
        )).getUTCDate();

        days += previousMonthDays;
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    const totalDays = Math.floor(
        (current - birth) / 86400000
    );

    showResult("ageResult", `
        Your Age:<br>
        <strong>${years} Years, ${months} Months, ${days} Days</strong><br>
        Total Days: ${totalDays.toLocaleString("en-IN")}
    `);

});


// 8. PERCENTAGE CALCULATOR

document.getElementById("percentageCalculate")
    .addEventListener("click", () => {

    const obtained = numberValue("obtained");
    const total = numberValue("total");

    if (
        !validNumbers([obtained, total]) ||
        total <= 0 || obtained > total
    ) {
        return showResult(
            "percentageResult",
            "सही Obtained और Total Value डालें"
        );
    }

    const percentage = (obtained / total) * 100;

    showResult("percentageResult", `
        Obtained: ${obtained}<br>
        Total: ${total}<br>
        <strong>Percentage: ${percentage.toFixed(2)}%</strong>
    `);

});


// 9. DISCOUNT CALCULATOR

document.getElementById("discountCalculate")
    .addEventListener("click", () => {

    const price = numberValue("originalPrice");
    const rate = numberValue("discountRate");

    if (
        !validNumbers([price, rate]) ||
        price <= 0 || rate > 100
    ) {
        return showResult(
            "discountResult",
            "सही Price और 0 से 100 तक Discount डालें"
        );
    }

    const discount = price * rate / 100;
    const finalPrice = price - discount;

    showResult("discountResult", `
        Original Price: ${money(price)}<br>
        Discount: ${money(discount)}<br>
        <strong>Final Price: ${money(finalPrice)}</strong>
    `);

});


// 10. BMI CALCULATOR

document.getElementById("bmiCalculate")
    .addEventListener("click", () => {

    const weight = numberValue("weight");
    const height = numberValue("height");

    if (
        !validNumbers([weight, height]) ||
        weight <= 0 || height <= 0
    ) {
        return showResult("bmiResult", "सही Weight और Height डालें");
    }

    const heightMeter = height / 100;
    const bmi = weight / (heightMeter * heightMeter);

    let category;

    if (bmi < 18.5) {
        category = "Underweight";
    } else if (bmi < 25) {
        category = "Normal";
    } else if (bmi < 30) {
        category = "Overweight";
    } else {
        category = "Obesity";
    }

    showResult("bmiResult", `
        Your BMI: <strong>${bmi.toFixed(2)}</strong><br>
        Category: ${category}<br>
        <small>यह वयस्कों के लिए सामान्य BMI वर्गीकरण है।</small>
    `);

});


// 11. DATE CALCULATOR

document.getElementById("dateCalculate")
    .addEventListener("click", () => {

    const start = parseDate("startDate");
    const end = parseDate("endDate");

    if (!start || !end) {
        return showResult("dateResult", "दोनों Dates चुनें");
    }

    if (end < start) {
        return showResult("dateResult", "End Date, Start Date के बाद होनी चाहिए");
    }

    const days = Math.round((end - start) / 86400000);

    const weeks = Math.floor(days / 7);
    const remainingDays = days % 7;

    showResult("dateResult", `
        Total Days: <strong>${days}</strong><br>
        Weeks: ${weeks}<br>
        Remaining Days: ${remainingDays}
    `);

});


// 12. UNIT CONVERTER

const units = {
    length: {
        Meter: 1,
        Kilometer: 1000,
        Centimeter: 0.01,
        Millimeter: 0.001,
        Mile: 1609.344,
        Foot: 0.3048,
        Inch: 0.0254
    },

    weight: {
        Kilogram: 1,
        Gram: 0.001,
        Milligram: 0.000001,
        Pound: 0.45359237,
        Ounce: 0.0283495,
        Tonne: 1000
    },

    temperature: {
        Celsius: "C",
        Fahrenheit: "F",
        Kelvin: "K"
    }
};

const category = document.getElementById("unitCategory");
const from = document.getElementById("unitFrom");
const to = document.getElementById("unitTo");

function updateUnits() {

    const selectedUnits = units[category.value];

    from.innerHTML = "";
    to.innerHTML = "";

    Object.keys(selectedUnits).forEach(unit => {

        from.add(new Option(unit, unit));
        to.add(new Option(unit, unit));

    });

    if (category.value === "length") {
        to.value = "Kilometer";
    }

    if (category.value === "weight") {
        to.value = "Gram";
    }

    if (category.value === "temperature") {
        to.value = "Fahrenheit";
    }
}

category.addEventListener("change", updateUnits);

updateUnits();


document.getElementById("unitCalculate")
    .addEventListener("click", () => {

    const value = numberValue("unitValue");

    if (!Number.isFinite(value)) {
        return showResult("unitResult", "सही Value डालें");
    }

    const selectedCategory = category.value;
    const fromUnit = from.value;
    const toUnit = to.value;

    let result;

    if (selectedCategory === "temperature") {

        let celsius;

        if (fromUnit === "Celsius") celsius = value;
        if (fromUnit === "Fahrenheit") celsius = (value - 32) * 5 / 9;
        if (fromUnit === "Kelvin") celsius = value - 273.15;

        if (toUnit === "Celsius") result = celsius;
        if (toUnit === "Fahrenheit") result = celsius * 9 / 5 + 32;
        if (toUnit === "Kelvin") result = celsius + 273.15;

        if (toUnit === "Kelvin" && result < 0) {
            return showResult("unitResult", "Absolute zero से कम तापमान मान्य नहीं है");
        }

    } else {

        const baseValue =
            value * units[selectedCategory][fromUnit];

        result =
            baseValue / units[selectedCategory][toUnit];

    }

    showResult("unitResult", `
        ${value} ${fromUnit}<br>
        <strong>= ${Number(result.toPrecision(12))} ${toUnit}</strong>
    `);

});


// =====================================
// PROJECT COMPLETE
// =====================================

console.log("NEXUS Smart Calculator Loaded Successfully!");
