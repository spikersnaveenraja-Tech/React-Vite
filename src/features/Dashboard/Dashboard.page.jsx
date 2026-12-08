
import { Container } from 'react-bootstrap'
import {DashboardContext} from '../../context/gloabl.context'
import MyProfile from './MyProfile'
import DashboardContextProvider from '../../context/Dashboard.provider'


export default function Dashboard(){

    // const dashboardData = {
    //     currentBalance : 5000,
    //     topFiveOrders: ["apple","orange","grapes","lichi","pineapple"],
    //     profile:{name:"Naveen",loginTime:new Date(),username:"NaveenJacob"} 
    // }

    return (
        <>
           <div className="container">
              <h1>Dashboard Page</h1>   
              {/* <DashboardContext.Provider value={{'dashboardData':dashboardData}}>
                  <MyProfile/>
              </DashboardContext.Provider> */}
              <DashboardContextProvider>
                 <MyProfile/>
              </DashboardContextProvider>
               
           </div>
        </>
    )
}