// server/cron/reminderCron.js
const cron = require('node-cron');
const Reminder = require('../models/Reminder');

module.exports = (io) => {
  cron.schedule('*/30 * * * * *', async () => {
    const now = new Date();
    const reminders = await Reminder.find({ sent: false, targetAt: { $lte: now } }).populate('user');
    for (const r of reminders) {
      // emit via socket to user room (user._id)
      io.to(r.user._id.toString()).emit('reminder', {
        id: r._id, title: r.title, message: r.message, targetAt: r.targetAt
      });
      r.sent = true;
      await r.save();
    }
  });
}
