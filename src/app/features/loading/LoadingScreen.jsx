import logo from "/logo/logo-512.webp";
import SmallText from "@features/shared/SmallText";

export default function LoadingScreen() {

    return(
        <div className="flex items-center justify-center h-full pb-20 flex-col gap-4">
            <img src={logo} className={`w-36 h-36 animate-spin [animation-duration:2s]`} alt="Loading Logo" />

            <h1 className="text-3xl font-bold">simsav social</h1>

            <SmallText textSize="1.1rem">no algo, no politics, no ai slop</SmallText>
        </div>
    )
}
