import { Request, Response } from 'express';
import Transaction from '../models/Transaction';
import { AuthRequest } from '../middleware/auth';
export const createTransaction = async (req: AuthRequest, res: Response) => {
  try {
    const { title, amount, date, category, notes } = req.body;
    if (!title || amount === undefined || !date || !category) return res.status(400).json({ message: 'Missing fields' });
    const tx = await Transaction.create({ userId: req.userId, title, amount: Number(amount), date: new Date(date), category, notes });
    res.status(201).json(tx);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
export const listTransactions = async (req: AuthRequest, res: Response) => {
  try {
    const { startDate, endDate, category } = req.query;
    const filter: any = { userId: req.userId };
    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(String(startDate));
      if (endDate) filter.date.$lte = new Date(String(endDate));
    }
    if (category) filter.category = String(category);
    const txs = await Transaction.find(filter).sort({ date: -1 });
    res.json(txs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
export const getTransaction = async (req: AuthRequest, res: Response) => {
  try {
    const tx = await Transaction.findOne({ _id: req.params.id, userId: req.userId });
    if (!tx) return res.status(404).json({ message: 'Not found' });
    res.json(tx);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
export const updateTransaction = async (req: AuthRequest, res: Response) => {
  try {
    const tx = await Transaction.findOneAndUpdate({ _id: req.params.id, userId: req.userId }, req.body, { new: true });
    if (!tx) return res.status(404).json({ message: 'Not found' });
    res.json(tx);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
export const deleteTransaction = async (req: AuthRequest, res: Response) => {
  try {
    const tx = await Transaction.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!tx) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// CSV import/export
import { Parser } from 'json2csv';
import csvParser from 'csv-parser';
import fs from 'fs';
import path from 'path';

export const exportCSV = async (req: Request, res: Response) => {
  try {
    const txs = await Transaction.find({ userId: req.userId }).lean();
    const fields = ['title','amount','date','category'];
    const parser = new Parser({ fields });
    const csv = parser.parse(txs);
    res.header('Content-Type', 'text/csv');
    res.attachment('transactions.csv');
    return res.send(csv);
  } catch (err) {
    res.status(500).json({ error: 'Failed to export CSV' });
  }
};

export const importCSV = async (req: Request, res: Response) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  const results: any[] = [];
  try {
    fs.createReadStream(req.file.path)
      .pipe(csvParser())
      .on('data', (data) => results.push(data))
      .on('end', async () => {
        await Transaction.insertMany(results.map(r => ({
          title: r.title,
          amount: Number(r.amount),
          date: new Date(r.date),
          category: r.category,
          userId: req.userId
        })));
        fs.unlinkSync(req.file!.path);
        res.json({ message: 'CSV imported successfully', count: results.length });
      });
  } catch (err) {
    res.status(500).json({ error: 'Failed to import CSV' });
  }
};
