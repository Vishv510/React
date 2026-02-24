
function AvatarComponent({url}) {
    const imgUrl = url ?? "https://wallpapers.com/images/hd/blank-default-pfp-wue0zko1dfxs9z2c.jpg";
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

function UserInfoComponent({name, fullNAME}) {
    const fullName = fullNAME ?? "Vishv Moradiya";
    const userName = name ?? "vish_mor";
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

function Stats({Followers, Following}) {
  const followers = Followers ?? 1250;
  const following = Following ?? 320;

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

export default function ProfileCard ({person}){
    return  <>
        <div style={{ display: "flex", justifyContent: "space-around"}}>
                
                <AvatarComponent url= {person?.profileImg}/>
                <div style={{ border:"2px solid gray", width:"100%" }}>
                    <UserInfoComponent name={person?.name}  fullNAME={person?.fullName} />
                    <Stats Followers={person?.follower} Following={person?.following}/>
                </div>
        </div>
        <br />
    </>
    
}