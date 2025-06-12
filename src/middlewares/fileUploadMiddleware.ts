import { Request, Response, NextFunction } from 'express';
import httpStatus from 'http-status';

import { ApiError } from '../modules/errors';
import { SUPPORTED_FILE_TYPES } from '../modules/assistant/assistant.interface';

export default function fileUploadMiddleware(fileName: string) {
    return (req: Request, res: Response, next: NextFunction) => {
        const statusCode = httpStatus.BAD_REQUEST;

        if (!req.files || !Object.keys(req.files).length) {
            throw new ApiError(statusCode, 'No files found');
        }

        const arrayFiles = req.files[fileName];

        if (!arrayFiles) {
            throw new ApiError(statusCode, `${fileName} must be provided`);
        }

        const files = Array.isArray(arrayFiles) ? arrayFiles : [arrayFiles];

        files.forEach((file) => {
            if (!SUPPORTED_FILE_TYPES[file.mimetype]) {
                throw new ApiError(
                    statusCode,
                    `${fileName} must be a supported file type (e.g., pdf or .docx)`
                );
            }
        });

        next();
    };
}
