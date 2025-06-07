/* eslint-disable import/no-extraneous-dependencies */
import { google, Auth } from 'googleapis';
import { OAuth2Client } from 'google-auth-library';

const SCOPES = [
    'https://www.googleapis.com/auth/calendar',
    'https://www.googleapis.com/auth/calendar.events',
];

class GoogleOAuthService {
    private static clientId = process.env.GOOGLE_OAUTH_CLIENT_ID!;

    private static clientSecret = process.env.GOOGLE_OAUTH_CLIENT_SECRET!;

    private static redirectUri = process.env.GOOGLE_OAUTH_REDIRECT_URI!;

    public static createClient(): OAuth2Client {
        return new google.auth.OAuth2(
            this.clientId,
            this.clientSecret,
            this.redirectUri
        );
    }

    public static generateAuthUrl(): string {
        return this.createClient().generateAuthUrl({
            access_type: 'offline',
            scope: SCOPES,
            prompt: 'consent',
        });
    }

    public static async exchangeCodeForTokens(
        code: string
    ): Promise<Auth.Credentials> {
        const client = this.createClient();
        const { tokens } = await client.getToken(code);
        return tokens;
    }

    public static fromRefreshToken(refreshToken: string): OAuth2Client {
        const client = this.createClient();
        client.setCredentials({ refresh_token: refreshToken });
        return client;
    }
}

export default GoogleOAuthService;
