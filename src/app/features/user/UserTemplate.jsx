import Stats from "@features/shared/Stats";
import Badge from "@features/shared/Badge";

export default function UserTemplate({ user, stats = null, avatarAltText = "", className = "", ...props }) {

    const { username, avatar, bio, role, } = user;

    return(
        <div {...props} className={`flex flex-col items-center gap-4 ${className}`}>
            {avatar && (
                <img src={avatar}
                    className="w-24 h-24 md:w-32 md:h-32 rounded-full [border:0.2rem_solid_var(--surface-2)]"
                    alt={avatarAltText}
                />
            )}

            <div className="flex items-center text-center gap-4 flex-col md:flex-row">
                {username && <h2 className="text-4xl font-bold">{username}</h2>}
                {role === "admin" && <Badge text="admin" icon="Shield" hover={false} className="opacity-70" />}
            </div>

            {bio && <p className="text-base opacity-70 whitespace-pre-line">{bio}</p>}

            {stats && <Stats entries={stats} />}
        </div>
    )
}
