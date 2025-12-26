const prisma = require("../config/prisma");

// Get all disasters
exports.getDisasters = async (req, res) => {
  const disasters = await prisma.disaster.findMany();
  res.json(disasters);
};

// Create new disaster
exports.createDisaster = async (req, res) => {
  const { title, description, location, status } = req.body;
  const disaster = await prisma.disaster.create({
    data: { title, description, location, status },
  });
  res.status(201).json(disaster);
};

// Update disaster
exports.updateDisaster = async (req, res) => {
  const { id } = req.params;
  const { title, description, location, status } = req.body;
  const disaster = await prisma.disaster.update({
    where: { id: parseInt(id) },
    data: { title, description, location, status },
  });
  res.json(disaster);
};

// Delete disaster
exports.deleteDisaster = async (req, res) => {
  const { id } = req.params;
  await prisma.disaster.delete({ where: { id: parseInt(id) } });
  res.json({ message: "Disaster deleted" });
};
