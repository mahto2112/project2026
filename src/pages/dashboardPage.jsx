import Overview from "../components/Dashboard/Overview";
import Profile from "../components/Dashboard/Profile";
import Navbar from "../components/Dashboard/Topnavbar";
import Sidebar from "../components/Dashboard/Sidebar";
import Security from "../components/Dashboard/Security";
import Notification from "../components/Dashboard/Notification";
import Help from "../components/Dashboard/Help and support";


function DashboardPage() {
  return (
   <>
   
  
   <Navbar/>
   <Sidebar/>
   <Overview/>
   <Profile/>
   <Security/>
   <Notification/>
   <Help/>
    

   </>
  );
}

export default DashboardPage;