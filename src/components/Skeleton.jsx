export default function Skeleton() {
  return (
    <div className="w-full h-40 bg-card/50 rounded-xl animate-pulse flex border border-primary/20">
      <div className="w-1/3 h-full bg-card rounded-l-xl"></div>
      <div className="p-6 flex-1 flex flex-col justify-center space-y-4">
        <div className="h-6 bg-card rounded w-3/4"></div>
        <div className="h-4 bg-card rounded w-full"></div>
        <div className="h-4 bg-card rounded w-5/6"></div>
      </div>
    </div>
  );
}
