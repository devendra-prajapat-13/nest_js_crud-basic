import { IsEmail, IsNotEmpty ,MinLength,MaxLength} from "class-validator";

export class createLoginDto{
    @IsNotEmpty()
     @IsEmail({},{message:"email should be valid"})
     email:string

      @IsNotEmpty()
       @MinLength(6, { message: "minimum length should be 6" })
       @MaxLength(12, { message: "max length should be 12" })
       password: string;

}
