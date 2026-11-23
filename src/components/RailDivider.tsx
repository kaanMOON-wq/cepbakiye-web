export function RailDivider() {
  return (
    <div
      aria-hidden="true"
      style={{ borderColor: 'var(--cb-border)' }}
      className="relative w-full border-t"
    >
      <div className="relative mx-auto max-w-[1080px]">
        <span
          style={{
            backgroundColor: 'var(--cb-canvas)',
            borderColor: 'var(--cb-border-strong)',
          }}
          className="absolute -start-[3.5px] -top-[3.5px] hidden h-[7px] w-[7px] border lg:block"
        />
        <span
          style={{
            backgroundColor: 'var(--cb-canvas)',
            borderColor: 'var(--cb-border-strong)',
          }}
          className="absolute -end-[3.5px] -top-[3.5px] hidden h-[7px] w-[7px] border lg:block"
        />
      </div>
    </div>
  );
}
