import {Request, Response} from "express"
import { global_data } from "./server"

export default class ActivityController{
    
    public summary = async(req: Request, res: Response)=>{
        console.log("chamou")
        const {user_id, start_time, end_time} = req.query
        let data = global_data.filter((a:any)=>a.user_id === Number( user_id))
        if(!data.length){
            res.status(404).send({
                success:false,
                mensage: "User doesnt exist"
            })
        }
        if(start_time){
            data = data.filter((a:any)=> a.timestamp>= start_time)
        }
        if(end_time){
            data = data.filter((a:any)=> a.timestamp<= end_time)
        }

        const total = data.length

        const actionCount:any = {}
        data.forEach((a:any)=>{
            actionCount[a.action] = (actionCount[a.action] || 0) +1
        })

        const mostAction = Object.entries(actionCount).sort((a:any, b:any)=>b[1]-a[1])[0]?.[0] || null

        const duration = data.map((a:any)=> a.metadata.duration)

        const avgDuration = duration.length ? duration.reduce((a:number, b:number)=> a+b)/duration.length : 0
        const pageCount:any = {}
        data.forEach((a:any)=> {
            const p = a.metadata.page
            if(!p) return
            pageCount[p] = (pageCount[p]||0)+1
        })
        
        const mostPage = Object.entries(pageCount).sort((a:any, b:any)=> b[1]-a[1])[0]?.[0] || null

        res.status(200).send({
            success: true,
            data: {
                total_actions: total,
                most_frequent_action : mostAction,
                average_duration: avgDuration,
                most_frequent_page: mostPage
            }
        })

    }

    public actionTrends = async(req:Request, res:Response)=>{
        const {start_time, end_time} = req.query

        const start = new Date(start_time as string).getTime()
        const end = new Date(end_time as string).getTime()

        let data = global_data.filter((a:any)=> a.timestamp >= start && a.timestamp <= end)
        
        if(!data.length){
            res.status(404).send({
                success:false,
                mensage: "No data in this period"
            })
        }

        const count:any = {}

        data.forEach((a:any)=> {
            const key = `${a.user_id} - ${a.action}`
            count[key] = (count[key] || 0) +1
        })

        const top3 = Object.entries(count).sort((a:any, b:any)=> b[1]-a[1]).slice(0,3).map((e:any)=> ({
            pair: e[0],
            count: e[1]
        }))
        res.status(200).send({
            success: true,
            data: top3
        })

    }

}