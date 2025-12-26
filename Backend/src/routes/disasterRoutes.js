const express = require("express");
const router = express.Router();
const disasterController = require("../controllers/disasterController");
const { authenticate, authorize } = require("../middleware/authMiddleware");

// Public: view disasters
router.get("/", disasterController.getDisasters);

// Admin-only routes
router.post("/", authenticate, authorize("ADMIN"), disasterController.createDisaster);
router.put("/:id", authenticate, authorize("ADMIN"), disasterController.updateDisaster);
router.delete("/:id", authenticate, authorize("ADMIN"), disasterController.deleteDisaster);

module.exports = router;
