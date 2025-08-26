import React from "react";
const PostCard= (props) =>{
    return (
        <div className="border border-gray-400 rounded p-4 bg-white shadow-sm">
     <h3>{props.title}</h3>
     <p>{props.body}</p>       
        </div>
    )
}
export default PostCard;