"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = require("./app");
const dotenv_1 = __importDefault(require("dotenv"));
const db_1 = require("./db");
dotenv_1.default.config();
const PORT = Number(process.env.PORT) || 3000;
(0, db_1.getPgVersion)()
    .then(() => {
    app_1.app.listen(PORT, '0.0.0.0', () => {
        console.log(`Server is running on http://0.0.0.0:${PORT}`);
        console.log(`Access from your computer: http://localhost:${PORT}`);
        console.log(`Access from your phone: http://192.168.1.34:${PORT}`);
    });
})
    .catch((err) => {
    console.log('failed to connect with server', err);
});
//# sourceMappingURL=index.js.map