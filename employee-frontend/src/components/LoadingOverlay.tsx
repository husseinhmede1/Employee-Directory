'use client';
import { useLoading } from '@/context/LoadingContext';
import '../styles/LoadingOverlay.css';

export default function LoadingOverlay() {
    const { isLoading } = useLoading();

    if (!isLoading) return null;

    return (
        <div className="loading-overlay">
            <div className="spinner"></div>
        </div>
    );
}