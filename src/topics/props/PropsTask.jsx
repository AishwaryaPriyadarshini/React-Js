// const PropsTask=()=>{
//     const data=[
//         {
//             username: ab,
//             age:23,
//             gender:f,
//             email:ab@gmail.com
//         },
//         {
//             username: ab,
//             age: 23,
//             gender:f,
//             email:
//         },
//         {
//             username: ab,
//             age:23,
//             gender:f,
//             email: ab@gmail.com,
//             img: ""
//         },
//     ]
//     return(
//         <div>
//             <h1>PropsTask</h1>

//         </div>
//     )
// }
// export default PropsTask


import React from "react";

const PropsTask = () => {
  const data = [
    {
      username: "Aishwarya",
      age: 23,
      gender: "Female",
      email: "aishwarya@gmail.com",
      img: "https://i.pravatar.cc/150?img=5",
    },
    {
      username: "Priyanshi",
      age: 22,
      gender: "Female",
      email: "priyanshi@gmail.com",
      img: "https://i.pravatar.cc/150?img=5",
    },
    {
      username: "Sakshi",
      age: 23,
      gender: "Female",
      email: "sakshi@gmail.com",
      img: "https://i.pravatar.cc/150?img=9",
    },
    {
      username: "Aditya",
      age: 24,
      gender: "Male",
      email: "aditya@gmail.com",
      img: "https://i.pravatar.cc/150?img=12",
    },
  ];

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        flexWrap: "wrap",
        padding: "20px",
      }}
    >
      {data.map((user, index) => (
        <div
          key={index}
          style={{
            width: "280px",
            borderRadius: "20px",
            overflow: "hidden",
            boxShadow: "0 4px 10px gray",
            backgroundColor: "white",
          }}
        >
          <div
            style={{
              height: "120px",
              background:
                "linear-gradient(to right, pink, lightblue)",
            }}
          ></div>

          <div style={{ textAlign: "center", marginTop: "-50px" }}>
            <img
              src={user.img}
              alt={user.username}
              style={{
                width: "100px",
                height: "100px",
                borderRadius: "50%",
                border: "4px solid white",
              }}
            />
          </div>

          <div style={{ padding: "15px", textAlign: "center" }}>
            <h2>{user.username}</h2>
            <p>Age : {user.age}</p>
            <p>Gender : {user.gender}</p>
            <p>{user.email}</p>

            <button
              style={{
                padding: "8px 18px",
                border: "none",
                borderRadius: "20px",
                backgroundColor: "black",
                color: "white",
                cursor: "pointer",
              }}
            >
              Follow
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PropsTask;