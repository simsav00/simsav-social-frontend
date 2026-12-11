import PostFooterButton from "./PostFooterButton";

export default function PostFooterSection({ items }){

    if(!items) return null;

    return(
        items?.map(({ icon, title, text, link, onClick, pack, showOnCondition=true }) => (
            <PostFooterButton 
                pack={pack}
                key={title}
                icon={icon}
                title={title}
                text={text}
                link={link}
                showOnCondition={showOnCondition} 
                onClick={onClick}
            />
        ))
    )
}