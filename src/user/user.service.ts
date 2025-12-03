import { BadRequestException, ConflictException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schema/user.schema';
import { Model } from 'mongoose';
import { createUserSignUpDto } from './dto/user.signup.dto';
import bcrypt from "bcrypt";
import { userInterface } from './interface/user.interface';
import { createLoginDto } from './dto/user.login.dto';
import jwt from "jsonwebtoken";
@Injectable()
export class UserService{
    constructor(@InjectModel(User.name) private userModel:Model<User>){}

    async signUp(userData:createUserSignUpDto):Promise<{message:string,newUser:userInterface}>{
       try{
           
            const user = await this.userModel.findOne({email:userData.email});
            if(user) throw new ConflictException("user is already exist ");

            const saltKey = await bcrypt.genSalt(12);
            const hashpassword = await bcrypt.hash(userData.password,saltKey);
            const newUser = await this.userModel.create({
                name:userData.name,
                email:userData.email,
                password:hashpassword,
                contact:userData.contact,
                role:userData.role
            })

            if(!newUser) throw new BadRequestException("user not created");
            return {message:"User created ",newUser};
       }
       catch(err){
          console.log(err);
          throw new InternalServerErrorException("internal server error ");
       }
    }

    async signIn(data:createLoginDto):Promise<{message:string,user:userInterface,token:string}>{
        try{
             const user = await this.userModel.findOne({email:data.email});
             if(!user) throw new NotFoundException("user not found ");
             
             const compare = await bcrypt.compare(data.password,user.password);
             if(!compare) throw new BadRequestException("Invalid credentails");
             const token = generateToken(user._id,user.email,user.role);
             return {message:"userLoggedIn",user,token};
        }
        catch(err)
        {
            console.log(err);
            throw new InternalServerErrorException("Internal server error");
        }
    }

    async getUser(){
        try{
             const users = await this.userModel.find();
             console.log("users = ",users);
             if(!users) throw new NotFoundException("usersnotfound");
             return {message:"users founds",users};
        }
        catch(err){
            console.log(err);
            throw new InternalServerErrorException("internal server error ");
        }
    }
}

const generateToken = (userId:any,email:string,role:string)=>{
    const payload = {userId:userId,email:email,role:role};
    const token =  jwt.sign(payload, process.env.secrateKey as string, {expiresIn:"1d"});
    return token;
}

