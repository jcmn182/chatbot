import axios, { AxiosInstance, AxiosResponse } from 'axios';

import ApiError from '../../../errors/ApiError';

class OpenAI {
    client: AxiosInstance;

    constructor(apiKey: string) {
        this.client = axios.create({
            baseURL: 'https://api.openai.com/v1',
            headers: {
                Authorization: `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
            },
        });
    }

    public async getEmbedding(text: string | string[]): Promise<string> {
        const response: AxiosResponse<any, any> = await this.client.post(
            '/embeddings',
            {
                input: text,
                model: 'text-embedding-ada-002',
            }
        );

        if (response.status === 200) {
            return response.data.data[0].embedding;
        }
        throw new ApiError(
            response.status,
            `Failed to get embedding. Status code: ${response.status}`
        );
    }
}

export default OpenAI;
