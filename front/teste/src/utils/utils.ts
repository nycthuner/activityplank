import axios from "axios"


export async function Summary(data:any){
    return await axios.get('http://localhost:3000/summary',{
        params:{
            "user_id": data.user_id,
            "start_time": data?.start_time,
            "end_time": data?.end_time
        }
    })

}

export async function ActionTrends(data:any){
    
    return await axios.get('http://localhost:3000/action_trends',{
        params:{
            "start_time": data.start_time,
            "end_time": data.end_time
        }
    })
}