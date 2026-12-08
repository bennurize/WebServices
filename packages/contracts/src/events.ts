// Events exchanged through NATS JetStream: something happened, every
// interested service hears about it. Work to do goes through BullMQ (jobs.ts).
// Each service declares here the events it publishes: filled during the TP.

export const Subjects = {} as const;

// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- empty until the TP
export interface MessageMap {}

export type Subject = keyof MessageMap;
