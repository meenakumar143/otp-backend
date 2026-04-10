import express from "express";

const app = express();
app.use(express.json());

// temporary storage (later DB use chestam)
let otpStore = {};

// 🔹 Generate OTP
app.get("/otp", (req, res) => {
    const user = req.query.user;

    if (!user) {
        return res.json({ error: "User required" });
    }

    const otp = Math.floor(1000 + Math.random() * 9000);

    otpStore[user] = {
        otp,
        expiresAt: Date.now() + 30 * 1000 // 30 sec
    };

    res.json({
        user,
        otp,
        message: "OTP generated (valid 30 sec)"
    });
});

// 🔹 Verify OTP
app.post("/verify-otp", (req, res) => {
    const { user, otp } = req.body;

    const data = otpStore[user];

    if (!data) {
        return res.json({ error: "No OTP found" });
    }

    if (Date.now() > data.expiresAt) {
        return res.json({ error: "OTP expired" });
    }

    if (parseInt(otp) !== data.otp) {
        return res.json({ error: "Invalid OTP" });
    }

    res.json({ message: "OTP verified successfully ✅" });
});

app.listen(process.env.PORT || 3000, () => {
    console.log("Server running 🚀");
});