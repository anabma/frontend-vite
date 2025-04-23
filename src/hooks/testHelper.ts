const useFetchUser = async (param: string, method: string, table: string, state: React.Dispatch<React.SetStateAction<any | null>>) => {
    try {
        const response = await fetch(`http://localhost:3000/${table}}/${param}`, {
            method: method.toUpperCase(),
            headers: {
                "Content-Type": "application/json",
            },
        });
        if (response.ok) {
            const { data } = await response.json();
            console.log("Data som fetchades: ", data);
            state(data);
        }
    } catch (error) {
        console.error("Error: ", error);
    }
};

export default useFetchUser;