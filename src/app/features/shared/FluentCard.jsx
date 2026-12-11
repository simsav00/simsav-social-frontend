import { clsx } from "clsx";
export default function FluentCard({
  children,
  addPadding = true,

  titleRemSize = 1.5,

  border = true,
  brighter = false,
  flipContent = false,
  transparent = false,

  elementType = "div",

  headerTitle = null,
  headerProps = null,
  containerProps = null,
  
  className,
  ...props
  
}) {    
    const Component = elementType;

    return (
        <Component 
            className={clsx(`
                        ${addPadding && "p-4"}
                        ${!transparent && `
                            ${brighter ? "bg-surface-2 border-surface-3" : "bg-surface border-surface-2"}
                            ${border && "border-2"} border-solid rounded-lg
                        `}
                            

                        ${headerTitle && `flex ${flipContent ? "flex-col-reverse" : "flex-col"} gap-2`}
                        ${className}
            `)} {...props}>
            {headerTitle === null ? children : (
                <>
                    <header {...headerProps}>
                        <h2 style={{ fontSize: `${titleRemSize}rem` }} className="font-bold" >{headerTitle}</h2>
                    </header>

                    <div {...containerProps}>
                        {children}
                    </div>
                </>
            )}
        </Component>
    );
}