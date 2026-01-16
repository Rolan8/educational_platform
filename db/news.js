const knex = require("./knex")


const newsData = {
    getNews(){
        return knex("news").select("*")
    },
    addNews(news){
        return knex("news").insert(news)
    },
    deleteTopic(news){
        return knex("news").where("id",news).del()
    },
    getOneTopic(news){
        return knex("news").where("id",news)
    }
}

module.exports = newsData