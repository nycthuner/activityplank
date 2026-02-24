import { useState } from "react";
import DynamicButton from "../component/DynamicButton"
import DynamicInput from "../component/DynamicInput";
import { Summary } from "../utils/utils";

type summaryType = {
    classname?:string
}

const data:Record<string, any> = {}
const SummaryPage = ({classname}:summaryType) =>{
    const [result, setResult] = useState<any>(null)
    const getData = (key:string, value:any)=>{
        data[key] = value
    }

    const actionButton = async()=>{
        if(!data['user_id']){
            return alert("Please put the user_id")
        }
        let response = await Summary(data)
        if(response.data.success){
            alert("Get the data with success")
            setResult(response.data.data)
        }else{
            alert("Error, please check if user id exist")
        }
    }
   
    return( 
        <div className={classname}>
            <DynamicInput placeholder="user id..." type="text" onChange={(e:any)=> getData("user_id", e.target.value)}/>
            <DynamicInput placeholder="Date start" type="date" onChange={(e:any)=> getData("start_time", e.target.value)}/>
            <DynamicInput placeholder="Date end" type="date" onChange={(e:any)=> getData("end_time", e.target.value)}/>
            <DynamicButton label={"Summary"} onClick={actionButton} />

            {
                result && (
                    <>
                    <p> Total actions: {result.total_actions}</p>
                    <p> Most frequent action: {result.most_frequent_action}</p>
                    <p> Avarege duration: {result.average_duration}</p>
                    <p> Most frequent page: {result.most_frequent_page}</p>
                    </>
                )
            }
        </div>
    )
}

export default SummaryPage