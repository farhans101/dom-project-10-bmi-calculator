const resultDiv = document.getElementById("result");

const calculateBMI = () => {
    const age = document.getElementById("age").value;
    const weight = parseFloat(document.getElementById("weight").value);
    const height = parseFloat(document.getElementById("height").value / 100);

    if (isNaN(age) || age <= 0) {
        resultDiv.innerText = "Please Enter a Valid Age";
        return;
    }
    if (isNaN(weight) || weight <= 0 || isNaN(height) || height === 0) {
        resultDiv.innerText = "Please Enter Valid Values for Weight and Height.";
        return;
    }


    const bmi = weight / (height * height);
    const bmiCategory = getBMICategory(bmi);

    resultDiv.innerHTML = `
    <hr/>
    <p>Your Age is: ${age} </p>
    <p>Your BMI is: ${bmi.toFixed(2)} </p>
    <p>You Are: ${bmiCategory} </p>

    `;

}

const getBMICategory = (bmi) => {


    if (bmi < 18.5) {
        return "Underweight";
    }
    else if (bmi >= 18.5 && bmi < 25) {
        return "Normal Weight";
    }
    else if (bmi >= 25 && bmi < 30) {
        return "Overweight";
    }
    else {
        return "Obesity";
    }
}