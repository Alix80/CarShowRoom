const Booking = require('../models/Booking');
const sendEmail = require('../utils/sendEmail');

const typeLabels = {
  test_drive: 'Test Drive Booking',
  enquiry:    'Dealer Enquiry',
  purchase:   'Purchase Request',
};

// ═══ Dealer ko email ═══
const dealerEmail = (booking, car) => `
  <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
    <div style="background: #000; padding: 20px; text-align: center;">
      <h1 style="color: #fff; margin: 0;">AutoElite</h1>
      <p style="color: #999; margin: 5px 0;">New ${typeLabels[booking.type]}</p>
    </div>
    <div style="padding: 30px; background: #f8f8f6;">
      <h2 style="color: #000;">New Request Received!</h2>
      <table style="width: 100%; border-collapse: collapse;">
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 10px; color: #666; font-weight: bold;">Type</td>
          <td style="padding: 10px; color: #000;">${typeLabels[booking.type]}</td>
        </tr>
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 10px; color: #666; font-weight: bold;">Customer</td>
          <td style="padding: 10px; color: #000;">${booking.name}</td>
        </tr>
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 10px; color: #666; font-weight: bold;">Email</td>
          <td style="padding: 10px; color: #000;">${booking.email}</td>
        </tr>
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 10px; color: #666; font-weight: bold;">Phone</td>
          <td style="padding: 10px; color: #000;">${booking.phone}</td>
        </tr>
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 10px; color: #666; font-weight: bold;">Car</td>
          <td style="padding: 10px; color: #000;">${car?.name} (${car?.brand})</td>
        </tr>
        ${booking.preferredDate ? `
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 10px; color: #666; font-weight: bold;">Preferred Date</td>
          <td style="padding: 10px; color: #000;">${booking.preferredDate}</td>
        </tr>` : ''}
        ${booking.message ? `
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 10px; color: #666; font-weight: bold;">Message</td>
          <td style="padding: 10px; color: #000;">${booking.message}</td>
        </tr>` : ''}
      </table>
      <div style="margin-top: 20px; padding: 15px; background: #000; border-radius: 8px; text-align: center;">
        <p style="color: #fff; margin: 0;">Login to admin panel to manage this booking</p>
      </div>
    </div>
  </div>
`;

// ═══ User ko confirmation email ═══
const userEmail = (booking, car) => `
  <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
    <div style="background: #000; padding: 20px; text-align: center;">
      <h1 style="color: #fff; margin: 0;">AutoElite</h1>
      <p style="color: #999; margin: 5px 0;">Request Confirmation</p>
    </div>
    <div style="padding: 30px; background: #f8f8f6;">
      <h2 style="color: #000;">Thank You, ${booking.name}! 🎉</h2>
      <p style="color: #666;">Aapki request successfully receive ho gayi hai.</p>
      <div style="background: #fff; border-radius: 12px; padding: 20px; margin: 20px 0; border: 1px solid #eee;">
        <h3 style="color: #000; margin-top: 0;">Booking Details</h3>
        <p><strong>Type:</strong> ${typeLabels[booking.type]}</p>
        <p><strong>Car:</strong> ${car?.name} (${car?.brand})</p>
        <p><strong>Price:</strong> PKR ${car?.price?.toLocaleString()}</p>
        ${booking.preferredDate ? `<p><strong>Date:</strong> ${booking.preferredDate}</p>` : ''}
      </div>
      <div style="background: #000; border-radius: 12px; padding: 20px; text-align: center;">
        <p style="color: #fff; margin: 0;">Hamara team <strong style="color: #facc15;">24 hours</strong> mein aap se rabta karega!</p>
        <p style="color: #999; margin: 10px 0 0;">📞 +92 300 1234567</p>
      </div>
    </div>
    <div style="padding: 15px; text-align: center; background: #eee;">
      <p style="color: #999; font-size: 12px; margin: 0;">© 2024 AutoElite — Pakistan's Premier Car Showroom</p>
    </div>
  </div>
`;

// ═══ Create Booking ═══
const createBooking = async (req, res) => {
  try {
    const booking = await Booking.create({
      ...req.body,
      user: req.user._id,
    });

    await booking.populate('car', 'name brand price');
    const car = booking.car;

    // Dealer ko email
    await sendEmail({
      to: process.env.EMAIL_USER,
      subject: `🚗 New ${typeLabels[booking.type]} — ${car?.name}`,
      html: dealerEmail(booking, car),
    });

    // User ko confirmation
    await sendEmail({
      to: booking.email,
      subject: `✅ Request Confirmed — AutoElite`,
      html: userEmail(booking, car),
    });

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ═══ User ki bookings ═══
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('car', 'name brand price images category')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ═══ Admin sab bookings ═══
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('car', 'name brand price')
      .populate('user', 'name email phone')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ═══ Admin status update ═══
const updateBookingStatus = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    ).populate('car', 'name brand price')
     .populate('user', 'name email');

    if (!booking) return res.status(404).json({ message: 'Booking nahi mili' });

    // Confirm hone pe user ko email
    if (req.body.status === 'confirmed') {
      await sendEmail({
        to: booking.user.email,
        subject: `🎉 Booking Confirmed — AutoElite`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: #000; padding: 20px; text-align: center;">
              <h1 style="color: #fff;">AutoElite</h1>
            </div>
            <div style="padding: 30px; background: #f8f8f6;">
              <h2 style="color: #000;">Mubarak Ho ${booking.user.name}! 🎉</h2>
              <p style="color: #666;">Aapki <strong>${typeLabels[booking.type]}</strong> confirm ho gayi!</p>
              <div style="background: #000; border-radius: 12px; padding: 20px; text-align: center; margin-top: 20px;">
                <p style="color: #fff;">Car: <strong style="color: #facc15;">${booking.car?.name}</strong></p>
                <p style="color: #999;">Hamara team jald aap se rabta karega!</p>
                <p style="color: #999;">📞 +92 300 1234567</p>
              </div>
            </div>
          </div>
        `,
      });
    }

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ═══ Cancel booking ═══
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { status: 'cancelled' },
      { new: true }
    );
    if (!booking) return res.status(404).json({ message: 'Booking nahi mili' });
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// ═══ Dealer bookings ═══
const getDealerBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('car', 'name brand price images category')
      .populate('user', 'name email phone')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createBooking, getMyBookings,
  getAllBookings, updateBookingStatus, cancelBooking, getDealerBookings
};