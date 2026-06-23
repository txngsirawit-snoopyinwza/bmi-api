async function Bmicalculate() {
    const height = document.getElementById('height').value;
    const weight = document.getElementById('weight').value;
    const unit = document.getElementById('unit').value;
    
    const BmiText = document.getElementById('BmiText');

    try {
        const res = await fetch("http://localhost:3000/?height=178&weight=78&unit=cm");
        const data = await res.json();

        if (!res.ok) {
           BmiText.innerText = "invialed: " + data.error;
        } else {
            BmiText.innerText = "Your Bmi is: " + data.bmi + " (result: " + data.Yourbmi + ")";
        }
    } catch (err) {
       BmiText.innerText = "error";
    }
}