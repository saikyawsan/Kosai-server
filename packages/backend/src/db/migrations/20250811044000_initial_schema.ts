import type { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  await knex.schema
    .createTable('plans', (table) => {
      table.bigIncrements('id').unsigned().primary();
      table.string('name', 50).notNullable();
      table.text('description');
      table.integer('daily_prediction_limit').notNullable();
      table.decimal('price', 10, 2).notNullable();
      table.string('currency', 3).notNullable();
      table.integer('duration_days').notNullable();
      table.timestamp('created_at').defaultTo(knex.fn.now());
      table.timestamp('updated_at').defaultTo(knex.raw('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP'));
    })
    .createTable('users', (table) => {
      table.bigIncrements('id').unsigned().primary();
      table.string('username', 50).notNullable();
      table.string('email', 255).notNullable().unique();
      table.string('password_hash', 255).notNullable();
      table.enum('role', ['user', 'admin', 'moderator']).notNullable().defaultTo('user');
      table.timestamp('created_at').defaultTo(knex.fn.now());
      table.timestamp('updated_at').defaultTo(knex.raw('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP'));
      table.timestamp('deleted_at').nullable();
    })
    .createTable('subscriptions', (table) => {
      table.bigIncrements('id').unsigned().primary();
      table.bigInteger('user_id').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE');
      table.bigInteger('plan_id').unsigned().notNullable().references('id').inTable('plans').onDelete('RESTRICT');
      table.date('start_date').notNullable();
      table.date('end_date').notNullable();
      table.enum('status', ['active', 'expired', 'cancelled']).notNullable().defaultTo('active');
      table.integer('daily_free_predictions_count').notNullable().defaultTo(0);
      table.date('last_free_prediction_date').nullable();
      table.index('user_id');
      table.index('plan_id');
    })
    .createTable('transactions', (table) => {
      table.bigIncrements('id').unsigned().primary();
      table.bigInteger('user_id').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE');
      table.bigInteger('plan_id').unsigned().notNullable().references('id').inTable('plans').onDelete('RESTRICT');
      table.decimal('amount', 10, 2).notNullable();
      table.string('currency', 3).notNullable();
      table.string('payment_gateway', 50).notNullable();
      table.string('gateway_transaction_id', 100);
      table.string('user_provided_ref', 100);
      table.enum('status', ['pending', 'confirmed', 'rejected']).notNullable().defaultTo('pending');
      table.timestamp('payment_date').notNullable();
      table.bigInteger('confirmed_by_admin_id').unsigned().nullable().references('id').inTable('users').onDelete('SET NULL');
      table.bigInteger('created_by').unsigned().nullable().references('id').inTable('users').onDelete('SET NULL');
      table.bigInteger('updated_by').unsigned().nullable().references('id').inTable('users').onDelete('SET NULL');
      table.index('user_id');
      table.index('plan_id');
      table.index('confirmed_by_admin_id');
    })
    .createTable('user_birth_details', (table) => {
      table.bigIncrements('id').unsigned().primary();
      table.bigInteger('user_id').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE');
      table.string('profile_name', 50).notNullable();
      table.integer('birth_day').notNullable();
      table.integer('birth_month').notNullable();
      table.integer('birth_year').notNullable();
      table.time('birth_time').nullable();
      table.string('birth_place', 100).nullable();
      table.string('birth_day_of_week', 20).notNullable();
      table.boolean('is_default').notNullable().defaultTo(false);
      table.index('user_id');
    })
    .createTable('horoscope_readings', (table) => {
      table.bigIncrements('id').unsigned().primary();
      table.bigInteger('user_id').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE');
      table.bigInteger('birth_detail_id').unsigned().notNullable().references('id').inTable('user_birth_details').onDelete('CASCADE');
      table.string('reading_type', 50).notNullable();
      table.json('input_snapshot_json').notNullable();
      table.text('gemini_prompt_sent').notNullable();
      table.text('full_gemini_response').notNullable();
      table.text('parsed_reading_free_tier');
      table.text('parsed_reading_premium_tier');
      table.json('lucky_numbers');
      table.json('lucky_colors');
      table.string('auspicious_amulet', 100);
      table.string('language', 10).notNullable().defaultTo('my');
      table.timestamp('generated_at').defaultTo(knex.fn.now());
      table.index('user_id');
      table.index('birth_detail_id');
    })
    .createTable('posts', (table) => {
      table.bigIncrements('id').unsigned().primary();
      table.bigInteger('author_id').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE');
      table.string('title', 255).notNullable();
      table.string('slug', 255).notNullable().unique();
      table.text('content').notNullable();
      table.string('thumbnail_url', 255);
      table.enum('status', ['draft', 'published', 'archived']).notNullable().defaultTo('draft');
      table.timestamp('published_at').nullable();
      table.timestamp('created_at').defaultTo(knex.fn.now());
      table.timestamp('updated_at').defaultTo(knex.raw('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP'));
      table.timestamp('deleted_at').nullable();
      table.bigInteger('created_by').unsigned().nullable().references('id').inTable('users').onDelete('SET NULL');
      table.bigInteger('updated_by').unsigned().nullable().references('id').inTable('users').onDelete('SET NULL');
      table.index('author_id');
    });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema
    .dropTableIfExists('posts')
    .dropTableIfExists('horoscope_readings')
    .dropTableIfExists('user_birth_details')
    .dropTableIfExists('transactions')
    .dropTableIfExists('subscriptions')
    .dropTableIfExists('users')
    .dropTableIfExists('plans');
}
