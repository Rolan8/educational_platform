const knex = require("./knex")


const topicsData = {
    getTopics(){
        return knex("courseCategories").select("*")
    },
    addTopic(topic){
        return knex("courseCategories").insert(topic)
    },
    deleteTopic(topic){
        return knex("courseCategories").where("id",topic).del()
    },
}

module.exports = topicsData