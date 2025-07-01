import { Router, IRouter } from 'express';
import { firebaseAuth } from '../../middlewares/auth';
import usersRoutes from './users/users.routes';
import assistant from './assistant/assistant.routes';
import functionCallingRoutes from './functionCalling/functionCalling.routes';
import googleRoutes from './google/google.calendar.routes';

class ApiRoutes {
    public router: IRouter;

    constructor() {
        this.router = Router();
        this.setup();
    }

    private setup(): void {
        this.router.use('/assistant', firebaseAuth, assistant.router);
        this.router.use('/user', firebaseAuth, usersRoutes.router);
        this.router.use(
            '/functions',
            firebaseAuth,
            functionCallingRoutes.router
        );
        this.router.use('/calendar', firebaseAuth, googleRoutes.router);
    }
}

export default new ApiRoutes();
