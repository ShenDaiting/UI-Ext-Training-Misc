import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

export function withQueryClientProvider<T>(Component: React.ComponentType<T>) {
  return function WrappedComponent(props: T) {
    return (
      <QueryClientProvider client={queryClient}>
        <Component {...(props as T & object)} />
      </QueryClientProvider>
    );
  };
}
