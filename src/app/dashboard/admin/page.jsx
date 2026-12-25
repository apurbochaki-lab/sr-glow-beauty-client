"use client"

import { authClient } from '@/lib/auth-client';
import { getSessionClient } from '@/lib/sessions/session-client';
import { Button } from '@heroui/react';
import { useRouter } from 'next/navigation';
import React from 'react';

const DashboardPage = () => {

    const router = useRouter()
    // const session = getSessionClient()
    // console.log(session)

    const handleLogout = async () => {
        await authClient.signOut({
            fetchOptions: {
                onSuccess: () => {
                    router.push("/auth/login")
                }
            }
        })

        console.log("Clickedd")
    }

    return (
        <div className='min-h-screen'>
            <h2 className='font-bold text-2xl text-center py-3'>This is dashboard page</h2>

            <div>
                <Button
                    onClick={handleLogout}
                    variant="danger-soft"
                    className="rounded-md mx-auto flex font-bold" >
                    Logout
                </Button>
            </div>
        </div>
    );
};

export default DashboardPage;