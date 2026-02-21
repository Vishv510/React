
function AvatarComponent() {
    const imgUrl = "https://wallpapers.com/images/hd/blank-default-pfp-wue0zko1dfxs9z2c.jpg";
    return (
        <img 
            src= {imgUrl}
            alt="profile picture"
            style={{
                margin: "4px",
                borderRadius: "5px",
                width: "100px",
                height: "100px"
            }}
        />
    )
}

function UserInfoComponent() {
    const fullName = "Vishv Moradiya";
    const userName = "vish_mor";
    const bio = "learner";

    return <div style={{textAlign:"center",padding:"10px"}}>
        
        <div style={{display: "flex", textAlign:"center", margin: "1px"}}>
            <p style={{paddingTop: "6px", paddingRight: "5px"}}>Full Name:</p>
            <h2 >{fullName}</h2>
        </div>

        <div style={{display: "flex"}}>
            <p>userName:</p>
            <p style={{ color: "gray", paddingLeft: "10px"}}> {userName }</p>
        </div>
        <div style={{display:"flex"}}>
            <p>Bio: </p>
            <p style={{paddingLeft: "5px"}}> {bio}</p>
        </div>
    </div>
}

function Stats() {
  const followers = 1250;
  const following = 320;

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-evenly",
        marginTop: "15px",
      }}
    >
      <div>
        <strong>{followers}</strong>
        <p style={{ margin: 0, color: "gray" }}>Followers</p>
      </div>
      <div>
        <strong>{following}</strong>
        <p style={{ margin: 0, color: "gray" }}>Following</p>
      </div>
    </div>
  );
}

export default function ProfileCard ( ){
    return  <>
        <div style={{ display: "flex", justifyContent: "space-around"}}>
                
                <AvatarComponent />
                <div style={{ border:"2px solid gray", width:"100%" }}>
                    <UserInfoComponent />
                    <Stats />
                </div>
        </div>
        <br />
    </>
    
}