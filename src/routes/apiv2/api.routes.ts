import { Router, IRouter } from 'express';

import { firebaseAuth } from '../../middlewares/auth';
import usersRoutes from './users/users.routes';
import assistant from './assistant/assistant.routes';
import googleRoutes from './google/google.routes';

class ApiRoutes {
    public router: IRouter;

    constructor() {
        this.router = Router();
        this.setup();
    }

    private setup(): void {
        this.router.use('/assistant', firebaseAuth, assistant.router);
        this.router.use('/users', usersRoutes.router);
        this.router.use('/google', googleRoutes.router);
    }
}

export default new ApiRoutes();
