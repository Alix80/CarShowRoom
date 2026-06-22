const Car = require('../models/Car');

// Sab cars lao
const getCars = async (req, res) => {
  try {
    const { brand, category, minPrice, maxPrice, search } = req.query;
    let filter = {};

    if (brand) filter.brand = brand;
    if (category) filter.category = category;
    if (search) filter.name = { $regex: search, $options: 'i' };
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    const cars = await Car.find(filter).sort({ createdAt: -1 });
    res.json(cars);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Single car
const getCarById = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) return res.status(404).json({ message: 'Car nahi mili' });
    res.json(car);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Car add karo (admin)
const createCar = async (req, res) => {
  try {
    const images = req.files ? req.files.map(f => f.filename) : [];
    const car = await Car.create({ ...req.body, images });
    res.status(201).json(car);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Car update karo (admin)
const updateCar = async (req, res) => {
  try {
    const car = await Car.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!car) return res.status(404).json({ message: 'Car nahi mili' });
    res.json(car);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Car delete karo (admin)
const deleteCar = async (req, res) => {
  try {
    const car = await Car.findByIdAndDelete(req.params.id);
    if (!car) return res.status(404).json({ message: 'Car nahi mili' });
    res.json({ message: 'Car delete ho gayi' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Featured cars
const getFeaturedCars = async (req, res) => {
  try {
    const cars = await Car.find({ isFeatured: true }).limit(6);
    res.json(cars);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getCars, getCarById, createCar, updateCar, deleteCar, getFeaturedCars };