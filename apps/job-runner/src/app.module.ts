import { BullModule } from '@nestjs/bullmq';
import { Module } from '@nestjs/common';
import { redisConnection } from '@recipes/config';
import { LLM_QUEUE } from '@recipes/contracts';
import { MessagingModule } from '@recipes/messaging';

import { config } from './config.js';
import { LlmClient } from './llm.client.js';

@Module({
  imports: [
    // Publishes the results as events. Declared first, closed last: on
    // shutdown, the running job can still publish its result
    MessagingModule.forRoot({ servers: config.natsUrl, service: 'job-runner' }),
    BullModule.forRoot({ connection: redisConnection(config.redisUrl) }),
    BullModule.registerQueue({ name: LLM_QUEUE }),
  ],
  providers: [LlmClient],
})
export class AppModule {}
