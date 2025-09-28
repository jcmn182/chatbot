/* eslint-disable */

import { body, checkExact } from 'express-validator';
import createValidation from '../common/plugins/createValidator';
import { ApiError } from '../errors';

function isValidTimeZone(tz) {
    try {
      Intl.DateTimeFormat(undefined, { timeZone: tz });
      return true; 
    } catch {
      throw new ApiError(400, 'Invalid timeZone provided.'); // ❌ throw here
    }
  };

export function CreateUserValidations() {
    return createValidation([
        checkExact(
            [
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
                .withMessage('Password must contain at least one capital letter.')
                .matches(/[!@#$%^&*(),.?":{}|<>]/)
                .withMessage('Password must contain at least one special character.'),
            body('timeZone')
                .exists()
                .isString()
                .withMessage('timeZone is required and must be a string.')
                .custom(isValidTimeZone),
            ],
            {
                message:
                    'Invalid field, just name, email, password, and timeZone and valid fields.',
            }
        ),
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