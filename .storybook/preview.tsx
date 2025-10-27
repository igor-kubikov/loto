import type { Preview } from '@storybook/nextjs-vite'
import '../src/app/globals.css'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React from 'react';
import { initialize, mswLoader } from 'msw-storybook-addon';

// Инициализируем MSW
initialize();

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
  loaders: [mswLoader],
  decorators: [
    (Story) => {
      const queryClient = new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            refetchOnWindowFocus: false,
            retry: false, // Отключаем повторные попытки в Storybook
          },
        },
      });
      
      return (
        <QueryClientProvider client={queryClient}>
          <Story />
        </QueryClientProvider>
      );
    },
  ],
};

export default preview;