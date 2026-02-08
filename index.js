// import { name } from "ejs";

var posts = [
    {
        name: "batman",
        roll: 1,
    },
    {
        name: "superman",
        roll: 2,
    },
    {
        name: "joker",
        roll: 3,
    },
    {
        name: "antman",
        roll: 4,

    }
]
posts.forEach(element => {
    console.log(element.name);
    console.log(element.roll    );
    
});