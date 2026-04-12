export const Button = ({
  className,
  children,
  ...props
}: {
  className?: string;
  children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) => {
  return (
    <button
      className={`rounded-md border border-slate-900 bg-slate-800 px-4 py-2 text-neutral-100 transition-all active:scale-97 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
