interface LoadingSpinnerProps {
  className?: string;
  fullScreen?: boolean;
}

export const LoadingSpinner = ({ 
  className = "", 
  fullScreen = true 
}: LoadingSpinnerProps) => {
  const containerClasses = fullScreen 
    ? "flex justify-center items-center h-screen" 
    : "flex justify-center items-center";

  return (
    <div className={`${containerClasses} ${className}`}>
      <div className="three-body">
        <div className="three-body__dot"></div>
        <div className="three-body__dot"></div>
        <div className="three-body__dot"></div>
      </div>
    </div>
  );
};
