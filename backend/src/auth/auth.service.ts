import { BadRequestException, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt'
import { saltRounds } from '../constants/bcryptConstants';

@Injectable()
export class AuthService {
    constructor(private jwtService: JwtService, private prismaService: PrismaService) {}

    async logIn(user) {
        // TODO
        const userId = await this.authenticateUserLogIn(user.email, user.password)
        const payload = { sub: userId, email: user.email }
        return {access_token: await this.jwtService.signAsync(payload)}
    }

    async register(user) {
        const userData = await this.prismaService.user.findUnique({
            where: {email: user.email}
        })
        if (userData) throw new BadRequestException('email already used');

        return await this.prismaService.user.create({
            data: {
                email: user.email,
                password: await bcrypt.hash(user.password, saltRounds)
            },
            select: {
                id: true,
                email: true,
                createdAt: true,
            }
        })
    }

    async authenticateUserLogIn(userEmail, userPassword) {
        const userData = await this.prismaService.user.findUnique({
            where: {email: userEmail}
        })
        if (!userData) throw new BadRequestException('Invalid credentials');
        const passwordMatch = await bcrypt.compare(userPassword, userData.password);
        if (!passwordMatch) throw new BadRequestException('Invalid credentials');
        return userData.id
    }
}
