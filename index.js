const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const FULL_NAME = "charu_sharma";   // change if needed
const DOB = "03082003";             // change to your DOB DDMMYYYY
const EMAIL = "charu@email.com";    // change
const ROLL_NUMBER = "221099XXXX";   // change

// Health check API
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "Server is running 🚀"
    });
});

// BFHL POST API
app.post("/bfhl", (req, res) => {
    try {
        const data = req.body.data;

        if (!Array.isArray(data)) {
            return res.status(400).json({
                is_success: false,
                message: "Invalid input. Send array in 'data'"
            });
        }

        let even_numbers = [];
        let odd_numbers = [];
        let alphabets = [];
        let special_characters = [];
        let sum = 0;
        let concat_string = "";

        data.forEach(item => {
            if (!isNaN(item)) {
                const num = Number(item);
                sum += num;
                num % 2 === 0 ? even_numbers.push(item) : odd_numbers.push(item);
            }
            else if (/^[a-zA-Z]+$/.test(item)) {
                alphabets.push(item.toUpperCase());
                concat_string += item;
            }
            else {
                special_characters.push(item);
            }
        });

        // Reverse alternating caps
        concat_string = concat_string
            .split("")
            .reverse()
            .map((char, i) => i % 2 === 0 ? char.toUpperCase() : char.toLowerCase())
            .join("");

        res.status(200).json({
            is_success: true,
            user_id: `${FULL_NAME}_${DOB}`,
            email: EMAIL,
            roll_number: ROLL_NUMBER,
            odd_numbers,
            even_numbers,
            alphabets,
            special_characters,
            sum: sum.toString(),
            concat_string
        });

    } catch (error) {
        res.status(500).json({
            is_success: false,
            message: "Server Error"
        });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
