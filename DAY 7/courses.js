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
        await getAllCourses();
        console.log("==============================================");
        await getCourseById(2);
        console.log("==============================================");
        await createCourse("Python Programming","Learn Python from scratch","2024-07-01","2024-08-31", 60);
        console.log("==============================================");
        await updateCourse(2,"Advanced Java Programming","Deep dive into Java","2024-07-15","2024-09-15", 80);
        console.log("==============================================");
        await updateUserStatus(3,"Inactive");
        console.log("==============================================");
        await deleteCourse(5) 
        console.log("==============================================");
        await getCoursesByStatus("Active");

    } catch (error) {
        console.error("Database error:", error);
    } finally {
        await pool.end(); 
    }
}
async function getAllCourses(){
    console.log("Display all courses")
    const [rows,cols]=await pool.execute("SELECT * FROM courses");
    console.log("----------------------------------------------");
    rows.forEach((row)=>{console.log(row.course_id+"   "+row.course_name+"\ndescription:  "+row.description+"\nstart date:"+row.start_date+"\nend date: "+row.end_date+"\ntotal planned hours: "+row.total_planned_hours+"\nstatus:"+row.status)
        console.log("*******************************************")
    });
}

async function getCourseById(courseId){
    console.log("Display Courses by id")
    const [rows,cols]=await pool.execute('SELECT * FROM courses where course_id= ?',[courseId]);
    console.log("----------------------------------------------");
    rows.forEach((row)=>{console.log(row.course_id+"   "+row.course_name+"\ndescription:  "+row.description+"\nstart date:"+row.start_date+"\nend date: "+row.end_date+"\ntotal planned hours: "+row.total_planned_hours+"\nstatus:"+row.status)});
}
async function createCourse(courseName, description, startDate,endDate, totalPlannedHours){
    console.log("Create new course ");
    const [result] = await pool.execute('INSERT INTO courses (course_name, description, start_date, end_date, total_planned_hours) VALUES (?, ?, ?, ?, ?)',[courseName, description, startDate, endDate, totalPlannedHours]);
    console.log("----------------------------------------------");
    console.log("Query OK, " + result.affectedRows + " row affected");
}

async function updateCourse(courseId, courseName, description,startDate, endDate, totalPlannedHours)
{
    console.log("Update course ");
    const [result]=await pool.execute('UPDATE courses SET course_name = ?, description = ?, start_date = ?, end_date = ?, total_planned_hours = ? WHERE course_id = ?',[courseName, description, startDate, endDate, totalPlannedHours, courseId]);
    console.log("----------------------------------------------");
    console.log("Query OK, "+ result.affectedRows+" row affected");

}
async function updateUserStatus(userId, status){
    console.log("Update user status ");
    const [result]=await pool.execute('UPDATE users SET status = ? WHERE user_id = ?',[status, userId]);
    console.log("----------------------------------------------");
    console.log("Query OK, "+ result.affectedRows+" row affected");
}
async function deleteCourse(courseId){
    console.log("Delete course ");
    const [result]=await pool.execute('DELETE FROM courses WHERE course_id = ?',[courseId]);
    console.log("----------------------------------------------");
    console.log("Query OK, "+result.affectedRows+" row affected");
}
async function getCoursesByStatus(status){
    console.log("Display Courses by status")
    const [rows,cols]=await pool.execute('SELECT * FROM courses where status= ?',[status]);
    console.log("----------------------------------------------");
    rows.forEach((row)=>{console.log(row.course_id+"   "+row.course_name+"\ndescription:  "+row.description+"\nstart date:"+row.start_date+"\nend date: "+row.end_date+"\ntotal planned hours: "+row.total_planned_hours+"\nstatus:"+row.status)});
}