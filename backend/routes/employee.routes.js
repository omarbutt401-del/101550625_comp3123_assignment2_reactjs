const express = require('express');
const router = express.Router();
const employeeController = require('../controllers/employee.controller');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

router.use(auth);

router.post('/', upload.single('profilePicture'), employeeController.createEmployee);
router.get('/', employeeController.getEmployees);
router.get('/search', employeeController.searchEmployees); 
router.get('/:id', employeeController.getEmployeeById);
router.put('/:id', upload.single('profilePicture'), employeeController.updateEmployee);
router.delete('/:id', employeeController.deleteEmployee);

module.exports = router;