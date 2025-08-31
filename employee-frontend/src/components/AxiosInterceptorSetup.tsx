'use client';

import { ReactNode, useEffect } from "react";
import { useLoading } from "@/context/LoadingContext";
import { setupAxiosInterceptors } from "@/api/axios";

export default function AxiosInterceptorSetup({ children }: { children: ReactNode }) {
    const { setIsLoading } = useLoading();

    useEffect(() => {
        setupAxiosInterceptors(setIsLoading);
    }, [setIsLoading]);

    return <>{children}</>;
}