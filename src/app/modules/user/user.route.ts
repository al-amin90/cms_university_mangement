import { NextFunction, Request, Response, Router } from 'express'
import userController from './user.controller'
import { createStudentValidationSchema } from '../student/student.validate'
import validateRequest from '../../middlewares/validateRequest'
import { createFacultyValidationSchema } from '../faculty/faculty.validate'
import { createAdminValidationSchema } from '../admin/admin.validate'
import auth from '../../middlewares/auth'
import { USER_ROLE } from './user.constant'
import { changeStatusValidationSchema } from './user.validate'
import { upload } from '../../utils/sendImageToCloudinary'

const router = Router()

router.post(
  '/create-student',
  // auth(USER_ROLE.admin, USER_ROLE.faculty),

  upload.single('file'),
  (req: Request, res: Response, next: NextFunction) => {
    console.log(req.body)
    req.body = JSON.parse(req.body.data)
    next()
  },
  validateRequest(createStudentValidationSchema),
  userController.createStudent,
)

router.post(
  '/create-faculty',

  // auth(USER_ROLE.admin),
  upload.single('file'),
  (req: Request, res: Response, next: NextFunction) => {
    console.log(req.body)
    req.body = JSON.parse(req.body.data)
    next()
  },
  validateRequest(createFacultyValidationSchema),
  userController.createFaculty,
)

router.post(
  '/create-admin',

  // auth(USER_ROLE.admin),
  upload.single('file'),
  (req: Request, res: Response, next: NextFunction) => {
    console.log(req.body)
    req.body = JSON.parse(req.body.data)
    next()
  },
  validateRequest(createAdminValidationSchema),
  userController.createAdmin,
)

router.post(
  '/change-status/:id',
  auth('admin'),
  validateRequest(changeStatusValidationSchema),
  userController.changeStatus,
)

router.get('/me', auth('student', 'faculty', 'admin'), userController.getMe)

const userRouter = router
export default userRouter
