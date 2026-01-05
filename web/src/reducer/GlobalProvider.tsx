
import React from 'react';
import { Provider } from 'react-redux';

import { store } from './store';

export default function GlobalProvider({
  // Layouts must accept a children prop.
  // This will be populated with nested layouts or pages
  children,
}: {
  children: React.ReactNode;
}) {
  return <Provider store={store}>{children}</Provider>;
}
