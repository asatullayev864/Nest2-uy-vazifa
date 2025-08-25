import { HttpException, HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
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
    return {
      statusCode: 200,
      message: 'success',
      data: this.students
    };
  }

  findOne(id: string) {
    const student = this.students.find((student: IStudent) => student.id === id);
    if (!student) {
      throw new NotFoundException();
    }

    return {
      statusCode: 200,
      message: 'success',
      data: student
    }
  }

  update(id: string, updateStudentDto: UpdateStudentDto) {
    const index = this.students.findIndex((student: IStudent) => student.id === id);
    if (index === -1) {
      throw new NotFoundException('Student not found');
    }
    this.students[index] = { id, ...updateStudentDto };
    return {
      statusCode: 200,
      message: 'success',
      data: this.students[index]
    }
  }

  remove(id: string) {
    const index = this.students.findIndex((student: IStudent) => student.id === id);
    if (index === -1) {
      throw new NotFoundException('Student not found');
    }
    this.students.splice(index, 1);
    return {
      statusCode: 200,
      message: 'success',
      data: {}
    }
  }
}
