import { Injectable } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { IStudent } from './entities/student.entity';
import { v4 } from 'uuid';

@Injectable()
export class StudentService {
  private students: IStudent[] = [];

  async create(createStudentDto: CreateStudentDto) {
    const newStudent = { id: v4(), ...createStudentDto };
    this.students.push(newStudent);
    return {
      statusCode: 201,
      message: 'success',
      data: this.students.at(-1)
    };
  }

  findAll() {
    return `This action returns all student`;
  }

  findOne(id: string) {
    return `This action returns a #${id} student`;
  }

  update(id: string, updateStudentDto: UpdateStudentDto) {
    return `This action updates a #${id} student`;
  }

  remove(id: string) {
    return `This action removes a #${id} student`;
  }
}
