const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors()); // อนุญาตให้ Frontend เรียกใช้ API ได้

app.get('/api/user-info', (req, res) => {
    res.json({
        name: "สิธินนท์",
        surname: "นามสกุลของคุณ", // ใส่ชื่อนามสกุลจริงของคุณที่นี่
        studentId: "6604101388"
    });
});

app.listen(port, () => {
    console.log(`Backend service running at http://localhost:${port}`);
});