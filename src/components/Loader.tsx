interface LoaderProps {
  message?: string;
}

export default function Loader({
  message = "Cargando..."
}: LoaderProps) {
  return (
    <div className="loader">
      <div className="loader__spinner"></div>

      <p>{message}</p>
    </div>
  );
}