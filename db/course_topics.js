const knex = require("./knex")


const topicsData = {
    getTopics(){
        return knex("courseCategories").select("*")
    },
    addTopic(topic){
        return knex("courseCategories").insert(topic)
    },
    deleteTopic(topic){
        return knex("courseCategories").where("engCategory",topic).del()
    },
    getOneTopic(topic){
        return knex("courseCategories").where("engCategory",topic)
    }
}

module.exports = topicsData