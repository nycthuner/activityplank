import { Route, Routes } from "react-router-dom";
import HomePage from "../page/homePage";
import ActionPage from "../page/actionPage";
import SummaryPage from "../page/summaryPage";

type rotasType = {
    className?:string
}

const RotasPublic = ({className}: rotasType)=>{
    return(
        <>
            <Routes>
                <Route path="/" element={<HomePage/>}/>
                <Route path="/actiontrends" element={<ActionPage/>}/>
                <Route path="summary" element={<SummaryPage/>}/>
            </Routes>
        </>
    )
}

export default RotasPublic