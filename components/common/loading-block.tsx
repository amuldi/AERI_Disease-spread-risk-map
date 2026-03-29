export function LoadingBlock({ text }: { text: string }) {
  return (
    <div className="card-surface flex min-h-[180px] items-center justify-center p-6 text-center text-sm text-ink">
      {text}
    </div>
  );
}
