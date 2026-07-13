import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { MongooseModule } from '@nestjs/mongoose';
import { EmployeeSchema, Employee } from 'src/common/employee.schema';

@Module({
  imports:[MongooseModule.forFeature([{ name: Employee.name, schema: EmployeeSchema}])],
  controllers: [],
  providers: [UserService],
  exports:[UserService]
})
export class UserModule {}
