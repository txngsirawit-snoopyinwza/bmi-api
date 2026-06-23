const express = require("express");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

app.get("/" , (req,res) => {
    const height = parseFloat(req.query.height)
    const weight = parseFloat(req.query.weight)
    const unit = req.query.unit

    if (isNaN(height) || height <= 0 || isNaN(weight) || weight<= 0 ){
        return res.status(400).json({ error: "ใส่ตัวเลขที่มากกว่า 0 "})
    }

    if(!(unit==="cm" || unit === "m")){
        return res.status(400).json({error:"ต้องเป็น cm และ m"})
    }

    let heightInMeters
    if(unit === "cm"){
        heightInMeters = height / 100
    }
    else{
        heightInMeters = height
    }

    const bmi = parseFloat((weight / (heightInMeters ** 2)).toFixed(2))
    let Yourbmi = ""

    if (bmi < 18.5) {
       Yourbmi  = "Underweight";
    } else if (bmi < 24.9) {
        Yourbmi  = "Normal";
    } else if (bmi < 29.9) {
        Yourbmi  = "Overweight";
    } else if (bmi < 34.9) {
        Yourbmi  = "Obese";
    } else {
        Yourbmi  = "Extremely Obese";
    }

    res.json({
        height:height,
        weight:weight,
        bmi: bmi,
        Yourbmi: Yourbmi
    })
})  

    app.listen(3000, () => {
    console.log("server start");
});