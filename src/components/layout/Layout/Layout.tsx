import {Outlet} from "react-router-dom";
import {Header} from "../Header.tsx";
import {Footer} from "../Footer.tsx";
import s from "./Layout.module.css"

export const Layout = () => {
    return(
        <div className={s.layout}>
        <Header />
            <main  className={s.main}>
                <Outlet />
            </main>
<Footer />
        </div>
    )

}