
export default function AnimatedList({ children, as: Component = "div", className, ...props }){


    return(
        <Component role="presentation" className={`${className} [&>*:not(:first-child)]:animate-[freakToBottom_.3s]`}>
            {children}
        </Component>
    )
}
