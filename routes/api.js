
const express = require("express");
const router = express.Router();

const authorController = require("../controller/authorController");
const komikController = require("../controller/komikController");
const genreController = require("../controller/genreController");

const authMiddleware = require("../middleware/authMiddleware");
const uploadMiddleware = require("../middleware/uploadMiddleware");

router.post("/register", authorController.register);
router.post("/login", authorController.login);

router.get("/genre", authMiddleware, genreController.getAll);
router.post("/genre", authMiddleware, genreController.create);
router.put("/genre/:id", authMiddleware, genreController.update);
router.delete("/genre/:id", authMiddleware, genreController.remove);

router.get("/komik", authMiddleware, komikController.getAll);
router.post("/komik", authMiddleware, uploadMiddleware.single("image"), komikController.create);
router.put("/komik/:id", authMiddleware, komikController.update);
router.delete("/komik/:id", authMiddleware, komikController.remove);

module.exports = router;
