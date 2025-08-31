import { LoadingProvider } from '@/context/LoadingContext';
import AxiosInterceptorSetup from '@/components/AxiosInterceptorSetup';
import LoadingOverlay from '@/components/LoadingOverlay';
import '../styles/globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800">
        <LoadingProvider>
          <AxiosInterceptorSetup>
            <LoadingOverlay />
            {children}
          </AxiosInterceptorSetup>
        </LoadingProvider>
      </body>
    </html>
  );
}