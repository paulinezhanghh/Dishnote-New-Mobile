import React from 'react';
import { mockNotifications } from '../services/mockData';
import type { Notification } from '../types';

const NotificationItem: React.FC<{ notification: Notification }> = ({ notification }) => {
    
    const getNotificationText = () => {
        switch(notification.type) {
            case 'like':
                return <><span className="font-bold">{notification.user.name}</span> liked your post: <span className="font-semibold text-gray-700">{notification.postTitle}</span></>;
            case 'comment':
                return <><span className="font-bold">{notification.user.name}</span> commented on your post: <span className="font-semibold text-gray-700">{notification.postTitle}</span></>;
            case 'follow':
                return <><span className="font-bold">{notification.user.name}</span> started following you.</>;
            case 'challenge_join':
                return <><span className="font-bold">{notification.user.name}</span> joined your challenge: <span className="font-semibold text-gray-700">{notification.challengeTitle}</span></>;
             case 'milestone':
                return <>Congratulations! You reached a new milestone in <span className="font-semibold text-gray-700">{notification.challengeTitle}</span>.</>;
            default:
                return '';
        }
    }

    return (
        <div className={`flex items-start p-4 border-b border-gray-200 ${!notification.read ? 'bg-orange-50' : 'bg-white'}`}>
            <img className="h-10 w-10 rounded-full object-cover" src={notification.user.avatarUrl} alt={notification.user.name} />
            <div className="ml-4 flex-1">
                <p className="text-sm text-gray-600">{getNotificationText()}</p>
                <p className="text-xs text-gray-400 mt-1">{notification.timestamp}</p>
            </div>
            {!notification.read && <div className="w-2.5 h-2.5 bg-orange-500 rounded-full self-center"></div>}
        </div>
    );
}

const NotificationsScreen: React.FC = () => {
    return (
         <div className="bg-white">
            <header className="p-4 pt-10 border-b border-gray-200 sticky top-0 bg-white z-10">
                <h1 className="text-xl font-bold text-gray-900 text-center">Notifications</h1>
            </header>
            <div>
                {mockNotifications.map(notification => (
                    <NotificationItem key={notification.id} notification={notification} />
                ))}
            </div>
        </div>
    );
};

export default NotificationsScreen;