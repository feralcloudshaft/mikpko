// free signals: https://194-242-56-10.sslip.io/m/gh
export type IPtChartScrubAreaProps = {
  width: number;
  height: number;
  /** x inside the area, in points */
  onScrub: (x: number) => void;
  onScrubEnd: () => void;
};
