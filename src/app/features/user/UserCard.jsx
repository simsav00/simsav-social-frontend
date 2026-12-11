import { Link } from "react-router-dom";
export default function UserCard({ username, avatar, url }){

    return(
            <Link to={url} className="bg-surface border-2 border-solid border-surface-2 p-4 rounded-lg flex items-center gap-4">
                <img src={avatar} className="w-8 h-8 rounded-md" alt={`${username}'s profile picture.`} />
                <span className="font-semibold">{username}</span>
            </Link>
    )
}