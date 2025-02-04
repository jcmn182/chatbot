import { IHeaders } from '../../../../assistant/assistant.interface';
import connectionAssistant from '../../connectionAssistant';

export async function sendToMotiv8(endpoint: string, headers: IHeaders) {
    try {
        const { data } = await connectionAssistant.get(endpoint, {
            headers: { ...headers },
        });
        return data;
    } catch (error: any) {
        return error.response.data;
    }
}

async function createAppointment(arg: any, headers: IHeaders) {
    console.log('createAppointment', arg);

}

async function sendEmail(arg: any, headers: IHeaders) {
    console.log('sendEmail', arg);

}

async function createAnalysis(arg: any, headers: IHeaders) {
    console.log('arg', arg);
}

const functionsDefinitions = {
    doCreateAppointment: createAppointment,
    doNotification: sendEmail,
    doAnalysis: createAnalysis,
};

export default functionsDefinitions;
