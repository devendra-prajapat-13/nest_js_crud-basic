import { IsEmail, isNotEmpty, IsNotEmpty, MinLength,MaxLength} from "class-validator";

export class createUserSignUpDto{
     @IsNotEmpty()
     name:string;

     @IsNotEmpty()
     @IsEmail({},{message:"email should be valid"})
     email:string

  @IsNotEmpty()
  @MinLength(6, { message: "minimum length should be 6" })
  @MaxLength(12, { message: "max length should be 12" })
  password: string;

  @IsNotEmpty()
  @MinLength(10, { message: "contact must be 10 digits" })
  @MaxLength(10, { message: "contact must be 10 digits" })
  contact: string;

     @IsNotEmpty()
     role:string
}

