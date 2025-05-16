import {createUser} from '../controllers/user';
import {topReviews} from  '../controllers/topRated'
import {ordersSummary} from  '../controllers/ordersSummary'
import {vendorsSales} from    '../controllers/vendorsSales'
import {getLatestReviews} from  '../controllers/reviews'
import { Router } from 'express';
const router = Router();
router.post('/user', createUser);
router.get('/topReviews',topReviews)
router.post('/ordersSummary/:id',ordersSummary)
router.get('/vendorsSales',vendorsSales)
router.get('/reviews/recent',getLatestReviews)

export default router;
