import { Injectable, NotFoundException } from '@nestjs/common';
import { Employee } from 'src/common/employee.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { EmployeeLogin } from 'src/common/employee.dto';

@Injectable()
export class UserService {
    constructor(@InjectModel(Employee.name) private employeeModel: Model<Employee>) { }

    async register(employeedto: Employee): Promise<Employee> {
        try {
            const employee = await this.employeeModel.create(employeedto);
            return employee;
        } catch (error: any) {
            const errorCode = 11000; // MongoDB duplicate key error code
            if (error.code === errorCode) {
                throw new NotFoundException('Email Already Exists');
            }
            console.warn(error);
            throw error;
        }
    }

    async login(loginDto: EmployeeLogin): Promise<Employee | null> {
        try {
            const employee = await this.employeeModel.findOne({ email: loginDto.email }).exec();
            return employee;
        } catch (error) {
            console.warn(error);
            throw error;
        }
    }

}
