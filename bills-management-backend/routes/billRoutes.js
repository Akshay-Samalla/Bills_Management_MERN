import express from 'express';
import multer from 'multer';
import * as billController from '../controllers/billController.js';

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + '-' + uniqueSuffix + '-' + file.originalname);
  }
});

const upload = multer({ storage });

router.post('/', upload.single('image'), billController.createBill);
router.get('/', billController.getAllBills);
router.get('/user/:user_id', billController.getUserBills);
router.get('/:id', billController.getBillById);
router.put('/:id', billController.updateBill);
router.patch('/:id/status', billController.updateBillStatus);
router.delete('/:id', billController.deleteBill);

export default router;
