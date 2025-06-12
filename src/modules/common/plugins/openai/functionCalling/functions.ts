import { IHeaders } from '../../../../assistant/assistant.interface';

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
