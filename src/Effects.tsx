import { useEffect, useState } from 'react';
import { subscribe, unsubscribe } from './resources/API';

export function Effects(props: { sourceId: string }) {
    const { sourceId } = props;
    const [lastMessage, setLastMessage] = useState<number | null>(null);

    useEffect(() => {
        setLastMessage(null);

        const handleMessage = (message: number) => {
            setLastMessage(message);
        };

        subscribe(sourceId, handleMessage);

        return () => {
            unsubscribe(sourceId, handleMessage);
        };
    }, [sourceId]);

    return (
        <div>
            {sourceId}: {lastMessage !== null ? lastMessage : -1}
        </div>
    );
}
