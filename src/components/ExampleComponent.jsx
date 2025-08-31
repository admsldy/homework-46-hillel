import { useSelector, useDispatch } from 'react-redux';
import { setLanguage, toggleTheme } from '../redux/slices/exampleSlice.js';
import Content from './Content';

export default function ExampleComponent() {
    const theme = useSelector((state) => state.settings.theme);
    const language = useSelector((state) => state.settings.language);
    const dispatch = useDispatch();

    return (
        <section>
            <h2>Налаштування</h2>
            <p>Тема: {theme}</p>
            <p>Мова: {language}</p>

            <button onClick={() => dispatch(toggleTheme())}>Змінити тему</button>
            <button onClick={() => dispatch(setLanguage('українська'))}>
                Українська
            </button>
            <button onClick={() => dispatch(setLanguage('англійська'))}>
                Англійська
            </button>
            <Content />
        </section>
    );
}
