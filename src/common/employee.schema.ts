import {Schema, Prop, SchemaFactory} from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { Role } from './employees.enum';

export type EmployeeDocument = HydratedDocument<Employee>;

@Schema()
export class Employee {
    @Prop()
    name!: string;

    @Prop({unique:true})
    email!: string;

    @Prop()
    password!: string;
    
    @Prop({ type: String, enum: Role })
    role!: Role;

}

export const EmployeeSchema = SchemaFactory.createForClass(Employee);


