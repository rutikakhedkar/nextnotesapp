"use client";

import useAuthStore from "@/store/authStore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";


function Page() {
    const { token, user, logout } = useAuthStore();




    const handleLogout = () => {
        logout();
    };





    return (
        <>
            <div>
                Welcome {user?.name}
            </div>
            <div className="cursor-pointer" onClick={() => handleLogout()}>Logout</div>
        </>
    );
}

export default Page;
