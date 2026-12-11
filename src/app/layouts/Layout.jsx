import BottomNav from "./BottomNav";
import Header from "./Header";

export default function Layout({ headerProps }) {

    return(
        <div className="fixed z-40 w-full" role="presentation">
            <Header {...headerProps} />
            <BottomNav />
        </div>
    )
}