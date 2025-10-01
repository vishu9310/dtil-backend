const express = require("express")
const router = express.Router();
const { createTalent } = require('../controller/Talent')

const multer = require('multer');

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ storage: storage });


router.post('/create', upload.single('resume'),createTalent);

module.exports = router;