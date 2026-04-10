require("dotenv").config();
const app = require("./src/app");
const connectToDB = require("./src/database/database")

connectToDB();
app.listen(process.env.PORT || 5000, () => {
    console.log(`Server is runnig on ${process.env.PORT || 3000}`)
});