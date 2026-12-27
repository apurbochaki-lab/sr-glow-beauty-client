import { NextResponse } from 'next/server'
import { getSessionServer } from './lib/sessions/session-server'


export async function proxy(request) {

    const user = await getSessionServer()

    if (user?.role !== "admin") {
        return NextResponse.redirect(new URL('/error/unauthorized', request.url))
    }

}


// User can't access those routes without admin role :
export const config = {
    matcher: '/dashboard/admin',
}