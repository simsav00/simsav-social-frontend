import FormCard from    "@features/shared/FormCard"
import SmallText from   "@features/shared/SmallText"
import FluentCard from  "@features/shared/FluentCard"
import LanguageSwitcher from "@features/localisation/LanguageSwitcher"
import { Link } from "react-router-dom"
import { clsx } from "clsx"

export default function AuthTemplate({ children, heading, subheading, formProps, logo, style, containerWidth = "50rem", footerText, className, ...props }) {

    return(
        <FluentCard 
            elementType="section"
            className={clsx(`flex flex-col gap-4 mx-auto w-full ${className}`)}
            style={{ maxWidth: containerWidth, ...style }}    
            role="main"
            {...props}
        >
            <header>
                {logo && <img src={logo} className="w-12" alt="Brand logo" />}
                <h1 className="text-3xl sm:text-4xl font-semibold">{heading}</h1>
                <SmallText textSize="1.1rem">{subheading}</SmallText>
            </header>

            <FormCard {...formProps}>
                {children}
            </FormCard>

            <SmallText className="text-center">
                {footerText?.text} {footerText?.link && <Link className="text-link" to={footerText?.link}>{footerText?.textLink}</Link>}
            </SmallText>

            <LanguageSwitcher/>
        </FluentCard>
    )
}