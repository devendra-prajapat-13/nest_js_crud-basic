import { BadRequestException, CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';
import { Reflector } from '@nestjs/core';
import { Roles_Key } from './roles.decoraters';
import jwt, { JwtPayload } from "jsonwebtoken"
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private reflector:Reflector){}
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const requiredRoles = this.reflector.getAllAndOverride(Roles_Key,[
      context.getHandler(),
      context.getClass(),
    ])
    if(!requiredRoles) return true;
    const request = context.switchToHttp().getRequest();
    const token = request.headers.authorization.split(" ")[1]
    if(!token) throw new BadRequestException("no token provided");
    const user  = jwt.verify(token,process.env.secrateKey as string) as JwtPayload
    request.user = user;
    const hasRole = requiredRoles.includes(user.role);
    return hasRole;
  }

}
