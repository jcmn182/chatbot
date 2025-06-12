import { Request, Response } from 'express';
import httpStatus from 'http-status';
import { Types } from 'mongoose';

import { INewClient } from '../../../modules/functionCalling/functionCalling.interfaces';
import FunctionCallingServices from '../../../modules/functionCalling/functionCalling.service';

class FunctionCallingController {
    public static async storeUserData(
        req: Request,
        res: Response
    ): Promise<void> {
        const userId = new Types.ObjectId(req!.headers!.userid as string);

        const { name, email, number } = req.body;

        const newClient: INewClient = {
            name,
            email: email || '',
            number: number || '',
        };

        const newClientSaved = await FunctionCallingServices.storeClientsData(
            userId,
            newClient
        );

        res.status(httpStatus.CREATED).json({
            status: 'success',
            data: newClientSaved,
        });
    }
}

export default FunctionCallingController;
