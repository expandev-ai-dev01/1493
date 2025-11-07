import { AlertCircle } from 'lucide-react';
import { cn } from '@/core/lib/utils';
import type { ErrorMessageProps } from './types';

/**
 * @component ErrorMessage
 * @summary Error display component
 * @description Shows error messages with optional retry action
 * @domain core
 * @type ui-component
 * @category feedback
 */
export const ErrorMessage = ({
  title = 'Erro',
  message,
  onRetry,
  className,
}: ErrorMessageProps) => {
  return (
    <div className={cn('flex flex-col items-center justify-center p-8 text-center', className)}>
      <AlertCircle className="h-12 w-12 text-red-500 mb-4" />
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 mb-4">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
        >
          Tentar novamente
        </button>
      )}
    </div>
  );
};
