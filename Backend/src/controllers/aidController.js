const prisma = require("../config/prisma");

// Get all aid requests
exports.getAidRequests = async (req, res) => {
  try {
    const requests = await prisma.aidRequest.findMany({
      include: { user: true },
    });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: "Failed to get aid requests" });
  }
};

// Create new aid request (user only)
exports.createAidRequest = async (req, res) => {
  try {
    const { type, description, location, urgent } = req.body;
    const userId = req.user.userId;

    const request = await prisma.aidRequest.create({
      data: {
        type,
        description,
        location,
        urgent,
        userId,
      },
    });

    res.status(201).json(request);
  } catch (error) {
    res.status(500).json({ message: "Failed to create aid request" });
  }
};

// Delete aid request (admin only)
exports.deleteAidRequest = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.aidRequest.delete({ where: { id: parseInt(id) } });
    res.json({ message: "Aid request deleted" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete aid request" });
  }
};
