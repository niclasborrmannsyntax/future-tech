export interface SectionDividerProps {
  title: string;
  tagText: string;
  children?: React.ReactNode;
}

export default function SectionDivider({
  title,
  tagText,
  children,
}: SectionDividerProps) {
  return (
    <div className="flex flex-row justify-between items-center max-w-5xl p-20">
      <div className="flex flex-col items-start justify-start">
        <div className="text-base bg-slate-700 p-1 px-2 rounded self-start">
          {tagText}
        </div>
        <h2 className="text-[44px] font-bold">{title}</h2>
      </div>
      <hr />
      {children}
    </div>
  );
}
