import {MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { StudentModule } from './student/student.module';
import { LoggerMiddleware } from './student/middleware/logger.middleware';

@Module({
  imports: [StudentModule],

})
export class AppModule implements NestModule{
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes({ path: 'student', method: RequestMethod.ALL})
  }
}
