import { Container } from "react-bootstrap"
import { DashboardContext } from "../../context/gloabl.context"
import { useContext } from "react"


export default function WalletBalance() {

      const {dashboardData:{profile: { name, username }}}= useContext(DashboardContext)

    const context =  useContext(DashboardContext)

    if(!context)
        throw new Error("Context is not avaialbel")

    console.log("context===>",context)


    return (
        <>
            <Container>
                <h1>Wallet Balance</h1>
                <div className="card">
                    <div className="card-body">
                        <h5 className="card-title">Wallet Section</h5>
                        <h6 className="card-subtitle mb-2 text-muted">
                            Naveenkumar
                        </h6>

                        {/* <p className="card-text">
                            Current Balance: ₹{currentBalance}
                        </p> */}
                        {/* {topFiveOrders.map((item, index) => (
                            <p className="card-text" key={index}>{item}</p>
                        ))} */}

                        <p className="card-text">
                            Name:  {name}
                        </p>

                        {/* <p className="card-text">
                            Username: {profile.username}
                        </p> */}

                        {/* <p className="card-text">
                            Login Time: {dashboardData.profile.loginTime.toLocaleString()}
                        </p> */}
                        <button className="btn btn-primary rounded-pill">
                            View Profile
                        </button>
                    </div>
                </div>
            </Container>
        </>
    )
}