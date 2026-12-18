import "./utils/env";
import app from "./app";
import { Env } from "./utils";

const start = async () => {
    try {
        const PORT_NUMBER = Env.PORT || "8000";
        const APP_NAME = Env.APP_NAME;
        
        await app.listen({ port: +PORT_NUMBER });
        app.log.info(`${APP_NAME} is initialized!`)
        app.log.info(`Server is running on PORT ${PORT_NUMBER}`)
    } catch (error) {
        console.error(error);
    }
}

start()