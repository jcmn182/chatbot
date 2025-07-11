import { Router } from 'express';
import GoogleCalendarController from './google.calendar.controller';

class GoogleCalendarRoutes {
    public router: Router = Router();

    constructor() {
        this.router.post('/create', GoogleCalendarController.createCalendar);

        this.router.get('/', GoogleCalendarController.getCalendars);

        this.router.post(
            '/event',
            GoogleCalendarController.createEventWithMeet
        );
    }
}

export default new GoogleCalendarRoutes();
