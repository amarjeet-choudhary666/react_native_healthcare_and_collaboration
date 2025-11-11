import { app } from "./app"
import dotenv from "dotenv";
import { getPgVersion } from "./db";

dotenv.config()

const PORT = Number(process.env.PORT) || 3000;

getPgVersion()
    .then(() => {
        app.listen(PORT, '0.0.0.0', () => {
            console.log(`Server is running on http://0.0.0.0:${PORT}`);
            console.log(`Access from your computer: http://localhost:${PORT}`);
            console.log(`Access from your phone: http://192.168.1.34:${PORT}`);
        })
    })
    .catch((err: any) => {
        console.log('failed to connect with server', err)
    })