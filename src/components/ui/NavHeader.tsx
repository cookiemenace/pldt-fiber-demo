import { ArrowLeftIcon } from "./Icons";

/** Navy top bar with a centered title and optional back arrow; pads under the notch. */
export default function NavHeader({
  title,
  onBack,
}: {
  title: string;
  onBack?: () => void;
}) {
  return (
    <div
      className="bg-pldt-navy text-white"
      style={{ paddingTop: "max(env(safe-area-inset-top), 14px)" }}
    >
      <div className="flex items-center gap-3 px-4 pb-4 pt-2">
        {onBack ? (
          <button onClick={onBack} aria-label="Back" className="-ml-1 p-1">
            <ArrowLeftIcon className="h-6 w-6" />
          </button>
        ) : (
          <span className="w-6" />
        )}
        <h1 className="flex-1 pr-6 text-center text-lg font-semibold">{title}</h1>
      </div>
    </div>
  );
}
