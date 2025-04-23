import AdminDashboard from "@/components/AdminInterface/AdminDashboard";
import { useEffect } from "react";
import useUserStore from "@/store/useUserStore";

export default function Page() {
    const userId = "2093ca10-9070-43b6-900f-a5316b3e8f5d";
    const { setUser } = useUserStore();

    useEffect(() => {
        fetchUser();

    }, []);

    const fetchUser = async () => {
        try {
            const response = await fetch(`http://localhost:3000/users/${userId}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
            });

            if (response.ok) {
                const { data } = await response.json();

                setUser(data);
            }
        } catch (error) {
            console.error("Error: ", error);
        }
    };

    return (
        <>
            <AdminDashboard />
        </>
    );
}
