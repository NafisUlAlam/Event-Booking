CREATE TABLE IF NOT EXISTS users(
    id SERIAL PRIMARY KEY, 
    name VARCHAR(50) NOT NULL, 
    email varchar(100) unique not null, 
    password varchar(255) not null,
    role varchar(10) not null default 'attendee' CHECK(role in ('attendee', 'organizer')), 
    created_at TIMESTAMP default Now(), 
    updated_at TIMESTAMP default Now()
    );


CREATE TABLE IF NOT EXISTS events(
    id SERIAL PRIMARY KEY, 
    title VARCHAR(50) NOT NULL, 
    description TEXT not null, 
    category varchar(50) not null,
    date TIMESTAMP not null,
    location varchar(255) not null,
    total_seats int not null check(total_seats > 0),
    available_seats int not null check(available_seats > 0 and available_seats <= total_seats),
    price NUMERIC(10,2) not null check(price >= 0),
    organizer_id int not null REFERENCES users(id) ,
    created_at TIMESTAMP default Now(), 
    updated_at TIMESTAMP default Now()
    );

CREATE TABLE IF NOT EXISTS bookings(
    id SERIAL PRIMARY KEY, 
    event_id int  NOT NULL REFERENCES events(id), 
    attendee_id int not null REFERENCES users(id), 
    tickets_booked int not null check(tickets_booked > 0),
    total_price NUMERIC(10,2) not null, 
    status varchar(10) not null DEFAULT 'confirmed' check(status in ('confirmed', 'cancelled')),
    created_at TIMESTAMP default Now(), 
    updated_at TIMESTAMP default Now()
    );