import { Knex } from 'knex';

export async function seed(knex: Knex): Promise<void> {
  // Deletes ALL existing entries
  await knex('plans').del();

  // Inserts seed entries
  await knex('plans').insert([
    {
      name: 'Free',
      description: 'Basic plan with a limited number of predictions.',
      daily_prediction_limit: 3,
      price: 0.00,
      currency: 'USD',
      duration_days: 9999,
    },
    {
      name: 'Premium',
      description: 'Unlimited predictions and access to all features.',
      daily_prediction_limit: -1, // -1 for unlimited
      price: 9.99,
      currency: 'USD',
      duration_days: 30,
    },
  ]);
}
