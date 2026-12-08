import app from './app.ts';
import { connectDB ,env} from '#config';
import "#helper/global";
const start = async() => {
    try {
        await connectDB();
        console.log("Database connected successfully.");
        app.listen(env.PORT, ()=> {
            console.log(`Server started on port ${env.PORT}`)
        })
    } catch(err:unknown) {
        console.log("Failed to start server ", err);
    } 
}

start();

