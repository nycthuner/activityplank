import express, {Request, Response} from "express"
import cors from "cors"
import axios from "axios"
import dotenv from "dotenv";
import router from "./routes";

dotenv.config();

type Activity = {
    user_id: number,
    timestamp: number,
    action: string,
    metadata: any
}
const urlLoadData = process.env.Activities_url
export let global_data: Activity[] = []

async function loadData(): Promise<Activity[]> {

        const response: any = await axios.get(urlLoadData!, {
            responseType: 'text'
        })

        const data = response.data.split("\n")
        data.shift()

        let result: Activity[] = []

        for (const row of data) {
            let part = row.split(',')
            let metadata
            try {
                metadata = JSON.parse(part.slice(3).join(','))
            } catch (error) {
                metadata = part.slice(3).join(',')
            }

            let obj = {
                user_id: Number(part[0]),
                timestamp: new Date(part[1]).getTime(),
                action: part[2],
                metadata: metadata
            }

            result.push(obj)
        }

        return result

}

async function startServer() {
    global_data = await loadData()

    const app = express()
    app.use(express.json())
    app.use(cors())
    app.use(router)
    app.listen(3000, () => {
        console.log("Application running on port 3000")
    })
}

startServer()