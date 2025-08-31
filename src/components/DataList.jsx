import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchData } from '../redux/asyncAction/fetchData';

const DataList = () => {
    const dispatch = useDispatch();
    const { items, status, error } = useSelector((state) => state.data);

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchData());
        }
    }, [status, dispatch]);

    if (status === 'loading') {
        return <div>Завантаження...</div>;
    }

    if (status === 'failed') {
        return <div>Помилка: {error}</div>;
    }

    return (
        <ul>
            {items.map((user) => (
                <li key={user.id}>{user.name}</li>
            ))}
        </ul>
    );
};

export default DataList;