import mongoose from 'mongoose';
const TransactionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  amount: { type: Number, required: true }, // positive for income, negative for expense
  date: { type: Date, required: true },
  category: { type: String, required: true },
  notes: { type: String },
  createdAt: { type: Date, default: Date.now }
});
export default mongoose.model('Transaction', TransactionSchema);
