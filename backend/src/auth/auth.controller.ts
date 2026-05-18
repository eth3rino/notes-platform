import { Body, Controller, Post } from '@nestjs/common';
import { UserDto } from './dto/user.dto';
import { AuthService } from './auth.service';
import { Public } from './public.decorator';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) {}

    @Public()
    @Post('login')
    logIn(@Body() user: UserDto){
        return this.authService.logIn(user)
    }
 
    @Public()
    @Post('register')
    register(@Body() user: UserDto){
        return this.authService.register(user)
    }
}
