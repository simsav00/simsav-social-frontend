import { icons as BoxIcons } from "virtual:boxicons-registry";

export default function IconButton({ 
    text = null, 
    as: Component = "div", 
    icon = null, 
    options = {},
    className, 
    style, 
    textProps = {},
    
    pack = "filled",
    type,
    hover = true,
    bgColour,
    borderColour,
    iconSize = 1.5,
    fullWidth = false,
    ...props
}){

    const Icon = typeof icon === "string" ? BoxIcons[icon] || null : icon || null;
    
    return(
        <Component className={`bg-none border-none cursor-pointer text-base font-semibold 
                               flex justify-center items-center gap-1 transition-all duration-100
                               
                               ${type === "button" && "rounded-md p-2 hover:opacity-80 active:scale-95"}  
                               ${hover && type !== "button" && "opacity-60 hover:opacity-100"} 
                               ${fullWidth && "w-full"}
                               ${className}
                    `} 
                   style={{ ...style,  ...(type === "button" && { background: bgColour, border: `.15rem solid ${borderColour}` }) }}
                   {...props}>
                {Icon && <Icon width={`${iconSize}rem`} height={`${iconSize}rem`} pack={pack} aria-hidden="true" />}

                {text && (
                    <span {...textProps}>   
                        {text}
                    </span>
                )}
        </Component>

    )
}