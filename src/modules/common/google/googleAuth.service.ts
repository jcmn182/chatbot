// services/GoogleOAuthService.ts
import { google } from 'googleapis';
import config from 'config';

class GoogleOAuthService {
    static getOAuthClient(redirectUri: string) {
        return new google.auth.OAuth2(
            config.get<string>('google.clientId'),
            config.get<string>('google.clientSecret'),
            redirectUri
        );
    }

    static async fromTokens(
        accessToken: string,
        refreshToken: string,
        redirectUri: string
    ) {
        const client = this.getOAuthClient(redirectUri);
        client.setCredentials({
            access_token: accessToken,
            refresh_token: refreshToken,
        });
        return client;
    }

    static async getPrimaryCalendar(client: any) {
        const calendar = google.calendar({ version: 'v3', auth: client });
        const { data } = await calendar.calendars.get({
            calendarId: 'primary',
        });
        return data;
    }
}

export default GoogleOAuthService;
