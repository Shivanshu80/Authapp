import {
    Controller, Get, Post, Body, HttpCode,
    HttpStatus, Request,
    UseGuards
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { Employee } from 'src/common/employee.schema';
import { EmployeeLogin } from 'src/common/employee.dto';
import { AuthGuard } from './auth.guard';
import { Role } from 'src/common/employees.enum';
import { Roles } from './roles.decorator';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('register')
    register(@Body() employeedto: Employee): Promise<Employee> {
        return this.authService.register(employeedto);
    }

    @HttpCode(HttpStatus.OK)
    @Post('login')
    login(@Body() loginDto: EmployeeLogin): Promise<any> {
        return this.authService.login(loginDto);
    }

    @UseGuards(AuthGuard)
    @Roles(Role.WEB)          
    @Get('webprofile')
    getwebProfile(@Request() req): any {
        console.log('req.user:', req.user); // Log the user object to verify it's being set correctly
        return req.user;
    }

    @UseGuards(AuthGuard)
    @Roles(Role.APP)          
    @Get('appprofile')
    getappProfile(@Request() req): any {
        console.log('req.user:', req.user); // Log the user object to verify it's being set correctly
        return req.user;
    }
}
