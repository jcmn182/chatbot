import { IHeaders } from '../../../../assistant/assistant.interface';
import connectionAssistant from '../../connectionAssistant';

async function sendToApi(endpoint: string, headers: IHeaders, body: any) {
    try {
        const { data } = await connectionAssistant.post(endpoint, body, {
            headers,
        });
        return data;
    } catch (error: any) {
        return { error: `API request failed, Error:${error.response.data}` };
    }
}

async function storeUserData(arg: any, headers: IHeaders) {
    const endpoint = '/assistant/v1/functions/storeUserData';
    const response = await sendToApi(endpoint, headers, arg);
    return response;
}

const functionsDefinitions = {
    storeUserData,
};

export default functionsDefinitions;
