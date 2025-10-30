import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchData } from "../redux/userSlice";
import type { RootState, AppDispatch } from "../redux/store";

const UserList = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { items, status, error } = useSelector((s: RootState) => s.users);

    useEffect(() => {
        if (status === "idle") dispatch(fetchData());
    }, [dispatch, status]);

    if (status === "loading") return <p>Loading...</p>;
    if (status === "failed") return <p>Error: {error}</p>;

    return (
        <ul>
            {items.map((item) => (
                <li key={item.id}>{item.name}</li>
            ))}
        </ul>
    );
};

export default UserList;
