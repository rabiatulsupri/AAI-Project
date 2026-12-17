export function ErrorText({ children }: { children: string }) {
  return (
    <p role="alert" className="mt-1 text-xs font-medium text-red-600">
      {children}
    </p>
  );
}
