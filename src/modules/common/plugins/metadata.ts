import { Request, Response, NextFunction } from 'express';

export function paramsToMetadata(
    req: Request,
    _res: Response,
    next: NextFunction
) {
    const { params } = req;
    req.metadata = params;
    next();
}

export default paramsToMetadata;
