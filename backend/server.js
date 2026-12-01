const app = require('./main'); 

app.listen(process.env.BACKEND_PORT, () => {
    console.log(`App is running on port ${process.env.BACKEND_PORT}`);
});
