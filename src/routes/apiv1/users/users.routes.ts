import { Router } from 'express';
import UserController from './users.controller';
import { CreateUserValidations } from '../../../modules/user/user.validation';
import catchAsync from '../../../modules/common/plugins/catchAsync';

class UserRoutes {
    public router: Router = Router();

    constructor() {
        this.router.post('/', CreateUserValidations(), UserController.create);

        this.router.post(
            '/calendar/google/connect',
            catchAsync(UserController.connectGoogleCalendar)
        );
    }
}

export default new UserRoutes();
