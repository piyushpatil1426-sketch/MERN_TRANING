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
        await getAllModules();
        console.log("==============================================");
        await getModuleById(3); 
        console.log("==============================================");
        await getModulesByCourse(1);
        console.log("==============================================");
        await createModule(1, "Module 1", "Description for Module 1", 10);

        console.log("==============================================");
        await updateModule(3, "Updated Module 1", "Updated description for Module 1", 15);
        console.log("==============================================");
        await updateModuleStatus(3, "Completed");
        console.log("==============================================");
        await deleteModule(3);

    } catch (error) {
        console.error("Database error:", error);
    } finally {
        await pool.end(); 
    }
}
async function getAllModules(){
    console.log("Display all modules")
    const [rows,cols]=await pool.execute("SELECT * FROM modules");
    console.log("----------------------------------------------");
    rows.forEach((row)=>{console.log(row.module_id+"course id   "+row.course_id+"   "+row.module_name+"\ndescription:  "+row.description+"\nplanned hours: "+row.planned_hours+"\nstatus:"+row.status)
        console.log("*******************************************")
    });
}
async function getModulesByCourse(courseId){
    console.log("Display Modules by course id")
    const [rows,cols]=await pool.execute('SELECT * FROM modules where course_id= ?',[courseId]);
    console.log("----------------------------------------------");
    rows.forEach((row)=>{console.log(row.module_id+"   "+row.module_name+"\ndescription:  "+row.description+"\n planned hours: "+row.planned_hours+"\nstatus:"+row.status)});
}
async function getModuleById(moduleId){
    console.log("Display Modules by id")
    const [rows,cols]=await pool.execute('SELECT * FROM modules where module_id= ?',[moduleId]);
    console.log("----------------------------------------------");
    rows.forEach((row)=>{console.log(row.module_id+"   "+row.module_name+"\ndescription:  "+row.description+"\n planned hours: "+row.planned_hours+"\nstatus:"+row.status)});
}
async function createModule(courseId, moduleName, description, plannedHours){
    console.log("Create new module ");
    const [result] = await pool.execute('INSERT INTO modules (course_id, module_name, description, planned_hours) VALUES (?, ?, ?, ?)',[courseId, moduleName, description, plannedHours]);
    console.log("----------------------------------------------");
    console.log("Query OK, " + result.affectedRows + " row affected");
}

async function updateModule(moduleId, moduleName, description, plannedHours){
    console.log("Update module ");
    const [result] = await pool.execute('UPDATE modules SET module_name = ?, description = ?, planned_hours = ? WHERE module_id = ?',[moduleName, description, plannedHours, moduleId]);
    console.log("----------------------------------------------");
    console.log("Query OK, " + result.affectedRows + " row affected");
}

async function updateModuleStatus(moduleId, status){
    console.log("Update module status ");
    const [result] = await pool.execute('UPDATE modules SET status = ? WHERE module_id = ?',[status, moduleId]);
    console.log("----------------------------------------------");
    console.log("Query OK, " + result.affectedRows + " row affected");
}

async function deleteModule(moduleId){
    console.log("Delete module ");
    const [result] = await pool.execute('DELETE FROM modules WHERE module_id = ?',[moduleId]);
    console.log("----------------------------------------------");
    console.log("Query OK, " + result.affectedRows + " row affected");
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