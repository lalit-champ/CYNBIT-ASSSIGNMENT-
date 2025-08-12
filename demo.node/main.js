const {Client} =reqiure ( 'pg')

const con=new Client({
    host:"localhost ",
    user :"postgres",
    port:5432,
    password:"123",
    database :"practice_db"
})

con.connect ()

con.connect().then(()=>console.log("connected"))