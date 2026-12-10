// Asosiy qoida: yangi vaqt hozirgi va avvalgi vaqtdan keyin bo‘lishi shart.
export function reschedule(order, newTime, now = new Date()) {
  const next = new Date(newTime);
  const reject = (reason) => ({ ok: false, reason, order });

  if (order.status !== 'failed') return reject('Faqat bajarilmagan yetkazish ko‘chiriladi.');
  if (!newTime || Number.isNaN(next.getTime())) return reject('Yangi vaqtni kiriting.');
  if (next <= now || next <= new Date(order.time))
    return reject('Hozirgi va avvalgi vaqtdan keyingi vaqtni tanlang.');

  return {
    ok: true,
    order: {
      ...order,
      status: 'rescheduled',
      time: newTime,
      history: [...order.history, { from: order.time, to: newTime }],
    },
  };
}
