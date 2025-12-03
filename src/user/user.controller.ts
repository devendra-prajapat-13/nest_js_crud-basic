import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { createUserSignUpDto } from './dto/user.signup.dto';
import { createLoginDto } from './dto/user.login.dto';
import { Roles } from 'src/auth/roles.decoraters';
import { AuthGuard } from 'src/auth/auth.guard';

@Controller('user')
export class UserController {
    constructor(private readonly userServices:UserService){}

    @Post("/signUp")
    async userSignUp(@Body() data:createUserSignUpDto){
        return this.userServices.signUp(data);
    }

    @Post("/login")
    async userLogin(@Body() data:createLoginDto){
        return this.userServices.signIn(data);
    }

    @Get("/getAllUsers")
    @UseGuards(AuthGuard)
    @Roles("admin")
    async getAllUser(){
        return this.userServices.getUser();
    }
}
