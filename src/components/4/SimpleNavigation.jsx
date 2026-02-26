import { useState } from "react"
import HomePage from "./HomePage";
import ProfilePage from "./ProfilePage";

export default function NavigationSystem(){
    const [route, setRoute] = useState("");

    return (<>
        <div>
            <button onClick={() => setRoute("Home")}>Home Page</button>
            <button onClick={() => setRoute("Profile")}>Profile Page</button>
        </div>

        {route === "Home" && <HomePage/>}
        {route === "Profile" && <ProfilePage/>}
    </>
    )
}