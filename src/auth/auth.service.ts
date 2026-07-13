import { Injectable, UnauthorizedException } from '@nestjs/common';
import { EmployeeLogin } from 'src/common/employee.dto';
import { Employee } from 'src/common/employee.schema';
import { UserService } from 'src/user/user.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
       constructor(private readonly userService: UserService, private readonly jwtService: JwtService) { }

       async register(employeedto: Employee): Promise<Employee> {
              const { password } = employeedto
              const saltRound = 10
              const hashPassword = await bcrypt.hash(password, saltRound)
              return this.userService.register({ ...employeedto, password: hashPassword })
       }

       async login(loginDto: EmployeeLogin): Promise<any> {
              const employee = await this.userService.login(loginDto);
              if (!employee) {
                     throw new UnauthorizedException('User not found');
              }else{
                     const isPasswordValid = await bcrypt.compare(loginDto.password, employee.password);
                     if (!isPasswordValid) {
                            throw new UnauthorizedException('Invalid password');
                     }
                     const payload = { role: employee.role, name: employee.name };
                     // TODO: Generate a JWT and return it here
                     // instead of the user object
                     return  {access_token: await this.jwtService.signAsync(payload, { secret: process.env.JWT_SECRET, expiresIn: '1h' })};
              }
       }

}
