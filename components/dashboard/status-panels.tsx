type StatusPanelsProps = {
  loadStatus: "idle" | "loading" | "success" | "error";
  errorMessage: string;
  locationStatus: "idle" | "locating" | "granted" | "denied" | "error";
  onRetry: () => void;
};

export function StatusPanels({
  loadStatus,
  errorMessage,
  locationStatus,
  onRetry,
}: StatusPanelsProps) {
  return (
    <div className="space-y-3">
      {loadStatus === "loading" && (
        <div className="card-surface px-4 py-3 text-sm text-ink">
          데이터를 불러오는 중입니다.
        </div>
      )}
      {loadStatus === "error" && (
        <div className="card-surface flex flex-wrap items-center justify-between gap-3 px-4 py-3">
          <p className="text-sm text-risk-high">
            데이터를 가져오지 못했습니다. {errorMessage}
          </p>
          <button
            type="button"
            onClick={onRetry}
            className="pressable rounded-full bg-brand-900 px-4 py-2 text-sm font-semibold text-white"
          >
            다시 시도
          </button>
        </div>
      )}
      {locationStatus === "locating" && (
        <div className="card-surface px-4 py-3 text-sm text-ink">
          현재 위치를 확인하는 중입니다.
        </div>
      )}
      {locationStatus === "denied" && (
        <div className="card-surface px-4 py-3 text-sm text-ink">
          위치 권한이 거부되었습니다. 직접 지역을 선택해 주세요.
        </div>
      )}
      {locationStatus === "error" && (
        <div className="card-surface px-4 py-3 text-sm text-ink">
          위치 정보를 가져오지 못했습니다. 네트워크나 브라우저 설정을 확인해 주세요.
        </div>
      )}
    </div>
  );
}
