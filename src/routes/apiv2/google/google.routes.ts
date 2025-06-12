import { Router } from 'express';

import GoogleController from './google.controller';

class GoogleCalendarRoutes {
    public router: Router = Router();

    constructor() {
        this.router.post('/calendar/event', GoogleController.insertEvent);
        this.router.post(
            '/calendar/availability',
            GoogleController.getFreeBusy
        );
        this.router.get('/calendar/events', GoogleController.listEvents);
        this.router.post('/calendar/create', GoogleController.createCalendar);
    }
}

export default new GoogleCalendarRoutes();
