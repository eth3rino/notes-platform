import { Controller, Post } from '@nestjs/common';

@Controller('auth')
export class AuthController {

    @Post('login')
    login(user){
        // TODO
        // Validate user structure

        // 
    }

    register(user){
        // TODO
        // Validate user structure

        // check for incompatibilities/overriding

        // create new user in db

        // return
    }
}
