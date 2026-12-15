import {Router} from 'express';
import{register} from '../controllers/authController';
import { validateRegistrationRegex ,sanitizeInputData} from '../middleware/SecurityValidation';

const router= Router();

router.post('/register', sanitizeInputData, validateRegistrationRegex, register);

export default router;