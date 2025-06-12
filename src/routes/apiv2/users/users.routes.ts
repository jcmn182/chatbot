import { Router } from 'express';
import UserController from './users.controller';
import { CreateUserValidations } from '../../../modules/user/user.validation';

class UserRoutes {
    public router: Router = Router();

    constructor() {
        this.router.post(
            '/',
            CreateUserValidations(),
            UserController.create
        );
    }
}

export default new UserRoutes();
