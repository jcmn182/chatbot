import { Router } from 'express';
import FunctionCallingController from './functionCalling.controller';

class FunctionCallingRoutes {
    public router: Router = Router();

    constructor() {
        this.router.post(
            '/storeUserData',
            FunctionCallingController.storeUserData
        );

        this.router.post(
            '/scheduleMeeting',
            FunctionCallingController.createEventWithMeet
        );
    }
}

export default new FunctionCallingRoutes();
