export default function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="border-2 border-secondary px-4 py-1 text-body whitespace-nowrap text-secondary">
      {children}
    </span>
  );
}
