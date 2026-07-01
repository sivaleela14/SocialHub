import { useState } from "react";
import axios from "axios";

export default function SearchBar() {

const [search,setSearch]=useState("");
const [users,setUsers]=useState([]);

const handleSearch=async(e)=>{
setSearch(e.target.value);

if(e.target.value.length>1){

const res=await axios.get(
`http://localhost:5001/api/users/search/${e.target.value}`
);

setUsers(res.data);

}else{
setUsers([]);
}

};

return(
<>
<input
placeholder="Search users..."
value={search}
onChange={handleSearch}
/>

{
users.map(user=>(
<div key={user._id}>
<img src={user.avatar}/>
<h4>{user.fullName}</h4>
<p>@{user.username}</p>
</div>
))
}
</>
);

}