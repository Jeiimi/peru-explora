interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export default function ErrorMessage({
  message,
  onRetry
}: ErrorMessageProps) {
  return (
    <div className="error-card">

      <h2>
        Ocurrió un problema
      </h2>

      <p>{message}</p>

      {onRetry && (
        <button
          className="button"
          onClick={onRetry}
        >
          Intentar nuevamente
        </button>
      )}

    </div>
  );
}