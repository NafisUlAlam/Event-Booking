import { pool } from "../../utils/db/initDB";

const registerUserInDB = async (user: {
  name: string;
  email: string;
  password: string;
  role: string;
}) => {
  //console.log(user);
  const result = await pool.query(
    `
        insert into users (name, email, password, role) 
        values ($1, $2, $3, $4) returning *
        `,
    [user.name, user.email, user.password, user.role],
  );
  //console.log(result);
  delete result.rows[0].password;
  return result.rows[0];
};

const findUserByEmail = async (email: string) => {
  const result = await pool.query(
    `
    select * from users where email = $1 ;
    `,
    [email],
  );
  return result.rows;
};

const findUserById = async (id: number) => {
  return await pool.query(
    `
    select * from users where id = $1
    `,
    [id],
  );
};

export const authRepository = {
  registerUserInDB,
  findUserByEmail,
  findUserById,
};
