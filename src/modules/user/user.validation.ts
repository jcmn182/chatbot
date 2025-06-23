/* eslint-disable */

import { body, checkExact } from 'express-validator';
import createValidation from '../common/plugins/createValidator';

export function CreateUserValidations() {
    return createValidation([
        body('name')
            .exists()
            .isString()
            .withMessage('name is required and must be a string.'),
        body('email')
            .exists()
            .isEmail()
            .withMessage(
                'email is required and must be a valid email address.'
            ),
        body('password')
            .exists()
            .isLength({ min: 6 })
            .withMessage(
                'Password is required and must be at least 6 characters long.'
            )
            .matches(/[A-Z]/)
            .withMessage('Password must contain at least one capital letter.'),
        body('timeZone')
            .exists()
            .isString()
            .withMessage('timeZone is required and must be a string.'),
        body('createAt')
            .optional()
            .isISO8601()
            .withMessage('createAt at must be a valid ISO 8601 date'),
    ]);
}


export function UpdateUserValidations() {
    return createValidation([
        checkExact(
            [
                body('refreshToken')
                    .exists()
                    .withMessage('refreshToken is required'),
                body('accessToken')
                    .exists()
                    .withMessage('accessToken is required'),
                body('redirectUri')
                    .exists()
                    .withMessage('redirectUri is required'),
            ],
            {
                message:
                    'Invalid field, just refreshToken, accessToken, startAt and redirectUri are valid fields.',
            }
        ),
    ]);
}