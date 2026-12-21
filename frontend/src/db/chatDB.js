import Dexie from "dexie";

const db = new Dexie("PortfolioChat");

db.version(1).stores({
    messages: "++id, role, timestamp"
});

export default db;