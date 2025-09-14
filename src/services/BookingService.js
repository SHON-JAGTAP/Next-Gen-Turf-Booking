const Booking = require('../models/booking');
const TurfSlot = require('../models/TurfSlot');

class BookingService {
  // Example: Create a Booking and mark slot as booked
  static async createBooking(bookingData) {
    // Validate slot availability
    const slot = await TurfSlot.findById(bookingData.slot_id);
    if (slot.status !== 'available') {
      throw new Error('Slot not available.');
    }
    // Create booking
    const booking = await Booking.create(bookingData);
    // Mark slot as booked
    await TurfSlot.updateById(bookingData.slot_id, { ...slot, status: 'booked' });
    return booking;
  }

  static async cancelBooking(id) {
    const booking = await Booking.findById(id);
    if (!booking) throw new Error('Booking not found');
    // Mark slot as available (implement as needed)
    await TurfSlot.updateById(booking.slot_id, { status: 'available' });
    // Remove booking (implement as needed)
    // await Booking.deleteById(id);
    return { message: 'Booking cancelled and slot released.' };
  }
}

module.exports = BookingService;
