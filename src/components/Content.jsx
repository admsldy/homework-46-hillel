import { useSelector } from 'react-redux';

export default function Content() {
    const theme = useSelector((state) => state.settings.theme);
    const language = useSelector((state) => state.settings.language);

    return (
        <div>
            <p>{theme} | {language}</p>
        </div>
    );
}
