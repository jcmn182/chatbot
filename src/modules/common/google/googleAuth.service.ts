// services/GoogleOAuthService.ts
import { google } from 'googleapis';
import config from 'config';
import httpStatus from 'http-status';
import { ApiError } from '../../errors';
import { RE_DIRECT_URI } from './google.interface';

class GoogleOAuthService {
    static getOAuthClient(redirectUri: string) {
        return new google.auth.OAuth2(
            config.get<string>('google.clientId'),
            config.get<string>('google.clientSecret'),
            redirectUri
        );
    }

    static async exchangeAuthCode(authCode: string, redirectUri: string) {
        const client = this.getOAuthClient(redirectUri);
        const { tokens } = await client.getToken(authCode);

        if (!tokens.access_token || !tokens.refresh_token) {
            throw new ApiError(
                httpStatus.CONFLICT,
                'Missing access_token or refresh_token'
            );
        }

        client.setCredentials(tokens);
        return { client, tokens };
    }

    static async getClient(refreshToken: string) {
        const client = this.getOAuthClient(RE_DIRECT_URI);
        client.setCredentials({
            refresh_token: refreshToken,
        });
        return client;
    }
}

export default GoogleOAuthService;
