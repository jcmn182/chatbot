import OpenAI from 'openai';

export interface GetChatResponseParams {
    message?: string;
    apiKey: string;
    chatModel: string;
    tools?: any[];
    function_call?: 'auto' | 'none';
    messages?: OpenAI.Chat.Completions.ChatCompletionMessageParam[];
}

export enum ModelTypes {
    gpt35Turbo = 'gpt-3.5-turbo',
    gpt35Turbo0301 = 'gpt-3.5-turbo-0301',
    gpt4 = 'gpt-4',
    gpt40314 = 'gpt-4-0314',
}

export interface INewClient {
    name: string;
    email: string | '';
    number: string | '';
}
