const express = require("express");
const foodController = require("../controllers/foodController");
const multer = require("multer");
const path = require("path");

const router = express.Router();

const upload = multer({
    storage: multer.diskStorage({
        destination: "./uploads",
        filename:(req, file, cb) => {
   cb(null, Date.now() + path.extname(file.originalname));
        }
    })
})

router.post("/add", upload.single("image"), foodController.foodCreate);
router.get("/list", foodController.foodList);
router.post("/remove", foodController.removeFood);

module.exports = router;