import { Pool } from "pg";
import config from "../../config";

export const pool = new Pool({ connectionString: config.connection_string });

export const initDB = async () => {
  try {
    const res = await pool.query(`
        CREATE TABLE IF NOT EXISTS users(
            id SERIAL PRIMARY KEY, 
            name VARCHAR(50) NOT NULL, 
            email varchar(100) unique not null, 
            password varchar(255) not null,
            role varchar(10) not null default 'attendee' CHECK(role in ('attendee', 'organizer')), 
            created_at TIMESTAMPTZ default Now(), 
            updated_at TIMESTAMPTZ default Now());
`);
    await pool.query(`
        CREATE TABLE IF NOT EXISTS events(
            id SERIAL PRIMARY KEY, 
            title VARCHAR(50) NOT NULL, 
            description TEXT not null, 
            category varchar(50) not null,
            date TIMESTAMPTZ not null,
            location varchar(255) not null,
            total_seats int not null check(total_seats > 0),
            available_seats int not null check(available_seats > 0 and available_seats <= total_seats),
            price NUMERIC(10,2) not null check(price >= 0),
            organizer_id int not null REFERENCES users(id) ,
            created_at TIMESTAMPTZ default Now(), 
            updated_at TIMESTAMPTZ default Now()
        );
        `);
    await pool.query(`
            CREATE TABLE IF NOT EXISTS bookings(
            id SERIAL PRIMARY KEY, 
            event_id int  NOT NULL REFERENCES events(id) on delete cascade, 
            attendee_id int not null REFERENCES users(id), 
            tickets_booked int not null check(tickets_booked > 0),
            total_price NUMERIC(10,2) not null, 
            status varchar(10) not null DEFAULT 'confirmed' check(status in ('confirmed', 'cancelled')),
            created_at TIMESTAMPTZ default Now(), 
            updated_at TIMESTAMPTZ default Now()
            );
            `);
    const result = await pool.query(`
              SHOW TIME ZONE;
              `);
    // await pool.query(`alter table bookings drop constraint bookings_event_id_fkey;

    //             alter table bookings add constraint bookings_event_id_fkey
    //             foreign key (event_id)
    //             references events(id)
    //             on delete cascade;`);
    console.log("timezone ", result.rows);
  } catch (error) {
    console.log(error);
  }
};
