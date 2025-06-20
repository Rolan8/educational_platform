const knex = require("./knex")


const CRUD = {
    getCourses(){
        return knex("trendCourses").select("*")
    },
    addCourses(course){
        return knex("trendCourses").insert(course)
    },
    deleteCourse(course){
        return knex("trendCourses").where("id",course).del()
    },
    getOneCourse(param){
        return knex("trendCourses").where("preTitle", param)
    }
}

module.exports = CRUD