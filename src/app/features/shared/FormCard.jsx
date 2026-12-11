import { clsx} from "clsx";
export default function FormCard({ children, autoComplete=true, errorMessage="", onSubmit, ...props }){
    
    const errorActive = !!errorMessage;

    return(
        <form onSubmit={onSubmit} 
              className="flex flex-col" {...props}
              autoComplete={autoComplete ? "on" : "off"}
              >
            <div className={clsx(`${errorActive ? "opacity-100 visible" : "invisible opacity-0"} bg-red-600 px-2 py-3 rounded-xl leading-tight transition-all duration-300`)}>
                <span>
                    {errorMessage}
                </span>
            </div>
        
            {children}
        </form>
    )
}