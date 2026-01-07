const express = require ("express");
const emailRoutes  = require ("./Routes/emailroutes");
const {serverConfig} = require("./Config")


const app = express();
app.use(express.json());

app.use("/api/email", emailRoutes);

app.listen(serverConfig.PORT, () => {
  console.log(`🚀 Server running on port ${serverConfig.PORT}`);
});