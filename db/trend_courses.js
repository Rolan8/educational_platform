const knex = require("./knex")


const CRUD = {
    getCourses(){
        return knex("trendCourses").select("*")
    },
    getTopicCourses(select){
        return knex("trendCourses").select("*").where('engTopic', select);
    },
    addCourses(course){
        return knex("trendCourses").insert(course)
    },
    deleteCourse(course){
        return knex("trendCourses").where("id",course).del()
    },
    getOneCourse(param){
        return knex("trendCourses").where("preTitle", param)
    },

    getOneCourseWithId(param){
        return knex("trendCourses").where("id", param)
    },

    getOneCourseWithDisc(param){
        return knex("trendCourses").where("courseDisc", param)
    },

    getCoursesFromAuthor(param){
        return knex("trendCourses").where("author", param)
    }
}

module.exports = CRUD