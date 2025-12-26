const express = require("express");
const router = express.Router();
const aidController = require("../controllers/aidController");
const { authenticate, authorize } = require("../middleware/authMiddleware");

// Public: get all aid requests
router.get("/", aidController.getAidRequests);

// Authenticated users can create requests
router.post("/", authenticate, aidController.createAidRequest);

// Admins can delete requests
router.delete("/:id", authenticate, authorize("ADMIN"), aidController.deleteAidRequest);

module.exports = router;
