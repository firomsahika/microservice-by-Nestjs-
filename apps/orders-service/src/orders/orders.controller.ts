import { Controller, Inject } from '@nestjs/common';
import { ClientProxy, MessagePattern } from '@nestjs/microservices';
import { MICROSERVICE_CLIENTS } from 'src/constants';

@Controller('orders')
export class OrdersController {

    constructor(
        @Inject(MICROSERVICE_CLIENTS.PRODUCTS_REDIS_CLIENT)
        private privateRedisClient: ClientProxy
    ){}

    @MessagePattern("create_order")

    createOrder(order:any){
        console.log({message:"Order recieved on the Order Microservice:", order});
        this.privateRedisClient.emit('order-created', order)
        return {message:"Order created successfully", order }
    }
}
