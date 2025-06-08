// eslint-disable-next-line @typescript-eslint/no-unused-vars
import * as express from 'express';
import { Types } from 'mongoose';

export interface File {
    name: string;
    data: Data;
    size: number;
    encoding: string;
    tempFilePath: string;
    truncated: boolean;
    mimetype: string;
    md5: string;
    type: string;
}

declare global {
    namespace Express {
        interface Response {
            respond: (data: any, status: number) => void;
        }
        interface Request {
            userId: Types.ObjectId;
            metadata: any;
            files?: { [key: string]: File };
        }
    }
}
