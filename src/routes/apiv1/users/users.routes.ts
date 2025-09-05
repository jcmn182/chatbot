import { Router } from 'express';
import UserController from './users.controller';
import { CreateUserValidations } from '../../../modules/user/user.validation';
import catchAsync from '../../../modules/common/plugins/catchAsync';
import { firebaseAuth } from '../../../middlewares/auth';

class UserRoutes {
    public router: Router = Router();

    constructor() {
        this.router.post('/', CreateUserValidations(), UserController.create);

        this.router.post(
            '/calendar/google/connect',
            firebaseAuth,
            catchAsync(UserController.connectGoogleCalendar)
        );
    }
}

export default new UserRoutes();
