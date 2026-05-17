import { StringValue } from 'ms';

export const jwtConstants = {
    secret: process.env.JWT_SECRET as string,
    expiresIn: process.env.JWT_EXPIRES_IN as StringValue
}