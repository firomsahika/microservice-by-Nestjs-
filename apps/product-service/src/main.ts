import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
 const tcpMicroservice = await NestFactory.createMicroservice<MicroserviceOptions>(
  
  AppModule,
  {
    transport: Transport.TCP,
    options:{
      port: 4002
    }
  })

  const redisMicroservice = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.REDIS,
      options:{
         host: 'localhost',
         port:6379
      }
    })

    await Promise.all([ tcpMicroservice.listen(), redisMicroservice.listen()]);


  console.log("Product microservice is running on port 4002 and listen to Redis event");


}
bootstrap();
