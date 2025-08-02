import { Navigate } from "react-router-dom";
import { useStoreContext } from "./contextApi/ContextApi";

export default function PrivateRoute({ children, publicPage}) {
    const { token } = useStoreContext();

    if (publicPage) {
        return token ? <Navigate to="/dashboard" /> : children;
        ///Well, for example, if we understand what an example is. We have added register and login.
        // With the public page in the private route J-6 component. So if any user. Is having a token in the local storage.
        // And if you try to access the Login or register component which is marked as. PublicPage.
        // It will be automatically redirected to the dashboard if and only if they have the token.
    }

    return !token ? <Navigate to="/login" /> : children;
}