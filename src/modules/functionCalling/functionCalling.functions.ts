import { Request, Response } from 'express';
import functionDefinition from './functionCalling.definitions';
import { ApiError } from '../errors';

class FunctionCalling {
    public static getFunctions() {
        return functionDefinition;
    }

    public static availableFunctions() {
        return {
            get_calls: FunctionCalling.getCalls,
        };
    }

    public static async getCalls(params: any, req: Request, res: Response) {
        try {
            req.params = { skill: params.skill };
            req.query = params;
            const { data }: any = await CallsController.getCalls(req, res);
            return data.data[0];
        } catch (error: any) {
            throw new ApiError(error.status, error.message);
        }
    }
}

export default FunctionCalling;
