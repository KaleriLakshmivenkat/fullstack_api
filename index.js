const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

app.post("/bfhl", (req, res) => {
  try {
    const data = req.body.data || [];

    let odd_numbers = [];
    let even_numbers = [];
    let alphabets = [];
    let special_characters = [];
    let sum = 0;

    data.forEach(item => {
      if (!isNaN(item)) {   
        let num = parseInt(item);
        if (num % 2 === 0) even_numbers.push(item.toString());
        else odd_numbers.push(item.toString());
        sum += num;
      } else if (/^[a-zA-Z]+$/.test(item)) {   
        alphabets.push(item.toUpperCase());
      } else {   
        special_characters.push(item);
      }
    });

    let concat_string = alphabets.join("").split("").reverse()
                        .map((ch, i) => i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase())
                        .join("");

    res.status(200).json({
      is_success: true,
      user_id: "lakshmi_venkat_01012000",        
      email: "lakshmivenkat2022@vitbhopal.ac.in",  
      roll_number: "22BCY10183",          
      odd_numbers: odd_numbers,
      even_numbers: even_numbers,
      alphabets: alphabets,
      special_characters: special_characters,
      sum: sum.toString(),
      concat_string: concat_string
    });

  } catch (err) {
    res.json({ is_success: false });
  }
});

app.listen(3000, () => console.log("✅ Server running on port 3000"));
