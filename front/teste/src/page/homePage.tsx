import DynamicButton from "../component/DynamicButton"
import { useNavigate } from "react-router-dom";
type HomeType = {
    classname?:string
}


const HomePage = ({classname}:HomeType) =>{
    const navigate = useNavigate();
    return( 
        <div className={classname}>
            <DynamicButton label={"Action Trends"} onClick={() => navigate("/actiontrends")} />
            <DynamicButton label={"Summary"} onClick={() => navigate("/summary")} />
        </div>
    )
}

export default HomePage