import { createContext, useContext, useMemo, type HTMLAttributes } from 'react';
import { useMessage, type MessageOptions } from './Message';
import { useNotification, type NotificationOptions } from './Notification';
import { useModal } from './Modal';
import { cx } from './utils';
import './styles/theme.css';
import './styles/app.css';

interface AppApi {
  message: ReturnType<typeof useMessage>;
  notification: ReturnType<typeof useNotification>;
  modal: ReturnType<typeof useModal>;
}

const AppContext = createContext<AppApi | null>(null);

function useApp() {
  const api = useContext(AppContext);
  if (!api) throw new Error('App.useApp() requires an <App> ancestor.');
  return api;
}

export interface AppProps extends HTMLAttributes<HTMLDivElement> {
  component?: 'div' | false;
  message?: Pick<MessageOptions, 'duration'>;
  notification?: Pick<NotificationOptions, 'duration' | 'placement'>;
}

function AppRoot({ children, className, component = 'div', message: messageOptions, notification: notificationOptions, ...props }: AppProps) {
  const message = useMessage(messageOptions);
  const notification = useNotification(notificationOptions);
  const modal = useModal();
  const api = useMemo(() => ({ message, notification, modal }), [message, notification, modal]);
  return <AppContext.Provider value={api}>
    {component === false ? children : <div {...props} className={cx('at-app', className)}>{children}</div>}
  </AppContext.Provider>;
}

export const App = Object.assign(AppRoot, { useApp });
