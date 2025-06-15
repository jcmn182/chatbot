import { Types } from 'mongoose';
import { INewClient } from './functionCalling.interfaces';
import Assistant from '../assistant/assistant.model';

class FunctionCallingServices {
    public static async storeClientsData(
        userId: Types.ObjectId,
        newClient: INewClient
    ) {
        console.log('Storing new client data:', newClient);
        const assistant = await Assistant.findOne({ userId });
        if (!assistant!.clients) {
            assistant!.clients = [];
        }
        assistant!.clients.push(newClient);

        await assistant!.save();
    }
}

export default FunctionCallingServices;
