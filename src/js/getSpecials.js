export default function getSpecials({ special }) {
    return special.map(({ id, name, icon, description = 'Описание недоступно' }) => ({
        id,
        name,
        description,
        icon,
    }));
}