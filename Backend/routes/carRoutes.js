const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const {
  getCars, getCarById, createCar,
  updateCar, deleteCar, getFeaturedCars
} = require('../controllers/carController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// Multer setup — image upload ke liye
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

router.get('/', getCars);
router.get('/featured', getFeaturedCars);
router.get('/:id', getCarById);
router.post('/', protect, adminOnly, upload.array('images', 5), createCar);
router.put('/:id', protect, adminOnly, updateCar);
router.delete('/:id', protect, adminOnly, deleteCar);

module.exports = router;