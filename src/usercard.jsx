import React from "react";
const UserCard =(props) =>{
    return(
        <div className="border p-4 rounded shadow">
           <h2>{props.data.name.first}</h2>
           <h2>{props.data.phone}</h2>
        </div>
    );
};
export default UserCard