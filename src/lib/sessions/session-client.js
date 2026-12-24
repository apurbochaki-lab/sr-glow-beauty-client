import { authClient } from "../auth-client";

export const getSessionClient = () => {
    const { data: session, error } = authClient.useSession()

    return session?.user
}