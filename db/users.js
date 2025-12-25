const knex = require("./knex")


const usersData = {
    getUsers(){
        return knex("users").select("*")
    },
    addUser(user){
        return knex("users").insert(user)
    },
    deleteUser(user){
        return knex("users").where("userId",user).del()
    },
    getOneUser(userMail){
        return knex("users").where("userMail",userMail)
    },
}

module.exports = usersData