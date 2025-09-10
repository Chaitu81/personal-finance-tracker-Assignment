import auth from '../middleware/auth';
import { Router } from 'express';
import { createTransaction, listTransactions, getTransaction, updateTransaction, deleteTransaction } from '../controllers/transactionController';
const router = Router();
router.post('/', auth, createTransaction);
router.get('/', auth, listTransactions);
router.get('/:id', auth, getTransaction);
router.put('/:id', auth, updateTransaction);
router.delete('/:id', auth, deleteTransaction);
export default router;

import multer from 'multer';
const upload = multer({ dest: 'uploads/' });

router.get('/export/csv', auth, exportCSV);
router.post('/import/csv', auth, upload.single('file'), importCSV);
