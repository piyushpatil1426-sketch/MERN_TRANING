const mysql = require('mysql2/promise');
const dotenv=require('dotenv');
dotenv.config(); 
const pool=mysql.createPool({
    host:process.env.DB_HOST,
    port:process.env.DB_PORT || 3306,
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_NAME,
    connectionLimit: 10
});
main();
async function main(){
    try {
        console.log("===============================================");
        await displayAllUsers();
        console.log("==============================================");
        await getUserById(3);
        console.log("==============================================");
        await getUserByEmail("priya.nair@example.com");
        console.log("==============================================");
        await createUser("Aryan Shetake","aryan4@example.com","password123","1234567890", "Instructor", "staff");
        console.log("==============================================");
        await updateUser(3,"Priya Nair","9876543210","Senior Instructor");
        console.log("==============================================");
        await updateUserStatus(3,"Active");
        console.log("==============================================");
        await deleteUser(16);

    } catch (error) {
        console.error("Database error:", error);
    } finally {
        await pool.end(); 
    }
}
async function displayAllUsers(){
    console.log("Display all User")
    const [rows,cols]=await pool.execute("SELECT * FROM users");
    console.log("----------------------------------------------");
    rows.forEach((row)=>{console.log(row.user_id,row.name,row.email,row.password,row.phone,row.designation,row.role,row.status)});
}

async function getUserById(userId){
    console.log("Display all User by id")
    const [rows,cols]=await pool.execute('SELECT * FROM users where user_id= ?',[userId]);
    console.log("----------------------------------------------");
    rows.forEach((row)=>{console.log(row.user_id,row.name,row.email,row.password,row.phone,row.designation,row.role,row.status)});
}
async function getUserByEmail(email){
    console.log("Display all User by Email")
    const [rows,cols]=await pool.execute('SELECT * FROM users where email= ?',[email]);
    console.log("----------------------------------------------");
    rows.forEach((row)=>{console.log(row.user_id,row.name,row.email,row.password,row.phone,row.designation,row.role,row.status)});
}

async function createUser(name, email, password, phone, designation, role){
    console.log("insert new user ");
    const [result] = await pool.execute('INSERT INTO users (name, email, password, phone, designation, role) VALUES (?, ?, ?, ?, ?, ?)',[name, email, password, phone, designation, role]);
    console.log("----------------------------------------------");
    console.log("Query OK, " + result.affectedRows + " row affected");
}

async function updateUser(userId, name, phone, designation){
    console.log("Update user ");
    const [result]=await pool.execute('UPDATE users SET name = ?, phone = ?, designation = ? WHERE user_id = ?',[name, phone, designation, userId]);
    console.log("----------------------------------------------");
    console.log("Query OK, "+ result.affectedRows+" row affected");

}
async function updateUserStatus(userId, status){
    console.log("Update user status ");
    const [result]=await pool.execute('UPDATE users SET status = ? WHERE user_id = ?',[status, userId]);
    console.log("----------------------------------------------");
    console.log("Query OK, "+ result.affectedRows+" row affected");
}
async function deleteUser(userId){
    console.log("Delete user ");
    const [result]=await pool.execute('DELETE FROM users WHERE user_id = ?',[userId]);
    console.log("----------------------------------------------");
    console.log("Query OK, "+result.affectedRows+" row affected");
}