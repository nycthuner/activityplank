import DynamicButton from "../component/DynamicButton"
import DynamicInput from "../component/DynamicInput";
import { ActionTrends } from "../utils/utils";
import { useState } from "react";

type actionType = {
    classname?:string
}

const data:Record<string, any> = {}
const ActionPage = ({classname}:actionType) =>{
    const [result, setResult] = useState<any>(null)
    const getData = (key:string, value:any)=>{
        data[key] = value
    }
    const actionButton = async()=>{
        if(!data['start_time'] && !data['end_time']){
            return alert("Please put the start and end time")
        }
        let response = await ActionTrends(data)
        console.log(response.data)
        if(response.data.success){
            alert("Get the data with success")
            setResult(response.data.data)
        }else{
            alert("Error, please check if user id exist")
        }
    }
       
   
    return( 
        <div className={classname}>
            <DynamicInput placeholder="Date start" type="date" onChange={(e:any)=> getData("start_time", e.target.value)}/>
            <DynamicInput placeholder="Date end" type="date" onChange={(e:any)=> getData("end_time", e.target.value)}/>
            <DynamicButton label={"Action trends"} onClick={actionButton} />

            {
                result?.map((item:any, index:number)=>(
                    <p key={index}>
                        {item.pair} - {item.count}
                    </p>
                ))
            }
        </div>
    )
}

export default ActionPage