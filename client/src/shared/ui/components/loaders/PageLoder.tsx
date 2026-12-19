import Skeleton from "react-loading-skeleton";

export const AuthPageLoader = () => {
  return (
    <section
      className="flex w-full items-center justify-center px-4 py-8"
      role="status"
      aria-label="Loading authentication page"
      aria-busy="true"
    >
      <div className="w-full max-w-md rounded-2xl border border-white/20 bg-white/10 p-8 shadow-2xl shadow-black/40 ring-1 ring-white/10 backdrop-blur-xl">
        <div className="mb-8 text-center">
          <Skeleton
            width={220}
            height={36}
            borderRadius={8}
            baseColor="rgba(255, 255, 255, 0.12)"
            highlightColor="rgba(255, 255, 255, 0.24)"
          />
          <div className="mt-3">
            <Skeleton
              width={260}
              height={16}
              borderRadius={6}
              baseColor="rgba(255, 255, 255, 0.12)"
              highlightColor="rgba(255, 255, 255, 0.24)"
            />
          </div>
        </div>

        <div className="space-y-5" aria-hidden="true">
          {[0, 1, 2].map((field) => (
            <div key={field}>
              <Skeleton
                width={72}
                height={16}
                borderRadius={6}
                baseColor="rgba(255, 255, 255, 0.12)"
                highlightColor="rgba(255, 255, 255, 0.24)"
              />
              <div className="mt-2 flex h-11 items-center rounded-lg border border-white/10 bg-black/10 px-3">
                <Skeleton
                  width="65%"
                  height={16}
                  borderRadius={6}
                  baseColor="rgba(255, 255, 255, 0.1)"
                  highlightColor="rgba(255, 255, 255, 0.2)"
                />
              </div>
            </div>
          ))}

          <div className="rounded-lg pt-1">
            <Skeleton
              height={44}
              borderRadius={8}
              baseColor="rgba(239, 35, 60, 0.8)"
              highlightColor="rgba(255, 80, 95, 0.95)"
            />
          </div>
        </div>

        <div className="mt-6 flex justify-center">
          <Skeleton
            width={210}
            height={16}
            borderRadius={6}
            baseColor="rgba(255, 255, 255, 0.12)"
            highlightColor="rgba(255, 255, 255, 0.24)"
          />
        </div>
      </div>
    </section>
  );
};
