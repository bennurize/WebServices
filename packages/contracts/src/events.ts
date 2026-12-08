// Events exchanged through NATS JetStream: something happened, every
// interested service hears about it. Work to do goes through BullMQ (jobs.ts).

export const Subjects = {
  RecipeCreated: 'recipe.created',
} as const;

/** Carries the recipe content: the enricher needs nothing else for its prompt */
export interface RecipeCreated {
  ingredients: string[];
  recipeId: string;
  steps: string[];
  title: string;
}

export interface MessageMap {
  [Subjects.RecipeCreated]: RecipeCreated;
}

export type Subject = keyof MessageMap;
